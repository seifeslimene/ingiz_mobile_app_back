import { Module } from '@nestjs/common';

import { AccountController } from './account.controller';
import { CustomerController } from './customer.controller';
import { CustomerService } from './customer.service';

@Module({
  controllers: [CustomerController, AccountController],
  providers: [CustomerService],
})
export class CustomerModule {}
