import { HttpStatus, UnauthorizedException } from '@nestjs/common';
import { ApiExtraModels } from '@nestjs/swagger';

import { HttpExceptionDto } from './http-exception.dto';

@ApiExtraModels(UnauthorizedException)
export class ExpiredActivationTokenException extends HttpExceptionDto {
  constructor() {
    super('error.expired-activation-token', HttpStatus.UNAUTHORIZED);
  }
}
