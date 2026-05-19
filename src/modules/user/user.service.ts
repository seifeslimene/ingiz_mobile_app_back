import { Injectable } from '@nestjs/common';
import type { DeleteResult, FindConditions, UpdateResult } from 'typeorm';
import { In } from 'typeorm';

import type { UserRegisterDto } from '@auth/dto/user-register.dto';
import type { PageDto } from '@common/dto/page.dto';
import { UserNotFoundException } from '@exceptions/user-not-found.exception';
import { UtilsProvider } from '@providers';
import { GeneratorService } from '@shared/services/generator.service';
import type { IAccount, IBalances } from '@shared/services/mdp/mdp.interface';
import { MdpService } from '@shared/services/mdp/mdp.service';

import type { Optional } from '../../types';

import type { UpdateUserDto } from './dto/update-user.dto';
import type { UserDto } from './dto/user-dto';
import type { UsersPageOptionsDto } from './dto/users-page-options.dto';
import type { IMdp } from './interface/mdp.interface';
import type { NewUserEntity } from './new-user.entity';
import { NewUserRepository } from './new-user.repository';
import type { UserEntity } from './user.entity';
import { UserRepository } from './user.repository';

@Injectable()
export class UserService {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly newUserRepository: NewUserRepository,
    private readonly generatorService: GeneratorService,
    private readonly mdpService: MdpService,
  ) {}

  /**
   * Find single user
   */
  findOne(findData: FindConditions<UserEntity>): Promise<Optional<UserEntity>> {
    return this.userRepository.findOne(findData);
  }

  async findByUsernameOrEmail(
    options: Partial<{ username: string; email: string }>,
  ): Promise<Optional<UserEntity>> {
    const queryBuilder = this.userRepository.createQueryBuilder('user');

    if (options.email) {
      queryBuilder.orWhere('user.email = :email', {
        email: options.email,
      });
    }

    if (options.username) {
      queryBuilder.orWhere('user.username = :username', {
        username: options.username,
      });
    }

    return queryBuilder.getOne();
  }

  async findByPhoneNumber(phone: string[]): Promise<UserDto[]> {
    const userEntities = await this.userRepository.find({
      where: { phone: In(phone) },
    });

    return userEntities.map((userEntity) => userEntity.toDto());
  }

  async createUser(userRegisterDto: UserRegisterDto): Promise<UserEntity> {
    const accountNumber = UtilsProvider.generateAccountId();
    const user = this.userRepository.create({
      accountNumber,
      ...userRegisterDto,
    });

    return this.userRepository.save(user);
  }

  async createNewUser(
    userRegisterDto: UserRegisterDto,
  ): Promise<NewUserEntity> {
    const activationToken = this.generatorService.verificationCode();
    const user = this.newUserRepository.create({
      ...userRegisterDto,
      activationToken,
    });

    return this.userRepository.save(user);
  }

  async getUsers(
    pageOptionsDto: UsersPageOptionsDto,
  ): Promise<PageDto<UserDto>> {
    const queryBuilder = this.userRepository.createQueryBuilder('user');
    const [items, pageMetaDto] = await queryBuilder.paginate(pageOptionsDto);

    return items.toPageDto(pageMetaDto);
  }

  async getUser(userId: string): Promise<UserDto> {
    const queryBuilder = this.userRepository.createQueryBuilder('user');

    queryBuilder.where('user.id = :userId', { userId });

    const userEntity = await queryBuilder.getOne();

    if (!userEntity) {
      throw new UserNotFoundException();
    }

    return userEntity.toDto();
  }

  async update(
    id: string,
    updateUserDto: UpdateUserDto,
  ): Promise<UpdateResult> {
    const { address, identityCard, ...data } = updateUserDto;
    let result;
    // move it to subscriber
    const userEntity = await this.findOne({ id });

    if (userEntity) {
      result = await this.userRepository.update(id, {
        ...data,
        ...address,
        ...identityCard,
      });
    }

    return result;
  }

  async createMdpAccount(id: string): Promise<IMdp | undefined> {
    const userEntity = await this.findOne({ id });

    if (!userEntity) {
      throw new UserNotFoundException();
    }

    const { mdpAccountNumber, customerNumber } =
      await this.mdpService.createCustomer(userEntity);

    return { mdpAccountNumber, customerNumber };
  }

  async delete(email: string): Promise<DeleteResult> {
    return this.userRepository.delete({ email });
  }

  async getBalanceInquiry(accountNumber: string): Promise<IBalances> {
    return this.mdpService.getBalanceInquiry(accountNumber);
  }

  async getCustomerAccountList(accountNumber: string): Promise<IAccount[]> {
    return this.mdpService.getCustomerAccountList(accountNumber);
  }
}
