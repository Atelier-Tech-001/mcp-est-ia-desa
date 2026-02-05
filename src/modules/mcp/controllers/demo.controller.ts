import { Controller, Post, Body } from '@nestjs/common';
import { McpService } from '../mcp.service';

@Controller('mcp')
export class DemoController {
  constructor(private readonly mcp: McpService) {}

  @Post('evaluate-demo')
  async evaluateDemo(@Body() body: any) {
    const res = await this.mcp.evaluateEvent(body);
    return { ok: true, res };
  }
}
