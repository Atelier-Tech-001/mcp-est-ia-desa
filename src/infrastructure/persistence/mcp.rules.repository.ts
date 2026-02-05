export interface McpRulesRepository {
  findAll(): Promise<any[]>;
  findById(id: string): Promise<any | null>;
  create(rule: any): Promise<any>;
}
