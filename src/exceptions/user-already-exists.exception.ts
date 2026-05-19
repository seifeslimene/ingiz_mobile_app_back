import { HttpStatus } from '@nestjs/common';
import { ApiExtraModels } from '@nestjs/swagger';

import { HttpExceptionDto } from './http-exception.dto';

@ApiExtraModels()
export class UserAlreadyExistsException extends HttpExceptionDto {
  constructor() {
    super('error.user-already-exists', HttpStatus.CONFLICT);
  }
}
