import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsDateString,
  IsDefined,
  IsEnum,
  IsNotEmptyObject,
  IsObject,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';

import { AddressDto } from '@auth/dto/address.dto';
import { Gender } from '@constants/gender.enum';
import { RoleType } from '@constants/role-type';
import { Trim } from '@decorators';

import { IdentityCardDto } from './identity-card.dto';

export class UpdateUserDto {
  @ApiPropertyOptional({
    description: 'User’s first name.',
    example: 'Ahmed',
  })
  @IsString()
  @IsOptional()
  @Trim()
  readonly firstName?: string;

  @ApiPropertyOptional({
    description: 'User’s last name.',
    example: 'Zayed',
  })
  @IsString()
  @IsOptional()
  @Trim()
  readonly lastName?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @Trim()
  readonly email?: string;

  @ApiPropertyOptional({
    description: 'User’s middle name.',
    example: 'Ali',
  })
  @IsString()
  @IsOptional()
  @Trim()
  readonly middleName?: string;

  @ApiPropertyOptional({
    description: 'The person’s date of birth.',
    type: Date,
    example: '1986-08-30',
  })
  @IsDateString()
  @Trim()
  readonly birthday?: Date;

  @ApiProperty({
    description: 'The person’s address.',
  })
  @Type(() => AddressDto)
  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  readonly address?: AddressDto;

  @ApiPropertyOptional({
    enum: Gender,
    examples: ['Female', 'Male'],
    description:
      'The person’s gender (International regulations require either “male” or “female”).',
  })
  @IsEnum(Gender)
  @Trim()
  gender?: Gender;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  @Trim()
  readonly nationality?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  @Trim()
  readonly preferredLang?: string;

  @ApiPropertyOptional()
  @Type(() => IdentityCardDto)
  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  identityCard?: IdentityCardDto;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  @Trim()
  placeOfBirth?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  @Trim()
  surname?: string;

  // @TODO: RoleType is all caps and Gender is Camelcase
  @ApiPropertyOptional({
    enum: RoleType,
    default: RoleType.USER,
    examples: ['USER', 'ADMIN'],
    description: 'Role IDs to which the user is assigned.',
  })
  @IsEnum(RoleType)
  @Trim()
  role?: RoleType;
}
