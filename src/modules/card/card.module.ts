import { Module } from '@nestjs/common';

import { TransactionController } from './transaction/transaction.controller';
import { TransactionService } from './transaction/transaction.service';
import { CardController } from './card.controller';
import { CardService } from './card.service';
import { CustomerCardController } from './customer-card.controller';

@Module({
  imports: [],
  providers: [CardService, TransactionService],
  exports: [CardService],
  controllers: [CardController, TransactionController, CustomerCardController],
})
export class CardModule {}
