import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { RuleEngineService } from './rule-engine.service';
import { AdminGuard } from '../../common/guards/admin.guard';

@Controller('mcp')
export class McpController {
  constructor(private readonly engine: RuleEngineService) {}

  @Get('rules')
  async listRules() {
    return this.engine.listRules();
  }

  @Post('rules')
  @UseGuards(AdminGuard)
  async createRule(@Body() rule: any) {
    return this.engine.createRule(rule);
  }
}
