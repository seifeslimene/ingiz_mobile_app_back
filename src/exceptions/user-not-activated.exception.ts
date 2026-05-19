import { HttpStatus } from '@nestjs/common';

import { HttpExceptionDto } from './http-exception.dto';

export class UserNotActivatedException extends HttpExceptionDto {
  constructor() {
    super('error.user-not-activated', HttpStatus.UNAUTHORIZED);
  }
}
