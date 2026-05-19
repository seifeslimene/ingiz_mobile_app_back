/* eslint-disable no-console */
/* eslint-disable sonarjs/no-identical-functions */
import { CardDetailsBodyDto } from '@card/dto/card-body.dto';
import {
  Body,
  Controller,
  Get,
  HttpException,
  Param,
  Post,
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { Auth, AuthUser } from '@decorators';
import { UserEntity } from '@user/user.entity';

import { ContractByCustomerAndCardIdsRequestDto } from './dtos/customer-body.dto';
import { CustomerService } from './customer.service';

@Controller('customers')
@ApiTags('customers')
export class CustomerController {
  constructor(private customerService: CustomerService) {}

  @Post()
  @Auth()
  @ApiOperation({
    summary: 'This API returns customer information by customer number',
  })
  findAll(): // @AuthUser() user: UserEntity,
  // @Param('customerNumber') customerNumber: string,
  void {
    throw new HttpException('Not Implemented Yet!', 500);
  }

  @Post('issue')
  @Auth()
  @ApiOperation({
    summary: 'This API returns customer information by customer number',
  })
  foo(
    @AuthUser() user: UserEntity,
    @Param('customerNumber') customerNumber: string,
  ): void {
    console.log(user, customerNumber);

    throw new HttpException('Not Implemented Yet!', 500);
  }

  @Post('by-card-number')
  @Auth()
  @ApiOperation({
    summary: 'This API returns customer information by customer number',
  })
  async getAccountDetailsByAccountNumber(
    @Body() data: CardDetailsBodyDto,
  ): Promise<unknown> {
    return this.customerService.getCustomerByCardNumber(data.cardNumber);
  }

  @Post('re-issue')
  @Auth()
  @ApiOperation({
    summary: 'This API returns customer information by customer number',
  })
  baz(
    @AuthUser() user: UserEntity,
    @Param('customerNumber') customerNumber: string,
  ): void {
    console.log(user, customerNumber);

    throw new HttpException('Not Implemented Yet!', 500);
  }

  @Get(':customerNumber')
  @Auth()
  @ApiOperation({
    summary: 'This API returns customer information by customer number',
  })
  findOne(
    @AuthUser() user: UserEntity,
    @Param('customerNumber') customerNumber: string,
  ): Promise<unknown> {
    if (customerNumber !== user.customerNumber) {
      throw new HttpException('Not Implemented Yet!', 500);
    }

    return this.customerService.getCustomerDetails(customerNumber);
  }

  @Get(':customerNumber/accounts')
  @Auth()
  @ApiOperation({
    summary: 'This API returns all customer details with all his accounts.',
  })
  findAllAccounts(
    @Param('customerNumber') customerNumber: string,
  ): Promise<unknown> {
    return this.customerService.getCustomerDetailsAccount(customerNumber);
  }

  @Post(':customerNumber/link-card')
  @Auth()
  @ApiOperation({
    summary: 'This API returns all customer details with all his accounts.',
  })
  findAllLinkedCards(
    @AuthUser() user: UserEntity,
    @Param('customerNumber') customerNumber: string,
  ): void {
    console.log(user, customerNumber);

    throw new HttpException('Not Implemented Yet!', 500);
  }

  @Post(':customerNumber/profile/upgrade')
  @Auth()
  upgradeProfileByCustomerNumber(
    @Param('customerNumber') customerNumber: string,
    @Body() data: ContractByCustomerAndCardIdsRequestDto,
  ): Promise<unknown> {
    return this.customerService.upgradeProfileByCustomerNumber(
      customerNumber,
      data,
    );
  }

  @Get(':customerNumber/accounts/:accountNumber')
  @Auth()
  @ApiOperation({
    summary: 'This API returns all customer details with all his accounts.',
  })
  findOneAccount(
    @Param('customerNumber') customerNumber: string,
    @Param('accountNumber') accountNumber: string,
  ): Promise<unknown> {
    return this.customerService.getAccountDetailsByAccountNumber(
      customerNumber,
      accountNumber,
    );
  }

  @Get(':idType/:idNumber')
  @Auth()
  @ApiOperation({
    summary:
      'This API returns customer information by offcial Ids (passport number...)',
    description:
      'This API returns customer information by offcial Ids (national Id , passport number , or driver license number)',
  })
  async findByDocId(
    @Param('idType') idType: string,
    @Param('idNumber') idNumber: string,
  ): Promise<unknown> {
    return this.customerService.getCustomerByIdType(idType, idNumber);
  }

  @Get(':customerNumber/instantissuance/contracts')
  @Auth()
  async getContractsList(
    @Param('customerNumber') customerNumber: string,
  ): Promise<unknown> {
    return this.customerService.getContractsList(customerNumber);
  }
}
