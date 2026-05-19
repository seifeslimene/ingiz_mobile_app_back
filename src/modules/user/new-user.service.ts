import { Injectable } from '@nestjs/common';
import type { DeleteResult, FindConditions, UpdateResult } from 'typeorm';

import type { UserRegisterDto } from '@auth/dto/user-register.dto';
import type { PageDto } from '@common/dto/page.dto';
import { UserAlreadyExistsException } from '@exceptions/user-already-exists.exception';
import { UserNotFoundException } from '@exceptions/user-not-found.exception';
import { UtilsProvider } from '@providers';
import { ApiConfigService } from '@shared/services/api-config.service';
import { GeneratorService } from '@shared/services/generator.service';

import type { Optional } from '../../types';

import type { NewUserDto } from './dto/new-user.dto';
import type { UsersPageOptionsDto } from './dto/users-page-options.dto';
import type { NewUserEntity } from './new-user.entity';
import { NewUserRepository } from './new-user.repository';
import { UserRepository } from './user.repository';

@Injectable()
export class NewUserService {
  constructor(
    public readonly newUserRepository: NewUserRepository,
    public readonly userRepository: UserRepository,
    public readonly generatorService: GeneratorService,
    public readonly configService: ApiConfigService,
  ) {}

  /**
   * Find single user
   */
  findOne(
    findData: FindConditions<NewUserEntity>,
  ): Promise<Optional<NewUserEntity>> {
    return this.newUserRepository.findOne(findData);
  }

  async findByCredentials(
    phone: string,
    password: string,
  ): Promise<NewUserEntity | undefined> {
    const newUser = await this.findOne({
      phone,
    });

    if (!newUser) {
      return undefined;
    }

    const isPasswordValid = await UtilsProvider.validateHash(
      password,
      newUser?.password,
    );

    if (isPasswordValid) {
      return newUser;
    }
  }

  async createUser(userRegisterDto: UserRegisterDto): Promise<NewUserEntity> {
    const findData = {
      phone: userRegisterDto.phone,
    };
    const findUser =
      (await this.newUserRepository.findOne(findData)) ||
      (await this.userRepository.findOne(findData));

    if (findUser) {
      throw new UserAlreadyExistsException();
    }

    const activationToken = this.generatorService.verificationCode();
    const user = this.newUserRepository.create({
      ...userRegisterDto,
      activationToken,
    });

    return this.newUserRepository.save(user);
  }

  async getUsers(
    pageOptionsDto: UsersPageOptionsDto,
  ): Promise<PageDto<NewUserDto>> {
    const queryBuilder = this.newUserRepository.createQueryBuilder('new_user');
    const [items, pageMetaDto] = await queryBuilder.paginate(pageOptionsDto);

    return items.toPageDto(pageMetaDto);
  }

  async getUser(userId: string): Promise<NewUserDto> {
    const queryBuilder = this.newUserRepository.createQueryBuilder('new_user');

    queryBuilder.where('user.id = :userId', { userId });

    const newUserEntity = await queryBuilder.getOne();

    if (!newUserEntity) {
      throw new UserNotFoundException();
    }

    return newUserEntity.toDto();
  }

  async delete(phone: string): Promise<DeleteResult> {
    return this.newUserRepository.delete({ phone });
  }

  async updateActivationToken(id: string): Promise<UpdateResult> {
    const activationToken = this.generatorService.verificationCode();

    return this.newUserRepository.update(id, { activationToken });
  }

  hasActivationTokenExpired(user: NewUserEntity): boolean {
    const lastTimeUpdated = new Date(user.updatedAt);
    const tokenAge = (Date.now() - lastTimeUpdated.getTime()) / 1000;
    //   (Date.now() - lastTimeUpdated.getTime() - 3_600_000) / 1000;
    const activationTokenExpirationTime =
      this.configService.authConfig.activationTokenExpirationTime;

    return tokenAge > activationTokenExpirationTime;
  }

  hasRateLimitReached(user: NewUserEntity): boolean {
    const dbDate = user.updatedAt;
    // 3_600_000 for the time zone
    // @TODO: find a solution for the timezone
    // const tokenAge = (Date.now() - dbDate.getTime() - 3_600_000) / 1000;
    const tokenAge = (Date.now() - dbDate.getTime()) / 1000;

    return tokenAge < this.configService.authConfig.activationTokenTimeRate;
  }

  toUserRegisterDto(newUser: NewUserEntity): UserRegisterDto {
    const { updatedAt, createdAt, id, activationToken, ...user } = {
      ...newUser,
    };

    return user;
  }
}
