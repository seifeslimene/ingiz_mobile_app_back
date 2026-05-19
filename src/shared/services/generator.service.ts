import { Injectable } from '@nestjs/common';
import { v1 as uuid } from 'uuid';

@Injectable()
export class GeneratorService {
  public uuid(): string {
    return uuid();
  }

  public fileName(ext: string): string {
    return this.uuid() + '.' + ext;
  }

  public verificationCode(): number {
    const min = 100_000;
    const max = 900_000;

    return Math.floor(Math.random() * (max - min + 1) + min);
  }
}
