import { Body, Controller, Param, Post, Put } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { Auth } from '@decorators';

import {
  AuthorizePinBodyDto,
  CardDetailsBodyDto,
  CardLimitBodyDto,
  FundTransferBodyDto,
  IPNTransferBodyDto,
} from './dto/card-body.dto';
import type {
  AuthorizePinResponsedto,
  CardDetailsDto,
  FundTransferResponseDto,
  ReferenceResponseDto,
  StatusDto,
} from './dto/card-response.dto';
import { CardService } from './card.service';

@Controller('cards')
@ApiTags('cards')
export class CardController {
  constructor(private cardService: CardService) {}

  @Post('mobileNumber')
  @Auth()
  retrieveCardMobileNumber(@Body() body: CardDetailsBodyDto): Promise<unknown> {
    return this.cardService.retrieveCardMobileNumber(body.cardNumber);
  }

  @Put('management/:cardId/force-pin')
  @Auth()
  @ApiOperation({
    summary: 'Change Card Status to "Forced PIN Change"',
    description:
      'This API will change the card status to “Force PIN Change” status',
  })
  forcePinChange(@Param('cardId') cardId: string): Promise<StatusDto> {
    return this.cardService.forcePinChange(cardId);
  }

  @Put('management/:cardId/activate')
  @Auth()
  @ApiOperation({
    summary: 'Card Activation',
    description: 'Change the card status to activated.',
  })
  activate(@Param('cardId') cardId: string): Promise<StatusDto> {
    return this.cardService.activateCard(cardId);
  }

  @Put('management/:cardId/deactivate')
  @Auth()
  @ApiOperation({
    summary: 'Card Deactivation',
    description: 'Change the card status to deactivated.',
  })
  deactivate(@Param('cardId') cardId: string): Promise<StatusDto> {
    return this.cardService.deactivateCard(cardId);
  }

  @Put('management/:cardId/stolen-lost')
  @Auth()
  @ApiOperation({
    summary: 'Report Card status',
    description: 'Change the card status to stolen or lost.',
  })
  reportStolenOrLost(@Param('cardId') cardId: string): Promise<StatusDto> {
    return this.cardService.setCardAsStolenOrLost(cardId);
  }

  @Post('card-details')
  @Auth()
  @ApiOperation({
    summary: 'Get user‘s card details by card number.',
  })
  getCardDetailsByCardNumber(
    @Body() data: CardDetailsBodyDto,
  ): Promise<CardDetailsDto> {
    return this.cardService.getCardDetailsByCardNumber(data.cardNumber);
  }

  @Post('change-card-limit')
  @Auth()
  @ApiOperation({
    summary: 'Change card limit',
  })
  setCardLimit(@Body() data: CardLimitBodyDto): Promise<StatusDto> {
    return this.cardService.setCardLimit(data);
  }

  @Post('pin/auth')
  @Auth()
  @ApiOperation({
    summary: 'Authorize the card pin.',
  })
  authorizePin(
    @Body() data: AuthorizePinBodyDto,
  ): Promise<AuthorizePinResponsedto> {
    return this.cardService.authorizePin(data);
  }

  @Post('ipn/debit')
  @Auth()
  @ApiOperation({
    summary: 'Transfer Via Ipn',
    description:
      'API used to send money through IPN, can be reversed using IPN Payment Reversal',
  })
  transferViaIpn(
    @Body() data: IPNTransferBodyDto,
  ): Promise<FundTransferResponseDto> {
    return this.cardService.transferViaIpn(data);
  }

  @Post('ipn/credit')
  @Auth()
  @ApiOperation({
    summary: 'Recieve Via Ipn',
    description:
      'API used to receive money through IPN, can be reversed using IPN Payment Reversal',
  })
  recieveViaIpn(
    @Body() data: IPNTransferBodyDto,
  ): Promise<FundTransferResponseDto> {
    return this.cardService.recieveViaIpn(data);
  }

  @Post('ipn/reversal')
  @Auth()
  @ApiOperation({
    summary: 'Reverse Ipn Transaction',
    description:
      'API used to reverse transaction, only available for IPN Debit Account Instant Payment and IPN Credit Account Instant Payment',
  })
  reverseIpnTransaction(
    @Body() data: FundTransferBodyDto,
  ): Promise<ReferenceResponseDto> {
    return this.cardService.reverseIpnTransaction(data);
  }
}
