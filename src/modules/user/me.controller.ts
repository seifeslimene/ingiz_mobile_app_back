import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Put,
} from '@nestjs/common';
import {
  ApiOkResponse,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

import { RoleType } from '@constants/role-type';
import { Auth, AuthUser } from '@decorators';

import { ContactListDto } from './dto/contact-list.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserDto } from './dto/user-dto';
import { UserEntity } from './user.entity';
import { UserService } from './user.service';

@Controller('users/me')
@ApiTags('users/me')
export class MeController {
  constructor(private userService: UserService) {}

  @Get()
  @Auth()
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({
    type: UserDto,
    description:
      'This method returns user information of the user who is logged on',
  })
  getCurrentUser(@AuthUser() user: UserEntity): Promise<unknown> | void {
    if (!user.customerNumber) {
      return;
    }

    return this.userService.getCustomerAccountList(user.customerNumber);
  }

  @Get('balance-inquiry')
  @Auth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'This API will retrieve Account list of available balances.',
  })
  getBalance(@AuthUser() user: UserEntity): Promise<unknown> | void {
    if (!user.mdpAccountNumber) {
      return;
    }

    return this.userService.getBalanceInquiry(user.mdpAccountNumber);
  }

  // @TODO: This resource update email and phone too
  @Put()
  @Auth()
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({
    summary: 'Update Profile',
  })
  @ApiResponse({
    status: HttpStatus.NO_CONTENT,
    description: 'Successfully updated',
  })
  async updateProfile(
    @AuthUser() user: UserEntity,
    @Body() userInfo: UpdateUserDto,
  ): Promise<void> {
    await this.userService.update(user.id, userInfo);
  }

  @Post('/mdp')
  @Auth([RoleType.USER])
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({
    summary: 'Create an MDP account',
  })
  @ApiResponse({
    status: HttpStatus.NO_CONTENT,
    description: 'An MDP account has been created successfully',
  })
  async createMDPAccount(@AuthUser() user: UserEntity): Promise<void> {
    await this.userService.createMdpAccount(user.id);
  }

  @Post('/contacts')
  @Auth([RoleType.USER])
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Check if a contact(s) has an Ingiz account',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description:
      'List of users with a phone number that matched the ones provided in the body',
    type: UserDto,
    isArray: true,
  })
  getUserFriends(@Body() data: ContactListDto): Promise<UserDto[]> {
    return this.userService.findByPhoneNumber(data.phone);
  }
}
