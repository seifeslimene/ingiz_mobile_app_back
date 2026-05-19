import { Injectable } from '@nestjs/common';

import type {
  ICardPhoneNumber,
  IContract,
  IContractByCustomerAndCardIdsRequest,
  IStatus,
} from '@shared/services/mdp/mdp.interface';
import { MdpService } from '@shared/services/mdp/mdp.service';

import type {
  AuthorizePinBodyDto,
  CardLimitBodyDto,
  IPNTransferBodyDto,
  TopUpBodyDto,
  TransactionSearchBodyDto,
} from './dto/card-body.dto';
import type {
  AccountDto,
  AuthorizePinResponsedto,
  CardDetailsDto,
  CardDto,
  FundTransferResponseDto,
  OtpGenerationResponseDto,
  PinResponseDto,
  ReferenceResponseDto,
  StatusDto,
  TopUpResponseDto,
  TransactionResponseDto,
} from './dto/card-response.dto';

@Injectable()
export class CardService {
  constructor(private readonly mdpService: MdpService) {}

  async forcePinChange(cardId: string): Promise<StatusDto> {
    return this.mdpService.forcePinChange(cardId);
  }

  async activateCard(cardId: string): Promise<StatusDto> {
    return this.mdpService.activateCard(cardId);
  }

  async deactivateCard(cardId: string): Promise<StatusDto> {
    return this.mdpService.deactivateCard(cardId);
  }

  async setCardAsStolenOrLost(cardId: string): Promise<StatusDto> {
    return this.mdpService.setCardAsStolenOrLost(cardId);
  }

  async getCardDetailsByCardNumber(
    cardNumber: string,
  ): Promise<CardDetailsDto> {
    return this.mdpService.getCardDetailsByCardNumber(cardNumber);
  }

  async setCardLimit(data: CardLimitBodyDto): Promise<StatusDto> {
    return this.mdpService.setCardLimit(data);
  }

  async authorizePin(
    data: AuthorizePinBodyDto,
  ): Promise<AuthorizePinResponsedto> {
    return this.mdpService.authorizePin(data);
  }

  async transferViaIpn(
    data: IPNTransferBodyDto,
  ): Promise<FundTransferResponseDto> {
    return this.mdpService.transferViaIpn(data);
  }

  async recieveViaIpn(
    data: IPNTransferBodyDto,
  ): Promise<FundTransferResponseDto> {
    return this.mdpService.recieveViaIpn(data);
  }

  async reverseIpnTransaction(
    data: IPNTransferBodyDto,
  ): Promise<ReferenceResponseDto> {
    return this.mdpService.reverseIpnTransaction(data);
  }

  async setPin(
    customerNumber: string,
    cardId: string,
    data: IPNTransferBodyDto,
  ): Promise<PinResponseDto> {
    return this.mdpService.setPin(customerNumber, cardId, data);
  }

  async getCustomerCards(customerNumber: string): Promise<CardDto[]> {
    return this.mdpService.getCustomerCards(customerNumber);
  }

  async generateOtp(
    customerNumber: string,
    cardMask: string,
    expiryDate: string,
    mobileNumber: string,
  ): Promise<OtpGenerationResponseDto> {
    return this.mdpService.generateOtp(
      customerNumber,
      cardMask,
      expiryDate,
      mobileNumber,
    );
  }

  async topUp(
    customerNumber: string,
    data: TopUpBodyDto,
  ): Promise<TopUpResponseDto> {
    return this.mdpService.topUp(customerNumber, data);
  }

  async getCardDetails(
    customerNumber: string,
    cardId: string,
  ): Promise<CardDetailsDto> {
    return this.mdpService.getCardDetails(customerNumber, cardId);
  }

  async getTransactions(
    customerNumber: string,
    cardId: string,
    transactionSearch: TransactionSearchBodyDto,
  ): Promise<TransactionResponseDto[]> {
    return this.mdpService.getTransactions(
      customerNumber,
      cardId,
      transactionSearch,
    );
  }

  async getBalance(customerNumber: string, cardId: string): Promise<unknown> {
    return this.mdpService.getBalance(customerNumber, cardId);
  }

  async getCardHolderInfo(
    customerNumber: string,
    cardId: string,
  ): Promise<unknown> {
    return this.mdpService.getCardHolderInfo(customerNumber, cardId);
  }

  async getAccountListByCard(
    customerNumber: string,
    cardId: string,
  ): Promise<unknown> {
    return this.mdpService.getAccountListByCard(customerNumber, cardId);
  }

  //   async getContractByCustomerAndCardIds(
  //     customerNumber: string,
  //     cardId: string,
  //   ): Promise<unknown> {
  //     return this.mdpService.getContractByCustomerAndCardIds(
  //       customerNumber,
  //       cardId,
  //     );
  //   }

  async getCardLoyaltyAccounts(
    customerNumber: string,
    cardId: string,
  ): Promise<AccountDto[]> {
    return this.mdpService.getCardLoyaltyAccounts(customerNumber, cardId);
  }

  async getCardsPool(): Promise<unknown> {
    const data = {
      agentId: '70000182',
      cardCount: 5,
      cardholderName: 'MYBANK',
      companyShortName: 'MYBANK',
      contractNumber: '71091111048',
      customerNumber: '71111236',
      embossedName: 'MYBANK',
      productNumber: '70000313',
      cardTypeId: '7026',
    };

    return this.mdpService.getCardsPool(data);
  }

  async resetCardPinCounter(
    customerNumber: string,
    cardId: string,
  ): Promise<IStatus> {
    return this.mdpService.resetCardPinCounter(customerNumber, cardId);
  }

  async retrieveCardMobileNumber(
    cardNumber: string,
  ): Promise<ICardPhoneNumber> {
    return this.mdpService.retrieveCardMobileNumber(cardNumber);
  }

  async getContractByCustomerAndCardIds(
    customerNumber: string,
    cardId: string,
    data: IContractByCustomerAndCardIdsRequest,
  ): Promise<IContract> {
    return this.mdpService.getContractByCustomerAndCardIds(
      customerNumber,
      cardId,
      data,
    );
  }
}
