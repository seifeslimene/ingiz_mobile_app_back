import { HttpException } from '@nestjs/common';
import { ApiProperty } from '@nestjs/swagger';

export class HttpExceptionDto extends HttpException {
  @ApiProperty()
  error: string;

  @ApiProperty()
  statusCode: string;

  @ApiProperty()
  message: string;

  constructor(error: string, code: number) {
    super(error, code);
  }
}
