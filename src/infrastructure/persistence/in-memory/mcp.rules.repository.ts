import { McpRulesRepository } from '../mcp.rules.repository';

export class InMemoryMcpRulesRepository implements McpRulesRepository {
  private store: any[] = [];

  async findAll(): Promise<any[]> {
    return this.store;
  }

  async findById(id: string): Promise<any | null> {
    return this.store.find((r) => r.id === id) || null;
  }

  async create(rule: any): Promise<any> {
    const id = rule.id || `rule-${Date.now()}`;
    const entity = { ...rule, id };
    this.store.push(entity);
    return entity;
  }
}
