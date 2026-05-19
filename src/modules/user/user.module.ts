import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { MeController } from './me.controller';
import { NewUserRepository } from './new-user.repository';
import { NewUserService } from './new-user.service';
import { UserController } from './user.controller';
import { UserRepository } from './user.repository';
import { UserService } from './user.service';

@Module({
  imports: [TypeOrmModule.forFeature([UserRepository, NewUserRepository])],
  controllers: [UserController, MeController],
  exports: [UserService, NewUserService],
  providers: [UserService, NewUserService],
})
export class UserModule {}
