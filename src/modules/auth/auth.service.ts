import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

import { TokenType } from '@constants/token-type';
import { UserNotActivatedException } from '@exceptions/user-not-activated.exception';
import { UserNotFoundException } from '@exceptions/user-not-found.exception';
import { UtilsProvider } from '@providers';
import { ApiConfigService } from '@shared/services/api-config.service';
import type { UserDto } from '@user/dto/user-dto';
import { NewUserService } from '@user/new-user.service';
import type { UserEntity } from '@user/user.entity';
import { UserService } from '@user/user.service';

import { TokenPayloadDto } from './dto/token-payload.dto';
import type { UserLoginDto } from './dto/user-login.dto';

@Injectable()
export class AuthService {
  constructor(
    public readonly jwtService: JwtService,
    public readonly configService: ApiConfigService,
    public readonly userService: UserService,
    public readonly newUserService: NewUserService,
  ) {}

  async createToken(user: UserEntity | UserDto): Promise<TokenPayloadDto> {
    return new TokenPayloadDto({
      expiresIn: this.configService.authConfig.jwtExpirationTime,
      accessToken: await this.jwtService.signAsync({
        userId: user.id,
        role: user.role,
        type: TokenType.ACCESS_TOKEN,
      }),
    });
  }

  async validateUser(userLoginDto: UserLoginDto): Promise<UserEntity> {
    const user = await this.userService.findOne({
      phone: userLoginDto.phone,
    });

    if (user) {
      const isPasswordValid = await UtilsProvider.validateHash(
        userLoginDto.password,
        user?.password,
      );

      if (!isPasswordValid) {
        throw new UserNotFoundException();
      }

      return user;
    }

    const newUser = await this.newUserService.findOne({
      phone: userLoginDto.phone,
    });

    if (!newUser) {
      throw new UserNotFoundException();
    }

    const isPasswordValid = await UtilsProvider.validateHash(
      userLoginDto.password,
      newUser?.password,
    );

    // eslint-disable-next-line unicorn/prefer-ternary
    if (!isPasswordValid) {
      throw new UserNotFoundException();
    } else {
      throw new UserNotActivatedException();
    }
  }
}
