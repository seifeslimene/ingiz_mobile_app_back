import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber } from 'class-validator';

import { UserLoginDto } from './user-login.dto';

export class UserActivateDto extends UserLoginDto {
  @ApiProperty({
    example: '896960',
    description: 'A six-digit number sent to user‘s email.',
  })
  @IsNumber()
  @IsNotEmpty()
  readonly activationToken: number;
}
