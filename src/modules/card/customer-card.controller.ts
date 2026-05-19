/* eslint-disable sonarjs/no-identical-functions */
import {
  Body,
  Controller,
  Get,
  HttpStatus,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

import { Auth, AuthUser } from '@decorators';
import { HttpExceptionDto } from '@exceptions/http-exception.dto';
import { UserEntity } from '@user/user.entity';

import { ContractByCustomerAndCardIdsRequestDto } from '../customer/dtos/customer-body.dto';

import { OtpBodyDto, TopUpBodyDto } from './dto/card-body.dto';
import type {
  AccountDto,
  CardDetailsDto,
  OtpGenerationResponseDto,
  TopUpResponseDto,
} from './dto/card-response.dto';
import { CardDto } from './dto/card-response.dto';
import { ActivationResponseDto } from './card.dto';
import { CardService } from './card.service';

@Controller('customers/:customerNumber/cards')
@ApiTags('customers/:customerNumber/cards')
export class CustomerCardController {
  constructor(private cardService: CardService) {}

  @Get()
  @Auth()
  @ApiOperation({
    summary: 'List all user‘s cards',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'List of cards',
    type: CardDto,
    isArray: true,
  })
  getCustomerCards(@AuthUser() user: UserEntity): Promise<CardDto[]> {
    if (!user.customerNumber) {
      throw new HttpExceptionDto('not and mdp user', 409);
    }

    return this.cardService.getCustomerCards(user.customerNumber);
  }

  @Get('/otp')
  @Auth()
  @ApiOperation({
    summary: 'Get user‘s cards',
    description: 'Get customer card details by card ID.',
  })
  generateOtp(
    @AuthUser() user: UserEntity,
    @Body() data: OtpBodyDto,
  ): Promise<OtpGenerationResponseDto> {
    if (!user.customerNumber) {
      throw new HttpExceptionDto('not and mdp user', 409);
    }

    const { cardMask, expiryDate, mobileNumber } = data;

    return this.cardService.generateOtp(
      user.customerNumber,
      cardMask,
      expiryDate,
      mobileNumber,
    );
  }

  @Get('top-up')
  @Auth()
  @ApiOperation({
    summary:
      'This API will credit the account linked to the requested currency',
  })
  topUp(
    @AuthUser() user: UserEntity,
    @Body() data: TopUpBodyDto,
  ): Promise<TopUpResponseDto> {
    if (!user.customerNumber) {
      throw new HttpExceptionDto('not and mdp user', 409);
    }

    return this.cardService.topUp(user.customerNumber, data);
  }

  @Get(':cardId')
  @Auth()
  @ApiOperation({
    summary: 'Get user‘s cards',
    description: 'Get customer card details by card ID.',
  })
  getCardDetails(
    @AuthUser() user: UserEntity,
    @Param('cardId') cardId: string,
  ): Promise<CardDetailsDto> {
    if (!user.customerNumber) {
      throw new HttpExceptionDto('not and mdp user', 409);
    }

    return this.cardService.getCardDetails(user.customerNumber, cardId);
  }

  @Get(':cardId/loyalty-account')
  @Auth()
  @ApiOperation({
    summary: 'Get user‘s card loyalty',
  })
  getCardLoyaltyAccounts(
    @AuthUser() user: UserEntity,
    @Param('customerNumber') customerNumber: string,
    @Param('cardId') cardId: string,
  ): Promise<AccountDto[]> {
    if (!user.customerNumber) {
      throw new HttpExceptionDto('not and mdp user', 409);
    }

    return this.cardService.getCardLoyaltyAccounts(customerNumber, cardId);
  }

  @Put(':cardId/close')
  @Auth()
  @ApiOperation({
    summary: 'Report Card status',
    description: 'Change the card status to “Force PIN Change” status',
  })
  close(): ActivationResponseDto {
    return {
      status: '1',
    };
  }

  @Put(':cardId/reissue')
  @Auth()
  @ApiOperation({
    summary: 'Report Card status',
    description: 'Change the card status to “Force PIN Change” status',
  })
  reissue(): ActivationResponseDto {
    return {
      status: '1',
    };
  }

  // 2 API
  @Post(':cardId/pin')
  @Auth()
  @ApiOperation({
    summary: 'Report Card status',
    description: 'Change the card status to “Force PIN Change” status',
  })
  setPin(): ActivationResponseDto {
    return {
      status: '1',
    };
  }

  @Get(':cardId/holder')
  @Auth()
  @ApiOperation({
    summary: 'Get user‘s card holder',
  })
  getHolder(
    @AuthUser() user: UserEntity,
    @Param('cardId') cardId: string,
  ): Promise<unknown> {
    if (!user.customerNumber) {
      throw new HttpExceptionDto('not and mdp user', 409);
    }

    return this.cardService.getCardHolderInfo(user.customerNumber, cardId);
  }

  @Get(':cardId/accounts')
  @Auth()
  @ApiOperation({
    summary: 'Get user‘s card accounts',
  })
  getAccountListByCard(
    @AuthUser() user: UserEntity,
    @Param('cardId') cardId: string,
  ): Promise<unknown> {
    if (!user.customerNumber) {
      throw new HttpExceptionDto('not and mdp user', 409);
    }

    return this.cardService.getAccountListByCard(user.customerNumber, cardId);
  }

  @Get(':cardId/balance')
  @Auth()
  @ApiOperation({
    summary: 'Get user‘s balance',
  })
  getBalance(
    @AuthUser() user: UserEntity,
    @Param('cardId') cardId: string,
  ): Promise<unknown> {
    if (!user.customerNumber) {
      throw new HttpExceptionDto('not and mdp user', 409);
    }

    return this.cardService.getBalance(user.customerNumber, cardId);
  }

  @Post(':cardId/contract')
  @Auth()
  @ApiOperation({
    summary: 'Get user‘s card accounts',
  })
  getContractByCustomerAndCardIds(
    @AuthUser() user: UserEntity,
    @Param('customerNumber') customerNumber: string,
    @Param('cardId') cardId: string,
    @Body() data: ContractByCustomerAndCardIdsRequestDto,
  ): Promise<unknown> {
    if (!user.customerNumber) {
      throw new HttpExceptionDto('not and mdp user', 409);
    }

    return this.cardService.getContractByCustomerAndCardIds(
      customerNumber,
      cardId,
      data,
    );
  }

  @Put(':cardId/pin/reissue')
  @Auth()
  @ApiOperation({
    summary: 'Report Card status',
    description: 'Change the card status to “Force PIN Change” status',
  })
  reissuePin(): ActivationResponseDto {
    return {
      status: '1',
    };
  }

  @Get(':cardId/pin/:referenceId')
  @Auth()
  @ApiOperation({
    summary: 'Get user‘s card loyalty',
  })
  getPinStatus(
    @AuthUser() user: UserEntity,
    @Param('cardId') cardId: string,
  ): Promise<unknown> {
    if (!user.customerNumber) {
      throw new HttpExceptionDto('not and mdp user', 409);
    }

    return this.cardService.getCardLoyaltyAccounts(user.customerNumber, cardId);
  }

  @Get(':cardId/transactions/date/:date')
  @Auth()
  @ApiOperation({
    summary: 'Report Card status',
    description: 'Change the card status to “Force PIN Change” status',
  })
  findMonthlyTransactions(): ActivationResponseDto {
    return {
      status: '1',
    };
  }

  @Get(':cardId/pin/count/reset')
  @Auth()
  @ApiOperation({
    summary: 'Card PIN Count Reset',
  })
  resetCardPinCounter(
    @Param('customerNumber') customerNumber: string,
    @Param('cardId') cardId: string,
  ): Promise<unknown> {
    return this.cardService.resetCardPinCounter(customerNumber, cardId);
  }
}
