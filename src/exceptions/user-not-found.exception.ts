import { HttpStatus } from '@nestjs/common';

import { HttpExceptionDto } from './http-exception.dto';

export class UserNotFoundException extends HttpExceptionDto {
  constructor() {
    super('error.user_not_found', HttpStatus.NOT_FOUND);
  }
}
