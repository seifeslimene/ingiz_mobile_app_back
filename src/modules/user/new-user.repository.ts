import { Repository } from 'typeorm';
import { EntityRepository } from 'typeorm/decorator/EntityRepository';

import { NewUserEntity } from './new-user.entity';

@EntityRepository(NewUserEntity)
export class NewUserRepository extends Repository<NewUserEntity> {}
