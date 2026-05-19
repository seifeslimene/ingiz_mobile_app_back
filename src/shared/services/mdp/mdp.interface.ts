export interface IAccount {
  accountId: number;
  accountNumber: string;
  accountType: string;
  accountTypeName: string;
  currencyCode: string;
  currencyName: string;
  avalBalance: string;
  holdBalance: string;
}

export interface IAccounts {
  accounts: IAccount[];
}

export interface ICodeType {
  code?: string;
  desc?: string;
  isDefault?: boolean;
  cardTypeId?: string;
  name?: string;
  id?: string;
  type?: string;
  mandatory?: boolean;
}

export interface ICard {
  id: string;
  cardMask: string;
  cardNumber: string;
  currencyName: string;
  currencyCode: string;
  status: string;
  statusCode: string;
  backOfficeStatus: string;
  accountNumber: string;
  expirDate: string;
  embossedName: string;
  seqNumber: string;
  cardholderName: string;
  networkName: string;
  productName: string;
  availableBalance: number;
  holdBalance: number;
  category: string;
  cardType: string;
  state: string;
  deliveryStatus: string;
  creationDate: string;
  expirationDate: string;
}

export interface ICardLimits {
  cashLimit: string;
  purchaseLimit: string;
  transferLimit: string;
  avalilableCashLimit: string;
  avalilablePurchaseLimit: string;
  avalilableTransferLimit: string;
  countryLimit: string;
  terminalLimit: string;
}

export interface ICardDetails {
  issDate: string;
  expirDate: string;
  id: string;
  personName: string;
  cardTypeId: number;
  cardType: string;
  status: string;
  statusCode: string;
  backOfficeStatus: string;
  state: string;
  cardNumber: string;
  cardMask: string;
  seqNumber: string;
  network: string;
  category: string;
  agentName: string;
  agentNumber: string;
  productNumber: string;
  productName: string;
  counterInvalidPin: number;
  stateChangeReason: string;
  statusChangeReason: string;
  stateChangeDate: string;
  statusChangeDate?: string;
  accountNumber: string;
  creditLimit?: string;
  currency?: string;
  avalBalance: number;
  holdBalance: number;
  currentBalance?: number;
  accountList: IAccount[];
  cardLimits: ICardLimits;
  virtual: boolean;
}

export interface ITransactionSearchBody {
  pageIndex?: number;
  pageSize?: number;
  transactionType?: string;
  transactionAmountFrom?: string;
  transactionAmountTo?: string;
  transactionDateFrom?: string;
  billingCurrency?: string;
  currency?: string;
  transactionDateTo?: string;
}

export interface IPresentmentBody {
  accountNumber?: string;
  cardId?: string;
  cardNumber?: string;
  amount: number;
  referenceNumber?: string;
}

export interface ITransaction {
  transactionId: string;
  transactionDate: string;
  postDate?: string;
  billingAmount: number;
  billingCurrency: string;
  transactionAmount: number;
  transactionCurrency: string;
  transactionType: string;
  transactionTypeId: string;
  cardNumber: string;
  mcc: string;
  merchantName?: string;
  country: string;
  status: string;
  transactionDescription: string;
  isReverse: boolean;
}

export interface ITransactions {
  totalSize: number;
  cardNumber: string;
  transaction: ITransaction[];
}

export interface IAccountList {
  accountNumber: string;
  accountCurrency: string;
}

export interface IApplication {
  applicationId: number;
  applicationStatus?: string;
  errors?: string[];
  cardId?: string;
  cardNumber?: string;
  accountList?: IAccountList[];
  cardsUIDLists?: ICardUID[];
}

export interface IDocument {
  idType: string;
  idTypeName: string;
  idNumber: string;
  idExpireDate: string;
}

export interface IAddress {
  country: string;
  countryName: string;
  region: string;
  city: string;
  street: string;
  house: string;
}

export interface IContact {
  preferredLang: string;
  phone: string;
  email: string;
}

export interface ICustomer {
  customerId: number;
  customerNumber: string;
  nationalityCode: string;
  nationality: string;
  firstName: string;
  secondName: string;
  surname: string;
  gender: string;
  birthday: string;
  placeOfBirth: string;
  categoryName?: string;
}

export interface ICustomerDetails {
  mobileNumber: string;
  birthday: string;
  customerId: number;
  documents: IDocument[];
  address: IAddress;
  contact: IContact;
  customerDetailsDTO: ICustomer;
}

