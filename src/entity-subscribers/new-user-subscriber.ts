import type {
  EntitySubscriberInterface,
  InsertEvent,
  UpdateEvent,
} from 'typeorm';
import { EventSubscriber } from 'typeorm';

import { UtilsProvider } from '@providers';
import { NewUserEntity } from '@user/new-user.entity';

@EventSubscriber()
export class NewUserSubscriber
  implements EntitySubscriberInterface<NewUserEntity>
{
  listenTo(): typeof NewUserEntity {
    return NewUserEntity;
  }

  beforeInsert(event: InsertEvent<NewUserEntity>): void {
    if (event.entity.password) {
      event.entity.password = UtilsProvider.generateHash(event.entity.password);
    }
  }

  beforeUpdate(event: UpdateEvent<NewUserEntity>): void {
    if (
      event.entity?.password &&
      event.entity.password !== event.databaseEntity.password
    ) {
      event.entity.password = UtilsProvider.generateHash(event.entity.password);
    }
  }
}
