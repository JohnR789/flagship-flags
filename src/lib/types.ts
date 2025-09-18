export type Variation = unknown;

export type ConditionOp = "eq" | "neq" | "gt" | "lt" | "in" | "contains" | "startsWith";

export interface Condition {
  attr: string;
  op: ConditionOp;
  value: unknown;
}

export interface Rule {
  name?: string;
  conditions: Condition[];
  percentage?: number; // 0..100
  serve: number; // index into variations
}

export interface FlagConfig {
  key: string;
  type: "BOOLEAN" | "NUMBER" | "STRING" | "JSON";
  enabled: boolean;
  variations: Variation[];
  defaultVar: number;
  rules: Rule[];
}

export interface EnvSnapshot {
  version: string; // iso timestamp or uid
  projectId: string;
  flags: Record<string, FlagConfig>;
}
