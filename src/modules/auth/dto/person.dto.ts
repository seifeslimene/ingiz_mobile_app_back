import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsEmail, IsEnum, IsNotEmpty } from 'class-validator';

import { Gender } from '@constants/gender.enum';
import { Trim } from '@decorators';

export class PersonDto {
  @ApiProperty({
    description: 'The person’s date of birth.',
    type: Date,
    example: '1986-08-30',
  })
  @IsDateString()
  readonly birthday: Date;

  @ApiProperty({
    enum: Gender,
    examples: ['Female', 'Male'],
    description:
      'The person’s gender (International regulations require either “male” or “female”).',
  })
  @IsEnum(Gender)
  readonly gender: string;

  @ApiProperty()
  readonly placeOfBirth: string;

  @ApiProperty()
  readonly firstName: string;

  @ApiProperty()
  readonly secondName: string;

  @ApiProperty()
  readonly surname: string;

  @ApiProperty()
  readonly nationality: string;

  @IsEmail()
  @IsNotEmpty()
  @Trim()
  @ApiProperty({
    description: 'User’s email address associated with Ingiz account.',
    example: 'ahmed.zayed@example.com',
  })
  readonly email: string;

  @ApiProperty({
    description: 'User’s phone number. It must start with +206',
    example: '+20612345678',
  })
  @IsNotEmpty()
  readonly phone: string;
}
