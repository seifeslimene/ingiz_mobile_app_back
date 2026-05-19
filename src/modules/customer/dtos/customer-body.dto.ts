import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

import type { IContractByCustomerAndCardIdsRequest } from '@shared/services/mdp/mdp.interface';

export class ContractByCustomerAndCardIdsRequestDto
  implements IContractByCustomerAndCardIdsRequest
{
  @ApiProperty()
  @IsString()
  newCategory: string;

  @ApiProperty()
  @IsString()
  productNumber: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  contractNumber: string;

  @ApiProperty()
  @IsString()
  idType: string;

  @ApiProperty()
  @IsString()
  idNumber: string;
}
