import { Repository } from 'typeorm';
import { EntityRepository } from 'typeorm/decorator/EntityRepository';

import { CardPoolEntity } from './card-pool.entity';

@EntityRepository(CardPoolEntity)
export class CardPoolRepository extends Repository<CardPoolEntity> {}
