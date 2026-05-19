import { Injectable } from '@nestjs/common';

import type {
  IApplication,
  IBalances,
  IContract,
  IContractByCustomerAndCardIdsRequest,
  ICustomer,
  ICustomerByAccountNumberRequest,
  ICustomerDetailsAccount,
} from '@shared/services/mdp/mdp.interface';
import { MdpService } from '@shared/services/mdp/mdp.service';

@Injectable()
export class CustomerService {
  constructor(private readonly mdpService: MdpService) {}

  async getCustomerDetails(accountNumber: string): Promise<unknown> {
    return this.mdpService.getCustomerDetails(accountNumber);
  }

  async getCustomerByIdType(
    idType: string,
    idNumber: string,
  ): Promise<ICustomer[]> {
    return this.mdpService.getCustomerByIdType(idType, idNumber);
  }

  async getCustomerDetailsAccount(
    customerNumber: string,
  ): Promise<ICustomerDetailsAccount> {
    return this.mdpService.getCustomerDetailsAccount(customerNumber);
  }

  async getContractsList(customerNumber: string): Promise<IContract[]> {
    return this.mdpService.getContractsList(customerNumber);
  }

  async getBalanceInquiry(accountNumber: string): Promise<IBalances> {
    return this.mdpService.getBalanceInquiry(accountNumber);
  }

  async getAccountDetailsByAccountNumber(
    customerNumber: string,
    accountNumber: string,
  ): Promise<ICustomerByAccountNumberRequest> {
    return this.mdpService.getAccountDetailsByAccountNumber(
      customerNumber,
      accountNumber,
    );
  }

  async getCustomerByCardNumber(cardNumber: string): Promise<ICustomer> {
    return this.mdpService.getCustomerByCardNumber(cardNumber);
  }

  async upgradeProfileByCustomerNumber(
    customerNumber: string,
    data: IContractByCustomerAndCardIdsRequest,
  ): Promise<IApplication> {
    return this.mdpService.upgradeProfileByCustomerNumber(customerNumber, data);
  }
}
