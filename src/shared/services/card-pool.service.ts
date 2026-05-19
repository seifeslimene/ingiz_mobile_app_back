import { Injectable } from '@nestjs/common';
import type { FindConditions } from 'typeorm';

import type { Optional } from '../../types';

import type { CardPoolEntity } from './card-pool.entity';
import { CardPoolRepository } from './card-pool.repository';

@Injectable()
export class CardService {
  constructor(private readonly cardPoolRepository: CardPoolRepository) {}

  findOne(
    findData: FindConditions<CardPoolEntity>,
  ): Promise<Optional<CardPoolEntity>> {
    return this.cardPoolRepository.findOne(findData);
  }

  async findAvailable(): Promise<Optional<string>> {
    const card = await this.findOne({
      status: 'AVAILABLE',
    });

    return card?.cardId;
  }

  async lockCard(cardId: string): Promise<void> {
    const card = await this.findOne({ cardId });

    if (card) {
      this.cardPoolRepository
        .update(card?.id, {
          status: 'LOCKED',
        })
        .catch((error) => {
          // @FIXME
          // eslint-disable-next-line no-console
          console.log('error:', error);
        });
    }
  }
}
