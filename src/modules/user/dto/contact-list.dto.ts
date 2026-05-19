import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsString } from 'class-validator';

export class ContactListDto {
  @ApiProperty({
    example: '["+20612345678", "+20612345675"]',
  })
  @IsArray()
  @IsString({ each: true })
  phone: string[];
}
