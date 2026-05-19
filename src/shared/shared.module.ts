import { HttpModule } from '@nestjs/axios';
import { Global, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ApiConfigService } from './services/api-config.service';
import { CardPoolRepository } from './services/card-pool.repository';
import { CardService } from './services/card-pool.service';
import { GeneratorService } from './services/generator.service';
import { MdpService } from './services/mdp/mdp.service';

const providers = [ApiConfigService, GeneratorService, MdpService, CardService];

@Global()
@Module({
  providers,
  imports: [HttpModule, TypeOrmModule.forFeature([CardPoolRepository])],
  exports: [...providers, HttpModule],
})
export class SharedModule {}
