/* eslint-disable no-console */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Injectable } from '@nestjs/common';
import type { AxiosInstance, AxiosRequestConfig, Method } from 'axios';
import axios from 'axios';
import * as fs from 'fs';
import * as https from 'https';

import { CountryCodeEnum, NationalityCodeEnum } from '@constants/country.enum';
import { UtilsProvider } from '@providers';
import type { UserEntity } from '@user/user.entity';

import { ApiConfigService } from '../api-config.service';
import { CardService } from '../card-pool.service';

import type {
  IAccount,
  IAccounts,
  IApplication,
  IAuthorizePinRequest,
  IAuthorizePinResponse,
  IBalance,
  IBalances,
  ICard,
  ICardDetails,
  ICardHolderInfo,
  ICardLimitRequest,
  ICardPhoneNumber,
  ICardsPoolBody,
  ICodeType,
  IContract,
  IContractByCustomerAndCardIdsRequest,
  ICustomer,
  ICustomerByAccountNumberRequest,
  ICustomerDetails,
  ICustomerDetailsAccount,
  IExternalTransferRequest,
  IFlexibleFields,
  IFundExternalTransferBody,
  IFundTransferBody,
  IFundTransferRequest,
  IIPNTransfer,
  ILinkCard,
  IOtpGeneration,
  IOtpGenerationRequest,
  IPersonalCardReissue,
  IPinRequest,
  IPinResponse,
  IPresentmentBody,
  IPresentmentResponse,
  IRate,
  IReference,
  IStatus,
  ITopUpBody,
  ITopUpResponse,
  ITransaction,
  ITransactions,
  ITransactionSearchBody,
} from './mdp.interface';

@Injectable()
export class MdpService {
  private readonly baseUrl: string = 'https://10.15.10.30';

  private readonly instId: string = '8888';

  private readonly operatorId: string = 'MOPS';

  private readonly agentId: string = '70000182';

  private readonly inistituationPrefix: string = 'mdpbank';

  private axiosInstance: AxiosInstance;

  constructor(
    public readonly configService: ApiConfigService,
    private readonly cardService: CardService,
  ) {
    this.axiosInstance = axios.create({
      httpsAgent: new https.Agent({
        rejectUnauthorized: false,
      }),
    });
    this.authenticate();
  }

  get authUrl(): string {
    return `https://10.15.10.30/authentication-service/${this.inistituationPrefix}/auth`;
  }

  authenticate(): void {
    this.axiosInstance({
      headers: {
        Authorization: this.configService.mdpConfig.authHeader,
      },
      method: 'get',
      url: this.authUrl,
    })
      .then((response) => {
        fs.writeFileSync(
          __dirname + '/../../../token.json',
          JSON.stringify(response.data),
        );
      })
      .catch((error) => this.log(error.response));
  }

  // This API will return customer information by customer number and institution id.
  async getCustomerDetails(customerNumber: string): Promise<ICustomerDetails> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/customers/${customerNumber}`;

    return this.request(url, 'get');
  }

  // This API will return customer information by institution id, customer id type ,and id value,
  // It can retrieve by given national Id , passport number , or driver license number.
  async getCustomerByIdType(
    idType: string,
    idNumber: string,
  ): Promise<ICustomer[]> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/customers/${idType}/${idNumber}`;

