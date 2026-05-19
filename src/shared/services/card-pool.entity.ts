import { Column, Entity } from 'typeorm';

import { AbstractEntity } from '@common/abstract.entity';

@Entity({ name: 'card_pool' })
export class CardPoolEntity extends AbstractEntity {
  @Column({ nullable: false, unique: true })
  cardId: string;

  @Column({ nullable: false, default: 'AVAILABLE' })
  status: string;
}
