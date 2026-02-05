import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class InMemoryMcpRepository {
  private rules: any[] = [];
  private audits: any[] = [];
  private seedPath = path.join(process.cwd(), 'scripts', 'seed-rules.json');
  private auditLogPath = path.join(process.cwd(), 'scripts', 'demo-audit.log');

  constructor() {
    this.loadSeed();
  }

  private loadSeed() {
    try {
      if (fs.existsSync(this.seedPath)) {
        const raw = fs.readFileSync(this.seedPath, 'utf8');
        this.rules = JSON.parse(raw || '[]');
      }
    } catch (e) {
      // ignore
    }
  }

  async getAllRules() {
    return this.rules;
  }

  async addRule(rule: any) {
    this.rules.push(rule);
    return rule;
  }

  async appendAudit(entry: any) {
    const e = Object.assign({}, entry, { recordedAt: new Date().toISOString() });
    this.audits.push(e);
    try {
      fs.appendFileSync(this.auditLogPath, JSON.stringify(e) + '\n');
    } catch (err) {
      // ignore write errors in demo
    }
    return e;
  }
}
