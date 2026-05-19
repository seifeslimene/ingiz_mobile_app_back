import { Controller, Get, HttpStatus } from '@nestjs/common';
import { ApiResponse } from '@nestjs/swagger';

import { UUIDParam } from '@decorators';

@Controller('agent')
export class AgentController {
  @Get()
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Get agents list',
  })
  getAll(): string {
    return 'all agents';
  }

  @Get(':uuid')
  getOne(@UUIDParam('uuid') agentId: string): string {
    return 'one agent' + agentId;
  }
}
