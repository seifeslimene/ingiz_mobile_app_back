import { Type } from 'class-transformer';

import { PersonDto } from './person.dto';

export class RegisterDto {
  @Type(() => PersonDto)
  person: PersonDto;
}
