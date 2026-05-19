import { HttpStatus, UnauthorizedException } from '@nestjs/common';
import { ApiExtraModels } from '@nestjs/swagger';

import { HttpExceptionDto } from './http-exception.dto';

@ApiExtraModels(UnauthorizedException)
export class ActivationTokenRateLimintingException extends HttpExceptionDto {
  constructor() {
    super('error.activation-token-rate-limiting', HttpStatus.TOO_MANY_REQUESTS);
  }
}
