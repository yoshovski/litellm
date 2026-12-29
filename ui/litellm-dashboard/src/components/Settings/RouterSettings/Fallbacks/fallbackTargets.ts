export type FallbackTarget = string | { model: string; [key: string]: unknown };
export type FallbackEntry = Record<string, FallbackTarget[]>;
export type Fallbacks = FallbackEntry[];

export function targetName(target: FallbackTarget): string {
  const name = typeof target === "string" ? target : target?.model;
  return typeof name === "string" && name.trim() ? name : "";
}

// The selector identifies targets by name. Ambiguous chains must never be flattened on save.
export function canEditChain(targets: FallbackTarget[]): boolean {
  if (!Array.isArray(targets)) return false;
  const names = targets.map(targetName);
  return names.every(Boolean) && new Set(names).size === names.length;
}

export function targetSummary(target: FallbackTarget): string {
  if (!target || typeof target !== "object") return "";
  return ["reasoning_effort", "timeout", "num_retries"]
    .filter((key) => ["string", "number"].includes(typeof target[key]))
    .map((key) => `${key}=${target[key]}`)
    .join(" · ");
}

export function restoreTargets(names: string[], targets: FallbackTarget[]): FallbackTarget[] {
  const originals = new Map(targets.map((target) => [targetName(target), target]));
  return names.map((name) => originals.get(name) ?? name);
}
