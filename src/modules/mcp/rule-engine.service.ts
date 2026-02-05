import { Injectable, Logger } from '@nestjs/common';
import * as fs from 'fs';

let JsonRulesEngine: any = null;
try {
  // optional dependency: if installed, will use real engine
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  JsonRulesEngine = require('json-rules-engine').Engine;
} catch (e) {
  JsonRulesEngine = null;
}

@Injectable()
export class RuleEngineService {
  private readonly logger = new Logger(RuleEngineService.name);

  async evaluate(rules: any[], event: any) {
    if (JsonRulesEngine) {
      const engine = new JsonRulesEngine();
      for (const r of rules) {
        if (!r.enabled) continue;
        // assume r.spec is a valid json-rules-engine rule
        engine.addRule(r.spec);
      }
      const results = await engine.run(event);
      return { engine: 'json-rules-engine', results };
    }

    // lightweight fallback evaluator for demo: supports simple 'equal' conditions
    const outputs = [];
    for (const r of rules) {
      if (!r.enabled) continue;
      const spec = r.spec || {};
      const all = (spec.conditions && spec.conditions.all) || [];
      let matched = true;
      for (const cond of all) {
        const fact = cond.fact;
        const operator = cond.operator;
        const value = cond.value;
        const ev = event[fact];
        if (operator === 'equal') {
          if (ev !== value) matched = false;
        }
      }
      outputs.push({ ruleId: r.id, matched, severity: r.severity || 'info' });
    }
    return { engine: 'fallback', results: outputs };
  }
}
import { Inject, Injectable, Logger } from '@nestjs/common';
import { Engine } from 'json-rules-engine';

@Injectable()
export class RuleEngineService {
  private logger = new Logger(RuleEngineService.name);
  private rulesStore: any[] = [];

  constructor(
    @Inject('McpRulesRepository') private readonly rulesRepo: any,
    @Inject('AuditRepository') private readonly auditRepo: any,
  ) {}

  async listRules() {
    return this.rulesRepo.findAll();
  }

  async createRule(rule: any) {
    // basic validation minimal
    if (!rule || !rule.conditions) throw new Error('invalid rule');
    const created = await this.rulesRepo.create(rule);
    return created;
  }

  async evaluateRuleById(ruleId: string, event: any) {
    const rule = await this.rulesRepo.findById(ruleId);
    if (!rule) throw new Error('rule not found');
    return this.evaluate(rule, event);
  }

  async evaluate(rule: any, event: any) {
    const engine = new Engine();
    engine.addRule(rule as any);

    // enforce 500ms timeout
    const runPromise = engine.run(event);
    const timeoutPromise = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 500));

    const start = Date.now();
    let result;
    try {
      result = await Promise.race([runPromise, timeoutPromise]);
    } catch (err) {
      await this.auditRepo.record({ ruleId: rule.id || null, event, error: String(err), durationMs: Date.now() - start, timestamp: new Date().toISOString() });
      throw err;
    }

    const anyResult: any = result;
    const fired = (anyResult.events || []).map((e: any) => e.type || e.params);
    await this.auditRepo.record({ ruleId: rule.id || null, event, result: fired, durationMs: Date.now() - start, timestamp: new Date().toISOString() });
    return { fired, durationMs: Date.now() - start };
  }
}
