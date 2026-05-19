import { Controller, Get, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiResponse, ApiTags } from '@nestjs/swagger';

import { RoleType } from '@constants/role-type';
import { Auth, UUIDParam } from '@decorators';

import { UserDto } from './dto/user-dto';
import { UserService } from './user.service';

@Controller('users/:id')
@ApiTags('users')
export class UserController {
  constructor(private userService: UserService) {}

  @Get('friends')
  @Auth([RoleType.USER])
  @HttpCode(HttpStatus.OK)
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Lists all friends of a specific user',
    type: UserDto,
  })
  getUserFriends(@UUIDParam('id') userId: string): Promise<UserDto> {
    return this.userService.getUser(userId);
  }
}
