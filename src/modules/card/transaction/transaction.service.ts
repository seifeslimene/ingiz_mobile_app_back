import { Injectable } from '@nestjs/common';

import type {
  ITransaction,
  ITransactions,
} from '@shared/services/mdp/mdp.interface';
import { MdpService } from '@shared/services/mdp/mdp.service';

import type { TransactionDto } from './dto/transaction.body';

@Injectable()
export class TransactionService {
  constructor(private readonly mdpService: MdpService) {}

  async getTransactions(
    customerNumber: string,
    cardId: string,
    transaction: TransactionDto,
  ): Promise<ITransaction[]> {
    return this.mdpService.getTransactions(customerNumber, cardId, transaction);
  }

  async getMonthlyTransactions(
    customerNumber: string,
    cardId: string,
    date: string,
  ): Promise<ITransactions> {
    return this.mdpService.getMonthlyTransactions(customerNumber, cardId, date);
  }
}
