import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class AddressDto {
  @ApiProperty({
    example: 'Egypt',
  })
  @IsString()
  readonly country: string;

  @ApiProperty({
    example: 'Cairo',
  })
  @IsString()
  readonly region: string;

  @ApiProperty({
    example: 'Nasr City',
  })
  @IsString()
  readonly city: string;

  @ApiProperty({
    example: 'Nasr Road',
  })
  @IsString()
  readonly street: string;

  @ApiProperty({
    example: '75',
  })
  @IsString()
  readonly house: string;
}