export interface ICustomerDetailsAccount extends ICustomerDetails {
  accounts: IAccount[];
}

export interface IStatus {
  status: string;
}

export interface IOtpGeneration {
  status?: string;
  otpId: string;
  attemptsNumber: string;
  expirationDateTime: string;
}

export interface IOtpGenerationRequest {
  otp?: string;
  otpId: string;
}

export interface IBalance {
  balance: string;
  currencyISOCode: string;
  currencyCode: string;
  currencyName: string;
}

export interface IContract {
  contractNumber: string;
  contractType: string;
  product: string;
  startDate: string;
  endDate: string;
}

export interface ICardHolderInfo {
  firstName: string;
  secondName: string;
  surname: string;
  gender: string;
  birthDay: string;
  cardHolderNumber: string;
  cardHolderName: string;
}

export interface ICardPhoneNumber {
  customerNumber: string;
  mobileNumber: string;
  cardId: string;
}

export interface IFundTransferBody {
  cardId: string;
  beneficiaryAccountNumber: string;
  payerAccountNumber: string;
  paymentAmount: string;
}

export interface IFundExternalTransferBody {
  beneficiaryCardId: string;
  payerCardId: string;
  instId: string;
  paymentAmount: string;
  currencyCode: string;
  refNumber: string;
}

export interface IExternalTransferRequest {
  payerCardId: string;
  payerAccountNumber: string;
  beneficiaryCardId: string;
  beneficiaryAccountNumber: string;
  paymentAmount: string;
}

export interface IFundTransferRequest {
  refNumber: string;
  authorizationCode: string;
  stan: string;
  transactionDateTime: string;
  transactionType?: string;
}

export interface IAmount {
  amountType: string;
  amountTypeName: string;
  currencyCode: string;
  amountSign: string;
  amount: number;
}

export interface IBalances {
  balances: IAmount[];
}

export interface IRate {
  rate: string;
}

export interface IPinResponse {
  url: string;
  referenceId: number;
}

export interface ITopUpBody {
  cardNumber: string;
  amount: string;
  currencyCode: string;
  referenceNumber: string;
}

export interface ITopUpResponse {
  referenceNumber: string;
}

export interface IPresentmentResponse {
  referenceNumber: string;
}

export interface ICardLimitRequest {
  cardNumber: string;
  dateFrom: string;
  dateTo: string;
  newLimit: string;
  limitType: string;
}

export interface IAuthorizePinRequest {
  cardNumber: string;
  pin: string;
}

export interface IAuthorizePinResponse {
  refNumber: string;
  responseCode: string;
}

export interface IIPNTransfer {
  cardNumber: string;
  amount?: number;
}

export interface IReference {
  refNumber: string;
}

export interface ICustomerByAccountNumberRequest {
  accountId: number;
  accountNumber: string;
  accountType: string;
  accountTypeName: string;
  currencyCode: string;
  currencyName: string;
  status: string;
  statusName: string;
  availableBalance: number;
  accountOpenDate: string;
  lastApplicationDate: string;
  statusChangeDate: string;
  lastApplicationUser: string;
  statusChangeReason: string;
  statusChangeReasonDescription: string;
  statusChangeUser: string;
  agentId: string;
  agentName: string;
  agentNumber: string;
  productNumber: string;
  prevStatus: string;
  prevStatusDescription: string;
}

export interface IContractByCustomerAndCardIdsRequest {
  newCategory: string;
  productNumber: string;
  contractNumber: string;
  idType: string;
  idNumber: string;
}

export interface ICardsPoolBody {
  agentId: string;
  cardCount: number;
  cardholderName: string;
  companyShortName: string;
  contractNumber: string;
  customerNumber: string;
  embossedName: string;
  productNumber: string;
  cardTypeId: string;
}

export interface ICardUID {
  uid: string;
}

export interface IPinRequest {
  cardNumber: string;
  otp?: string;
}

export interface ILinkCard {
  accountNumber: string;
  cardId: string;
  cardTypeId: string;
  embossedFirstName: string;
  embossedSurName: string;
  productNumber: string;
}

export interface IFlexibleFields {
  id: string;
  code: string;
  name: string;
  type: string;
  mandatory: boolean;
}

export interface IPersonalCardReissue {
  customerNumber: string;
  accountNumber: string;
  embossedFirstName: string;
  embossedSurname: string;
}
