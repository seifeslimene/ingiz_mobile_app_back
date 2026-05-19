import type { EntitySubscriberInterface } from 'typeorm';
import { EventSubscriber } from 'typeorm';

// import { AccountStatus } from '@constants/account-status.enum';
import { UserEntity } from '@user/user.entity';

@EventSubscriber()
export class UserSubscriber implements EntitySubscriberInterface<UserEntity> {
  listenTo(): typeof UserEntity {
    return UserEntity;
  }
}
