import { HttpStatus } from '@nestjs/common';

import { HttpExceptionDto } from './http-exception.dto';

export class InvalideActivationTokenException extends HttpExceptionDto {
  constructor() {
    super('error.invalide-activation-token', HttpStatus.NOT_FOUND);
  }
}
