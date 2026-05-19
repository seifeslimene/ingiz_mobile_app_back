import { Body, Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { Auth } from '@decorators';

import { CustomerService } from './customer.service';

@Controller('accounts')
@ApiTags('accounts')
export class AccountController {
  constructor(private customerService: CustomerService) {}

  @Get('balance-inquiry')
  @Auth()
  @ApiOperation({
    summary: 'This API will retrieve Account list of available balances.',
  })
  getBalance(@Body() data: Record<string, string>): Promise<unknown> {
    return this.customerService.getBalanceInquiry(data?.accountNumber);
  }
}
