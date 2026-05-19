// eslint-disable-next-line max-classes-per-file
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

import type {
  IAuthorizePinRequest,
  ICardLimitRequest,
  IFundTransferRequest,
  IIPNTransfer,
  ITopUpBody,
  ITransactionSearchBody,
} from '@shared/services/mdp/mdp.interface';

export class CardDetailsBodyDto {
  @ApiProperty()
  @IsString()
  cardNumber: string;
}

export class CardLimitBodyDto implements ICardLimitRequest {
  @ApiProperty()
  @IsString()
  cardNumber: string;

  @ApiProperty()
  @IsString()
  dateFrom: string;

  @ApiProperty()
  @IsString()
  dateTo: string;

  @ApiProperty()
  @IsString()
  newLimit: string;

  @ApiProperty()
  @IsString()
  limitType: string;
}

export class AuthorizePinBodyDto implements IAuthorizePinRequest {
  @ApiProperty()
  @IsString()
  cardNumber: string;

  @ApiProperty()
  @IsString()
  pin: string;
}

export class IPNTransferBodyDto implements IIPNTransfer {
  @ApiProperty()
  @IsString()
  cardNumber: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  otp?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  amount?: number;
}

export class FundTransferBodyDto
  extends IPNTransferBodyDto
  implements IFundTransferRequest
{
  @ApiProperty()
  @IsString()
  refNumber: string;

  @ApiProperty()
  @IsString()
  authorizationCode: string;

  @ApiProperty()
  @IsString()
  stan: string;

  @ApiProperty()
  @IsString()
  transactionDateTime: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  transactionType?: string | undefined;
}

export class OtpBodyDto {
  cardMask: string;

  expiryDate: string;

  mobileNumber: string;
}

export class TopUpBodyDto implements ITopUpBody {
  cardNumber: string;

  amount: string;

  currencyCode: string;

  referenceNumber: string;
}

export class TransactionSearchBodyDto implements ITransactionSearchBody {
  pageIndex?: number;

  pageSize?: number;

  transactionType?: string;

  transactionAmountFrom?: string;

  transactionAmountTo?: string;

  transactionDateFrom?: string;

  billingCurrency?: string;

  currency?: string;

  transactionDateTo?: string;
}
