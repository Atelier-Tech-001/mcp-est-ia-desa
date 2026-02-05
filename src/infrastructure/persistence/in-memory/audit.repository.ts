import { AuditRepository } from '../audit.repository';

export class InMemoryAuditRepository implements AuditRepository {
  private logs: any[] = [];

  async record(entry: any): Promise<void> {
    this.logs.push(entry);
  }

  // helper for tests
  getAll() {
    return this.logs;
  }
}
