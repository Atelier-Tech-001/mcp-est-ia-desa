import { Module } from '@nestjs/common';
import { RuleEngineService } from './rule-engine.service';
import { McpService } from './mcp.service';
import { DemoController } from './controllers/demo.controller';
import { InMemoryMcpRepository } from '../../infrastructure/persistence/inmemory-mcp.repository';

@Module({
  imports: [],
  controllers: [DemoController],
  providers: [RuleEngineService, McpService, InMemoryMcpRepository],
  exports: [McpService],
})
export class McpModule {}
import { Module } from '@nestjs/common';
import { McpController } from './mcp.controller';
import { RuleEngineService } from './rule-engine.service';
import { InMemoryMcpRulesRepository } from '../../infrastructure/persistence/in-memory/mcp.rules.repository';
import { InMemoryAuditRepository } from '../../infrastructure/persistence/in-memory/audit.repository';

@Module({
  controllers: [McpController],
  providers: [
    RuleEngineService,
    { provide: 'McpRulesRepository', useClass: InMemoryMcpRulesRepository },
    { provide: 'AuditRepository', useClass: InMemoryAuditRepository },
  ],
  exports: [RuleEngineService],
})
export class McpModule {}
