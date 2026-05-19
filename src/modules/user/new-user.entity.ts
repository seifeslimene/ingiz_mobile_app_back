import { Column, Entity } from 'typeorm';

import { AbstractEntity } from '@common/abstract.entity';
import { UseDto } from '@decorators';

import { NewUserDto } from './dto/new-user.dto';

@Entity({ name: 'new_user' })
@UseDto(NewUserDto)
export class NewUserEntity extends AbstractEntity<NewUserDto> {
  @Column({ nullable: false })
  phone: string;

  @Column({ nullable: false })
  password: string;

  @Column({ nullable: false })
  activationToken: number;
}
