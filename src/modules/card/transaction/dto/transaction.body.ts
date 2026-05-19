import { ApiPropertyOptional } from '@nestjs/swagger';

export class TransactionDto {
  @ApiPropertyOptional({
    example: '1',
  })
  pageIndex?: number;

  @ApiPropertyOptional({
    example: '10',
  })
  pageSize?: number;

  @ApiPropertyOptional({
    example: 'MONEY_IN',
  })
  transactionType?: string;

  @ApiPropertyOptional({
    example: '10000',
  })
  transactionAmountFrom?: string;

  @ApiPropertyOptional({
    example: '9999',
  })
  transactionAmountTo?: string;

  @ApiPropertyOptional({
    example: '01-01-2000',
  })
  transactionDateFrom?: string;

  @ApiPropertyOptional({
    example: '818',
  })
  billingCurrency?: string;

  @ApiPropertyOptional({
    example: '818',
  })
  currency?: string;

  @ApiPropertyOptional({
    example: '01-01-2021',
  })
  transactionDateTo?: string;
}
