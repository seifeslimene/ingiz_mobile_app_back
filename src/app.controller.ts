import { CardService } from '@card/card.service';
import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiBody, ApiOperation, ApiTags } from '@nestjs/swagger';

import { AuthService } from '@auth/auth.service';
import { UserLoginDto } from '@auth/dto/user-login.dto';
import { UtilsProvider } from '@providers';
import { MdpService } from '@shared/services/mdp/mdp.service';
import { NewUserService } from '@user/new-user.service';
import { UserService } from '@user/user.service';

import { ValidateOtpDto } from './modules/otp/dtos/validate.dto';

@Controller('/')
@ApiTags('/')
export class AppController {
  constructor(
    public readonly userService: UserService,
    public readonly newUserService: NewUserService,
    public readonly authService: AuthService,
    public readonly mdpService: MdpService,
    public readonly cardService: CardService,
  ) {}

  @Get('lookup/:type')
  async lookup(@Param('type') type: string): Promise<unknown> {
    return this.mdpService.lookup(type);
  }

  @Get('instantissuance/lookup/flexible-fields')
  async getFlexibleFields(): Promise<unknown> {
    return this.mdpService.getFlexibleFields();
  }

  @Get('otp/generate/:customerNumber')
  async generateOtpByCustomer(
    @Param('customerNumber') customerNumber: string,
  ): Promise<unknown> {
    return this.mdpService.generateOtpByCustomer(customerNumber);
  }

  @Post('otp/validate')
  async validateOtpByCustomer(@Body() data: ValidateOtpDto): Promise<unknown> {
    return this.mdpService.validateOtpByCustomer(data);
  }

  @Get('dev/cards')
  async getCard(): Promise<unknown> {
    return this.cardService.getCardsPool();
  }

  @Post('dev/token')
  @ApiOperation({
    summary: 'Dev only: return activation token for a pending user',
    description:
      'Registration does not send email in this codebase; use this locally to read `new_user.activation_token` after sign-up.',
  })
  @ApiBody({ type: UserLoginDto })
  async userToken(@Body() userLoginDto: UserLoginDto): Promise<number | void> {
    const user = await this.newUserService.findOne({
      phone: userLoginDto.phone,
    });

    if (!user) {
      return;
    }

    const isPasswordValid = await UtilsProvider.validateHash(
      userLoginDto.password,
      user?.password,
    );

    if (!isPasswordValid) {
      return;
    }

    return user?.activationToken;
  }

  @Post('rate-exchange')
  getRateExchange(@Body() data: Record<string, string>): Promise<unknown> {
    return this.mdpService.getRateExchange(
      data.sourceCurrency,
      data?.destinationCurrency,
    );
  }
}
