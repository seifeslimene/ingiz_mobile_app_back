import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';

import { MdpService } from '@shared/services/mdp/mdp.service';

@Injectable()
export class MDPAuthService {
  // private readonly logger = new Logger(MDPAuthService.name);

  constructor(private mdpService: MdpService) {}

  @Cron(CronExpression.EVERY_30_MINUTES)
  handleCron(): void {
    this.mdpService.authenticate();
  }
}