    return this.request(url, 'get');
  }

  // This API will return customer account list by institution id and customer Number.
  async getCustomerAccountList(customerNumber: string): Promise<IAccount[]> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/account/${customerNumber}`;

    return this.request(url, 'get');
  }

  // This API will return system ID types possible codes.
  async lookup(type: string): Promise<ICodeType | ICodeType[]> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/instantissuance/lookup/${type}`;

    return this.request(url, 'get');
  }

  //This API will return all available customer cards by institution id and customer number.
  async getCustomerCards(customerNumber: string): Promise<ICard[]> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/${customerNumber}/cards/`;

    return this.request(url, 'get');
  }

  // This API will return Customer Card details by Institution ID and Customer Number and Card ID.
  async getCardDetails(
    customerNumber: string,
    cardId: string,
  ): Promise<ICardDetails> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/${customerNumber}/cards/${cardId}`;

    return this.request(url, 'get');
  }

  // This API will return Customer Card Transactions.
  async getTransactions(
    customerNumber: string,
    cardId: string,
    transactionSearch: ITransactionSearchBody,
  ): Promise<ITransaction[]> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/${customerNumber}/cards/transactions/${cardId}`;

    return this.request(url, 'post', transactionSearch);
  }

  // This API will make Credit Account Presentment Request
  async getCreditAccountPresentment(
    customerNumber: string,
    presentmentBody: IPresentmentBody,
  ): Promise<IPresentmentResponse> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/${customerNumber}/account/presentment/credit`;

    return this.request(url, 'post', presentmentBody);
  }

  // This API will make Debit Account Presentment Request
  async makeDebitAccountPresentment(
    customerNumber: string,
    presentmentBody: IPresentmentBody,
  ): Promise<IPresentmentResponse> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/${customerNumber}/account/presentment/debit`;

    return this.request(url, 'post', presentmentBody);
  }

  // This API will make the process of create card pool for non-Personalized to be used as a stock in the branch.
  async getCardsPool(body: ICardsPoolBody): Promise<IApplication> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/instantissuance/card/pool`;

    return this.request(url, 'post', body);
  }

  // This API will make the process of closing card
  async closeCard(
    customerNumber: string,
    cardId: string,
    contractNumber: string,
    contractType: string,
  ): Promise<any> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/${customerNumber}/cards/close/${cardId}`;

    const data = {
      operatorId: this.operatorId,
      agentId: this.agentId,
      customerNumber,
      contractNumber,
      contractType,
    };

    return this.request(url, 'put', data);
  }

  // This API will submit a card reissue request.
  async reissueCard(
    customerNumber: string,
    cardId: string,
    contractNumber: string,
    contractType: string,
    productNumber: string,
  ): Promise<IApplication> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/${customerNumber}/cards/${cardId}/reissue`;

    const data = {
      operatorId: this.operatorId,
      agentId: this.agentId,
      contractNumber,
      contractType,
      productNumber,
    };

    return this.request(url, 'post', data);
  }

  // This API will submit a card PIN reissue request.
  async reissueCardPin(
    customerNumber: string,
    cardId: string,
    contractNumber: string,
    contractType: string,
    productNumber: string,
  ): Promise<IApplication> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/${customerNumber}/cards/${cardId}/pin/reissue`;

    const data = {
      operatorId: this.operatorId,
      agentId: this.agentId,
      contractNumber,
      contractType,
      productNumber,
    };

    return this.request(url, 'post', data);
  }

  // This API will retrieve all the customer details with all his accounts
  async getCustomerDetailsAccount(
    customerNumber: string,
  ): Promise<ICustomerDetailsAccount> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/customers/${customerNumber}/accounts`;

    return this.request(url, 'get');
  }

  async setPin(
    customerNumber: string,
    cardId: string,
    body: IPinRequest,
  ): Promise<IPinResponse> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/${customerNumber}/cards/${cardId}/pin`;

    return this.request<IPinResponse, IPinRequest>(url, 'post', body);
  }

  // This API will change the card status to “Force PIN Change” status
  async forcePinChange(cardId: string): Promise<IStatus> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/cards/management/${cardId}/force-pin`;

    return this.request(url, 'put');
  }

  // This API will send OTP to the given card holder on the registered mobile.
  async generateOtp(
    customerNumber: string,
    cardMask: string,
    expiryDate: string,
    mobileNumber: string,
  ): Promise<IOtpGeneration> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/${customerNumber}/cards/otp`;

    const data = {
      cardMask,
      expiryDate,
      mobileNumber,
    };

    return this.request(url, 'post', data);
  }

  // This API will retrieve card online balance.
  async getBalance(customerNumber: string, cardId: string): Promise<IBalance> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/${customerNumber}/cards/${cardId}/balance`;

    return this.request(url, 'get');
  }

  // This API will submit a card PIN Count Reset.
  async resetCardPinCounter(
    customerNumber: string,
    cardId: string,
  ): Promise<IStatus> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/${customerNumber}/cards/${cardId}/pin/count/reset`;

    return this.request(url, 'post');
  }

  // This API will change the card status to activated
  async activateCard(cardId: string): Promise<IStatus> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/cards/management/${cardId}/activate`;

    return this.request(url, 'put');
  }

  // This API will change the card status to deactivated
  async deactivateCard(cardId: string): Promise<IStatus> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/cards/management/${cardId}/deactivate`;

    return this.request(url, 'put');
  }

  // This API will change the card status to stolen or lost
  async setCardAsStolenOrLost(cardId: string): Promise<IStatus> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/cards/management/${cardId}/stolen-lost`;

    return this.request(url, 'put');
  }

  // This API will return the customer contracts list
  async getContractsList(customerNumber: string): Promise<IContract[]> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/${customerNumber}/instantissuance/contracts`;

    return this.request(url, 'get');
  }

  // This API will return the Card Holder Information
  async getCardHolderInfo(
    customerNumber: string,
    cardId: string,
  ): Promise<ICardHolderInfo> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/${customerNumber}/cards/${cardId}/holder`;

    return this.request(url, 'get');
  }

  // This API will a new create Customer and link it with an existing card from the card pool(Non-
  // Personalized cards)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  async createCustomer(user: UserEntity): Promise<any> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/customers`;
    const data = await this.getBody(user);

    return this.axiosInstance({
      headers: {
        Authorization: `Bearer ${this.getAccessToken()}`,
      },
      method: 'post',
      url,
      data,
    })
      .then(function (response) {
        let mdpAccountNumber;

        if (response.data.accountList?.length) {
          mdpAccountNumber = response.data.accountList[0].accountNumber;
        }

        return {
          mdpAccountNumber,
          customerNumber: data?.customer.customerNumber,
        };
      })
      .catch((error) => this.log(error.response));
  }

  // This API will assign to an existing customer a specific card from Card pool (Non – Personalized Card Pool).
  async linkCardToCustomer(
    customerNumber: string,
    card: ILinkCard,
  ): Promise<IApplication> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/customers/${customerNumber}/link-card`;
    const data = {
      agentId: this.agentId,
      operatorId: this.operatorId,
      ...card,
    };

    return this.request(url, 'post', data);
  }

  // This API will retrieve the customer mobile number linked to this card.
  async retrieveCardMobileNumber(
    cardNumber: string,
  ): Promise<ICardPhoneNumber> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/customers/card/mobileNumber`;
    const data = {
      cardNumber,
    };

    return this.request(url, 'post', data);
  }

  // This API will transfer money between two accounts in the same card.
  // Note: the currencyCode that will be used will be the currencyCode of
  // the payerAccountNumber
  async transferInternaly(
    fundTransferBody: IFundTransferBody,
  ): Promise<IFundTransferRequest> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/fund-transfer/accounts/internal`;

    return this.request(url, 'post', fundTransferBody);
  }

  // This API will retrieve account list mapped with a given card from the online system.
  async getAccountList(cardId: string): Promise<IAccounts> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/fund-transfer/accList`;

    const data = {
      cardId,
    };

    return this.request(url, 'post', data);
  }

  // This API will retrieve card accounts list.
  async getAccountListByCard(
    customerNumber: string,
    cardId: string,
  ): Promise<IAccount[]> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/${customerNumber}/cards/${cardId}/accounts`;

    return this.request(url, 'get');
  }

  // This API will retrieve Account list of available balances.
  async getBalanceInquiry(accountNumber: string): Promise<IBalances> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/account/balance-inquiry`;

    const data = {
      accountNumber,
    };

    return this.request(url, 'post', data);
  }

  // This API will retrieve specific institution currency exchange rate.
  async getRateExchange(
    sourceCurrency: string,
    destinationCurrency: string,
  ): Promise<IRate> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/rate-exchange`;

    const data = {
      sourceCurrency,
      destinationCurrency,
    };

    return this.request(url, 'post', data);
  }

  // This API will create Perso card.
  async createCard(user: UserEntity): Promise<IApplication> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/customers/issue`;

    const data = this.getBody(user);

    return this.request(url, 'post', data);
  }

  // This API will generate a secured URL containing a secured keypad to set the card pin through it
  async setPinExternaly(
    customerNumber: string,
    cardId: string,
  ): Promise<IPinResponse> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/${customerNumber}/cards/${cardId}/pin`;

    return this.request<IPinResponse>(url, 'post');
  }

  // This API return list of customer card transactions for specific month.
  async getMonthlyTransactions(
    customerNumber: string,
    cardId: string,
    date: string,
  ): Promise<ITransactions> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/${customerNumber}/cards/transactions/${cardId}/date/${date}`;

    return this.request<ITransactions>(url, 'get');
  }

  async getFlexibleFields(): Promise<IFlexibleFields[]> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/instantissuance/lookup/flexible-fields`;

    return this.request(url, 'get');
  }

  // This API will retrieve card loyalty accounts list.
  async getCardLoyaltyAccounts(
    customerNumber: string,
    cardId: string,
  ): Promise<IAccount[]> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/${customerNumber}/cards/${cardId}/loyalty-account`;

    return this.request<IAccount[]>(url, 'get');
  }

  // This API used to check the status of the Set PIN (External) API to determine what is the
  // current request status
  async getPinStatus(
    customerNumber: string,
    cardId: string,
    referenceId: string,
  ): Promise<IStatus> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/${customerNumber}/cards/${cardId}/pin/${referenceId}`;

    return this.request<IStatus>(url, 'get');
  }

  // This API will transfer money from person account to another person account.
  async transferExternaly(
    data: IFundExternalTransferBody,
  ): Promise<IFundTransferRequest> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/fund-transfer/accounts/external`;

    return this.request<IFundTransferRequest, IFundExternalTransferBody>(
      url,
      'post',
      data,
    );
  }

  // This API will return Customer Card details by Institution ID and card number.
  async getCardDetailsByCardNumber(cardNumber: string): Promise<ICardDetails> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/cards/card-details`;

    const data = {
      cardNumber,
    };

    console.log('datayyy', cardNumber);

    return this.request<ICardDetails, typeof data>(url, 'post', data);
  }

  // This API will credit the account linked to the requested currency.
  async topUp(
    customerNumber: string,
    data: ITopUpBody,
  ): Promise<ITopUpResponse> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/${customerNumber}/cards/top-up`;

    return this.request<ITopUpResponse, ITopUpBody>(url, 'post', data);
  }

  // This API will change card limit.
  async setCardLimit(data: ICardLimitRequest): Promise<IStatus> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/cards/change-card-limit`;

    return this.request<IStatus, ICardLimitRequest>(url, 'post', data);
  }

  // This API will generate an otp for a specific customer by his customer number.
  async generateOtpByCustomer(customerNumber: string): Promise<IOtpGeneration> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/otp/generate/${customerNumber}`;

    return this.request<IOtpGeneration>(url, 'get');
  }

  // This API will generate an otp for a specific customer by his customer number.
  async validateOtpByCustomer(data: IOtpGenerationRequest): Promise<IStatus> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/otp/validate`;

    return this.request<IStatus, IOtpGenerationRequest>(url, 'post', data);
  }

  // API used to authorize the card pin.
  async authorizePin(
    data: IAuthorizePinRequest,
  ): Promise<IAuthorizePinResponse> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/cards/pin/auth`;

    return this.request<IAuthorizePinResponse, IAuthorizePinRequest>(
      url,
      'post',
      data,
    );
  }

  // API used to send money through IPN, can be reversed using IPN Payment Reversal
  async transferViaIpn(data: IIPNTransfer): Promise<IFundTransferRequest> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/cards/ipn/debit`;

    return this.request<IFundTransferRequest, IIPNTransfer>(url, 'post', data);
  }

  // API used to receive money through IPN, can be reversed using IPN Payment Reversal
  async recieveViaIpn(data: IIPNTransfer): Promise<IFundTransferRequest> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/cards/ipn/credit`;

    return this.request<IFundTransferRequest, IIPNTransfer>(url, 'post', data);
  }

  // API used to reverse transaction, only available for IPN Debit Account Instant Payment and IPN Credit Account Instant Payment
  async reverseIpnTransaction(
    data: IIPNTransfer | IFundTransferRequest,
  ): Promise<IReference> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/cards/ipn/reversal`;

    return this.request<IReference, IIPNTransfer | IFundTransferRequest>(
      url,
      'post',
      data,
    );
  }

  // This API will retrieve the account details related to the customer by the account number.
  async getAccountDetailsByAccountNumber(
    customerNumber: string,
    accountNumber: string,
  ): Promise<ICustomerByAccountNumberRequest> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/customers/${customerNumber}/accounts/${accountNumber}`;

    return this.request<ICustomerByAccountNumberRequest>(url, 'get');
  }

  // API to retrieve customerId & customerNumber using cardNumber
  async getCustomerByCardNumber(cardNumber: string): Promise<ICustomer> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/customers/by-card-number`;
    const data = {
      cardNumber,
    };

    return this.request<ICustomer, typeof data>(url, 'post', data);
  }

  // API to retrieve Contract by customerNumber and cardId.
  async getContractByCustomerAndCardIds(
    customerNumber: string,
    cardId: string,
    data: IContractByCustomerAndCardIdsRequest,
  ): Promise<IContract> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/${customerNumber}/card/${cardId}/contract`;

    return this.request<IContract, IContractByCustomerAndCardIdsRequest>(
      url,
      'get',
      data,
    );
  }

  // API to upgrade profile by customerNumber.
  async upgradeProfileByCustomerNumber(
    customerNumber: string,
    data: IContractByCustomerAndCardIdsRequest,
  ): Promise<IApplication> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/${customerNumber}/profile/upgrade`;
    const body = {
      agentId: this.agentId,
      operatorId: this.operatorId,
      ...data,
    };

    return this.request<IApplication, IContractByCustomerAndCardIdsRequest>(
      url,
      'post',
      body,
    );
  }

  // External Fund Transfer (Account to Account)
  // This API will transfer money between two accounts in different cards.
  // Note: the currencyCode that will be used will be the currencyCode of the
  async transferExternally(
    data: IExternalTransferRequest,
  ): Promise<IFundTransferRequest> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/fund-transfer/external-transfer`;

    return this.request<IFundTransferRequest, IExternalTransferRequest>(
      url,
      'post',
      data,
    );
  }

  // This API will Re-issue Perso card.
  async reissuePersonalCard(data: IPersonalCardReissue): Promise<IApplication> {
    const url = `${this.baseUrl}/mdpcustomerinfo/api/v1/${this.instId}/customers/re-issue`;
    const body = {
      operatorId: this.operatorId,
      agentId: this.agentId,
      ...data,
    };

    return this.request<IApplication, typeof data>(url, 'post', body);
  }

  private request<S, T = void>(
    url: string,
    method: Method,
    data?: T,
  ): Promise<S> {
    let config: AxiosRequestConfig = {
      headers: {
        Authorization: `Bearer ${this.getAccessToken()}`,
      },
      method,
      url,
    };

    if (data) {
      config = { ...config, data };
    }

    return this.axiosInstance(config)
      .then((response) => response.data)
      .catch((error) => this.log(error.response));
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private async getBody(user: UserEntity): Promise<any> {
    const cardId = await this.cardService.findAvailable();

    if (cardId) {
      await this.cardService.lockCard(cardId);
    }

    return {
      operatorId: this.operatorId,
      agentId: this.agentId,
      customer: {
        address: {
          country: CountryCodeEnum[user.country!.toUpperCase()],
          region: user.region,
          city: user.city,
          street: user.street,
          house: user.house,
        },
        contact: {
          preferredLang: user.preferredLang,
          phone: user.phone,
          email: user.email,
        },
        contract: {
          card: {
            cardId, // "100000094760", // 100000094757
            cardTypeId: '7011',
            cardholder: {
              embossedFirstName: user.firstName,
              embossedSurName: user.lastName,
            },
          },
          productNumber: '80000001',
        },
        customerNumber: user.accountNumber,
        nationality: NationalityCodeEnum[user.nationality!.toUpperCase()],
        person: {
          birthday: UtilsProvider.dateToString(user.birthday),
          gender: user.gender.toUpperCase(),
          placeOfBirth: user.placeOfBirth,
          identityCard: {
            idExpireDate: UtilsProvider.dateToString(user.idExpireDate!),
            idNumber: user.idNumber,
            idType: user.idType,
          },
          personName: {
            firstName: user.firstName,
            secondName: user.lastName,
            surname: user.surname,
          },
        },
      },
    };
  }

  private log(error: any): void {
    // console.log('error', error);
  }

  private getAccessToken(): string {
    const rawdata = fs.readFileSync(__dirname + '/../../../token.json');
    const data = JSON.parse(rawdata.toString());

    return data.access_token;
  }
}
