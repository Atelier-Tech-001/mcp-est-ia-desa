export interface AgentRepository {
  findAll(): Promise<any[]>;
  findById(id: string): Promise<any | null>;
  create(entity: any): Promise<any>;
}
