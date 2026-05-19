import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import {
  ApiConflictResponse,
  ApiExtraModels,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiTooManyRequestsResponse,
  ApiUnauthorizedResponse,
  ApiUnprocessableEntityResponse,
  getSchemaPath,
} from '@nestjs/swagger';

import { ActivationTokenRateLimintingException } from '@exceptions/activation-token-rate-limiting.exception';
import { ExpiredActivationTokenException } from '@exceptions/expired-activation-token.exception';
import { HttpExceptionDto } from '@exceptions/http-exception.dto';
import { InvalideActivationTokenException } from '@exceptions/invalide-activation-token.exception';
import { UserAlreadyExistsException } from '@exceptions/user-already-exists.exception';
import { UserNotActivatedException } from '@exceptions/user-not-activated.exception';
import { UserNotFoundException } from '@exceptions/user-not-found.exception';
// import { NewUserDto } from '@user/dto/new-user.dto';
import { UserDto } from '@user/dto/user-dto';
import { NewUserService } from '@user/new-user.service';
import { UserService } from '@user/user.service';

import { LoginPayloadDto } from './dto/login-payload.dto';
import { UserActivateDto } from './dto/user-activate.dto';
import { UserLoginDto } from './dto/user-login.dto';
import { UserRegisterDto } from './dto/user-register.dto';
import { AuthService } from './auth.service';

@Controller('auth')
@ApiExtraModels(
  UserNotFoundException,
  InvalideActivationTokenException,
  ExpiredActivationTokenException,
)
@ApiTags('auth')
export class AuthController {
  constructor(
    public readonly userService: UserService,
    public readonly newUserService: NewUserService,
    public readonly authService: AuthService,
  ) {}

  // @TODO: add cron to remove new accounts after X days
  // @TODO: Make the X day configurable
  @Post('register')
  @ApiOperation({
    summary: 'Create a new account',
    description: `Creates a new account then send an email to the user with an activation token 
      that can be used to complete the activation process. Accounts which are not activated in X days will be removed.`,
  })
  @ApiOkResponse({ type: UserDto, description: 'Successfully Registered' })
  @ApiConflictResponse({
    type: UserAlreadyExistsException,
    description: 'Email already used',
  })
  @ApiUnprocessableEntityResponse({
    type: HttpExceptionDto,
    description: 'Missing or invalid field(s)',
  })
  async userRegister(@Body() userRegisterDto: UserRegisterDto): Promise<void> {
    await this.newUserService.createUser(userRegisterDto);
  }

  @Post('login')
  @ApiOperation({
    description: 'Authenticate a user in Ingiz.',
  })
  @ApiOkResponse({
    type: LoginPayloadDto,
    description: 'User info with access token',
  })
  @ApiNotFoundResponse({
    type: UserNotFoundException,
    description: 'Wrong email or password',
  })
  @ApiUnauthorizedResponse({
    type: UserNotActivatedException,
    description: 'error.user-not-activated',
  })
  @ApiUnprocessableEntityResponse({
    type: HttpExceptionDto,
    description: 'Missing or invalid field(s)',
  })
  async userLogin(
    @Body() userLoginDto: UserLoginDto,
  ): Promise<LoginPayloadDto> {
    const userEntity = await this.authService.validateUser(userLoginDto);

    const token = await this.authService.createToken(userEntity);

    return new LoginPayloadDto(userEntity.toDto(), token);
  }

  @Post('activate')
  @ApiOperation({
    summary: 'Activate a new account',
    description:
      'A six-digit number sent to user‘s email. To verify email ownership and to stop accounts from being created by bots.',
  })
  @ApiOkResponse({
    type: UserDto,
    description: 'Successfully activated',
  })
  @ApiNotFoundResponse({
    schema: {
      oneOf: [
        { $ref: getSchemaPath(UserNotFoundException) },
        { $ref: getSchemaPath(InvalideActivationTokenException) },
      ],
    },
    description: 'error.invalide-activation-token <br> Wrong email or password',
  })
  @ApiUnauthorizedResponse({
    type: ExpiredActivationTokenException,
    description: 'error.expired-activation-token',
  })
  @ApiUnprocessableEntityResponse({
    type: HttpExceptionDto,
    description: 'Missing or invalid field(s)',
  })
  async userActivate(
    @Body() userActivateDto: UserActivateDto,
  ): Promise<UserDto> {
    const { phone, password, activationToken } = userActivateDto;
    const newUser = await this.newUserService.findByCredentials(
      phone,
      password,
    );

    if (!newUser) {
      throw new UserNotFoundException();
    }

    if (this.newUserService.hasActivationTokenExpired(newUser)) {
      throw new ExpiredActivationTokenException();
    }

    if (newUser.activationToken !== activationToken) {
      throw new InvalideActivationTokenException();
    }

    const userRegisterDto = this.newUserService.toUserRegisterDto(newUser);

    const user = await this.userService.createUser(userRegisterDto);
    await this.newUserService.delete(user.phone);

    // @TODO add user to mdp
    return user.toDto();
  }

  @Post('resend-activation-code')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({
    description: `Re-send activation code to user‘s email.
    A rate limiting is defined in ACTIVATION_TOKEN_TIME_RATE (.env) 
    to prevent sending too many request in short time period.`,
  })
  @ApiNoContentResponse({
    description:
      'There is no response content, but the activation code is resent to the user‘s email.',
  })
  @ApiNotFoundResponse({
    type: UserNotFoundException,
    description: 'Wrong email or password',
  })
  @ApiTooManyRequestsResponse({
    type: ActivationTokenRateLimintingException,
    description:
      'Re-send token already been requested for that account within the last X minutes as defined in ACTIVATION_TOKEN_TIME_RATE',
  })
  @ApiUnprocessableEntityResponse({
    type: HttpExceptionDto,
    description: 'Missing or invalid field(s)',
  })
  async resendActivationCode(
    @Body() userLoginDto: UserLoginDto,
  ): Promise<void> {
    const { phone, password } = userLoginDto;
    const user = await this.newUserService.findByCredentials(phone, password);

    if (!user) {
      throw new UserNotFoundException();
    }

    if (this.newUserService.hasRateLimitReached(user)) {
      throw new ActivationTokenRateLimintingException();
    }

    await this.newUserService.updateActivationToken(user.id);
  }
}
