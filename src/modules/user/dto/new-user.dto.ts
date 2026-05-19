import { ApiProperty } from '@nestjs/swagger';

import { AbstractDto } from '@common/dto/abstract.dto';
import type { NewUserEntity } from '@user/new-user.entity';

export class NewUserDto extends AbstractDto {
  @ApiProperty()
  activationToken: number;

  @ApiProperty()
  phone?: string;

  constructor(user: NewUserEntity) {
    super(user);
    this.activationToken = user.activationToken;
    this.phone = user.phone;
  }
}
