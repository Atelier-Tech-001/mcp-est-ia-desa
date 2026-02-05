import { Injectable } from '@nestjs/common';
import { RuleEngineService } from './rule-engine.service';
import { InMemoryMcpRepository } from '../../infrastructure/persistence/inmemory-mcp.repository';

@Injectable()
export class McpService {
  constructor(
    private readonly engine: RuleEngineService,
    private readonly repo: InMemoryMcpRepository,
  ) {}

  async evaluateEvent(event: any) {
    const rules = await this.repo.getAllRules();
    const result = await this.engine.evaluate(rules, event);
    // Persist an audit entry for demo
    const audit = {
      event,
      result,
      correlationId: event.correlationId || null,
    };
    await this.repo.appendAudit(audit);
    return result;
  }
}
