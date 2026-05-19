// eslint-disable-next-line max-classes-per-file
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

import type {
  IAccount,
  IAuthorizePinResponse,
  ICard,
  ICardDetails,
  ICardLimits,
  IFundTransferRequest,
  IOtpGeneration,
  IPinResponse,
  IReference,
  IStatus,
  ITopUpResponse,
  ITransaction,
} from '@shared/services/mdp/mdp.interface';

export class CardDto implements ICard {
  @ApiProperty({
    example: '100000094770',
  })
  id: string;

  @ApiProperty({
    example: '888888******5952',
  })
  cardMask: string;

  @ApiProperty({
    example: '888888******5952',
  })
  cardNumber: string;

  @ApiProperty({
    example: 'EGP',
  })
  currencyName: string;

  @ApiProperty({
    example: '818',
  })
  currencyCode: string;

  @ApiProperty({
    example: 'Forced PIN change',
  })
  backOfficeStatus: string;

  @ApiProperty({
    example: 'Forced PIN change',
  })
  status: string;

  @ApiProperty({
    example: '14',
  })
  statusCode: string;

  @ApiProperty({
    example: '88880051295',
  })
  accountNumber: string;

  @ApiProperty({
    example: '03.2025',
  })
  expirationDate: string;

  @ApiProperty({
    example: ' ',
  })
  embossedName: string;

  @ApiProperty({
    example: ' ',
  })
  seqNumber: string;

  @ApiProperty({
    example: 'MOHAMED ALI',
  })
  cardholderName: string;

  @ApiProperty({
    example: 'Meeza network',
  })
  networkName: string;

  @ApiProperty({
    example: 'MOPS Personalized Card',
  })
  productName: string;

  @ApiProperty({
    example: '0',
  })
  availableBalance: number;

  @ApiProperty({
    example: 'Primary',
  })
  category: string;

  @ApiProperty({
    example: '7011',
  })
  cardType: string;

  @ApiProperty({
    example: 'Issued',
  })
  state: string;

  @ApiProperty({
    example: 'In_personalization_bureau',
  })
  deliveryStatus: string;

  @ApiProperty({
    example: '08-03-2022',
  })
  creationDate: string;

  @ApiPropertyOptional()
  expirDate: string;

  @ApiPropertyOptional()
  holdBalance: number;
}

export class StatusDto implements IStatus {
  status: string;
}

export class CardDetailsDto implements ICardDetails {
  issDate: string;

  expirDate: string;

  id: string;

  personName: string;

  cardTypeId: number;

  cardType: string;

  status: string;

  statusCode: string;

  backOfficeStatus: string;

  state: string;

  cardNumber: string;

  cardMask: string;

  seqNumber: string;

  network: string;

  category: string;

  agentName: string;

  agentNumber: string;

  productNumber: string;

  productName: string;

  counterInvalidPin: number;

  stateChangeReason: string;

  statusChangeReason: string;

  stateChangeDate: string;

  statusChangeDate?: string | undefined;

  accountNumber: string;

  creditLimit?: string | undefined;

  currency?: string | undefined;

  avalBalance: number;

  holdBalance: number;

  currentBalance?: number | undefined;

  accountList: AccountDto[];

  cardLimits: ICardLimits;

  virtual: boolean;
}

export class AuthorizePinResponsedto implements IAuthorizePinResponse {
  refNumber: string;

  responseCode: string;
}

export class FundTransferResponseDto implements IFundTransferRequest {
  refNumber: string;

  authorizationCode: string;

  stan: string;

  transactionDateTime: string;

  transactionType?: string | undefined;
}

export class ReferenceResponseDto implements IReference {
  refNumber: string;
}

export class PinResponseDto implements IPinResponse {
  url: string;

  referenceId: number;
}

export class OtpGenerationResponseDto implements IOtpGeneration {
  status?: string | undefined;

  otpId: string;

  attemptsNumber: string;

  expirationDateTime: string;
}

export class TopUpResponseDto implements ITopUpResponse {
  referenceNumber: string;
}

export class AccountDto implements IAccount {
  accountId: number;

  accountNumber: string;

  accountType: string;

  accountTypeName: string;

  currencyCode: string;

  currencyName: string;

  avalBalance: string;

  holdBalance: string;
}

export class TransactionResponseDto implements ITransaction {
  transactionId: string;

  transactionDate: string;

  postDate?: string | undefined;

  billingAmount: number;

  billingCurrency: string;

  transactionAmount: number;

  transactionCurrency: string;

  transactionType: string;

  transactionTypeId: string;

  cardNumber: string;

  mcc: string;

  merchantName?: string | undefined;

  country: string;

  status: string;

  transactionDescription: string;

  isReverse: boolean;
}
