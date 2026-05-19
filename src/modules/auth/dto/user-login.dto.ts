import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class UserLoginDto {
  @ApiProperty({
    description: 'User’s phone number. It must start with +206',
    example: '+20612345678',
  })
  @IsString()
  @IsNotEmpty()
  readonly phone: string;

  @IsString()
  @ApiProperty({
    description: 'User’s password to log in to Ingiz.',
    minLength: 6,
    example: '123456',
  })
  @MinLength(6)
  readonly password: string;
}
