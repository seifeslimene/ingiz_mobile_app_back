import { Column, Entity } from 'typeorm';

import { AbstractEntity } from '@common/abstract.entity';
import { AccountStatus } from '@constants/account-status.enum';
import { Gender } from '@constants/gender.enum';
import { RoleType } from '@constants/role-type';
import { UseDto } from '@decorators';

import { UserDto } from './dto/user-dto';

@Entity({ name: 'user' })
@UseDto(UserDto)
export class UserEntity extends AbstractEntity<UserDto> {
  @Column({ nullable: true })
  firstName: string;

  @Column({ nullable: true })
  lastName: string;

  @Column({ nullable: true })
  middleName?: string;

  @Column({ unique: true, nullable: true })
  email: string;

  @Column({ nullable: false })
  password: string;

  @Column({ nullable: false, unique: true })
  phone: string;

  @Column({ nullable: true, type: Date })
  birthday: Date;

  @Column({ type: 'enum', enum: RoleType, default: RoleType.USER })
  role: RoleType;

  @Column({ type: 'enum', enum: Gender, default: Gender.MALE })
  gender: Gender;

  @Column({ nullable: true })
  avatar?: string;

  @Column({ type: 'enum', enum: AccountStatus, default: AccountStatus.PENDING })
  status: AccountStatus;

  @Column({ nullable: true })
  country?: string;

  @Column({ nullable: true })
  region?: string;

  @Column({ nullable: true })
  city?: string;

  @Column({ nullable: true })
  street?: string;

  @Column({ nullable: true })
  house?: string;

  @Column({ nullable: true })
  nationality?: string;

  @Column({ nullable: true })
  preferredLang?: string;

  @Column({ nullable: true, type: Date })
  idExpireDate?: Date;

  @Column({ nullable: true })
  idNumber?: string;

  @Column({ nullable: true })
  idType?: string;

  @Column({ nullable: true })
  placeOfBirth?: string;

  @Column({ nullable: true })
  surname?: string;

  @Column({ nullable: true })
  accountNumber?: string;

  @Column({ nullable: true })
  mdpAccountNumber?: string;

  @Column({ nullable: true })
  customerNumber?: string;
}
