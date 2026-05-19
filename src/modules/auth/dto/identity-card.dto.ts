import { ApiProperty } from '@nestjs/swagger';
import { IsDateString } from 'class-validator';

export class IdentityCardDto2 {
  @ApiProperty({
    description: 'Gov card’s expiration date.',
    type: Date,
    example: '2027-08-30',
  })
  @IsDateString()
  readonly idExpireDate: Date;

  @ApiProperty()
  readonly idNumber: number;

  @ApiProperty()
  readonly idType: string;
}
