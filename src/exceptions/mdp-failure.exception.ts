import { HttpStatus } from '@nestjs/common';

import { HttpExceptionDto } from './http-exception.dto';

export class MdpFailureException extends HttpExceptionDto {
  constructor() {
    super('error.user_not_attached', HttpStatus.FAILED_DEPENDENCY);
  }
}
