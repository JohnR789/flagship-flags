import type { Condition, EnvSnapshot } from "@/lib/types";
import { bucket } from "@/lib/hash";

function checkCondition(ctx: Record<string, unknown>, c: Condition): boolean {
  const v = ctx[c.attr];
  switch (c.op) {
    case "eq": return v === c.value;
    case "neq": return v !== c.value;
    case "gt": return typeof v === "number" && typeof c.value === "number" && v > c.value;
    case "lt": return typeof v === "number" && typeof c.value === "number" && v < c.value;
    case "in": return Array.isArray(c.value) && c.value.includes(v);
    case "contains": return typeof v === "string" && typeof c.value === "string" && v.includes(c.value);
    case "startsWith": return typeof v === "string" && typeof c.value === "string" && v.startsWith(c.value);
    default: return false;
  }
}

export function evaluateFlag(
  snapshot: EnvSnapshot,
  flagKey: string,
  userId: string,
  context: Record<string, unknown>
) {
  const f = snapshot.flags[flagKey];
  if (!f || !f.enabled) return null;

  for (const r of f.rules) {
    const ok = r.conditions.every((c) => checkCondition(context, c));
    if (!ok) continue;

    if (typeof r.percentage === "number") {
      const b = bucket(userId, flagKey);
      if (b >= r.percentage) continue;
    }

    const idx = r.serve;
    return { key: f.key, value: f.variations[idx] };
  }

  return { key: f.key, value: f.variations[f.defaultVar] };
}
