/* eslint-disable sonarjs/no-identical-functions */
import { TransactionSearchBodyDto } from '@card/dto/card-body.dto';
import type { TransactionResponseDto } from '@card/dto/card-response.dto';
import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { Auth, AuthUser } from '@decorators';
import { HttpExceptionDto } from '@exceptions/http-exception.dto';
import { AuthGuard } from '@guards/auth.guard';
import { AuthUserInterceptor } from '@interceptors/auth-user-interceptor.service';
import { UserEntity } from '@user/user.entity';

import { TransactionService } from './transaction.service';

@Controller('customers/:customerNumber/cards/:cardId/transactions')
@ApiTags('transactions')
export class TransactionController {
  constructor(private transactionService: TransactionService) {}

  @Post()
  @Auth()
  @ApiOperation({
    summary: 'Report Card status',
    description: 'Change the card status to “Force PIN Change” status',
  })
  findTransactions(
    @AuthUser() user: UserEntity,
    @Param('cardId') cardId: string,
    @Body() data: TransactionSearchBodyDto,
  ): Promise<TransactionResponseDto[]> {
    if (!user.customerNumber) {
      throw new HttpExceptionDto('not and mdp user', 409);
    }

    return this.transactionService.getTransactions(
      user.customerNumber,
      cardId,
      data,
    );
  }

  @Get('date/:date')
  @Auth()
  @UseGuards(AuthGuard)
  @UseInterceptors(AuthUserInterceptor)
  @ApiOperation({
    summary: 'Get user‘s monthly transaction',
  })
  getMonthlyTransactions(
    @AuthUser() user: UserEntity,
    @Param('cardId') cardId: string,
    @Param('date') date: string,
  ): Promise<unknown> {
    if (!user.customerNumber) {
      throw new HttpExceptionDto('not and mdp user', 409);
    }

    return this.transactionService.getMonthlyTransactions(
      user.customerNumber,
      cardId,
      date,
    );
  }
}
