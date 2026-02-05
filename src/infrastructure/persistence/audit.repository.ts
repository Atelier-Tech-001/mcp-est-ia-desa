export interface AuditRepository {
  record(entry: any): Promise<void>;
}
