import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsString } from 'class-validator';

import { Trim } from '@decorators';

export class IdentityCardDto {
  @ApiProperty({
    example: '2035-03-30',
  })
  @IsDateString()
  @Trim()
  idExpireDate: Date;

  @ApiProperty({
    example: '29603301701176',
  })
  @IsString()
  idNumber: string;

  @ApiProperty({
    example: 'IDTP0045',
  })
  @IsString()
  idType: string;
}
