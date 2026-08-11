export type CapacityMode = 'red' | 'yellow' | 'green';

export type ReadinessInput = { energy: number; mood: number; sleepQuality: number };

export function readiness({ energy, mood, sleepQuality }: ReadinessInput) {
  return round(0.4 * energy + 0.3 * mood + 0.3 * sleepQuality);
}

export function recommendCapacity(input: ReadinessInput): CapacityMode {
  const score = readiness(input);
  if (score <= 2.3) return 'red';
  if (score >= 4.1) return 'green';
  return 'yellow';
}

export type PlanMetric = { weight: 1 | 2; status: 'planned' | 'completed' | 'skipped'; skipReason?: string };

export function executionRate(items: PlanMetric[]) {
  const denominator = items.reduce((sum, item) => sum + item.weight, 0);
  if (!denominator) return null;
  const completed = items.reduce((sum, item) => sum + (item.status === 'completed' ? item.weight : 0), 0);
  return round(completed / denominator);
}

export function goalRate(actual: number | null, planned: number | null) {
  if (actual == null || planned == null || planned <= 0) return null;
  return round(Math.min(actual / planned, 1));
}

export function dayBalance(parts: Partial<Record<'execution' | 'focus' | 'movement' | 'learning' | 'connection', number | null>>) {
  const weights = { execution: .35, focus: .20, movement: .15, learning: .15, connection: .15 };
  const available = Object.entries(weights).filter(([key]) => parts[key as keyof typeof weights] != null);
  const weightTotal = available.reduce((sum, [, weight]) => sum + weight, 0);
  if (!weightTotal) return null;
  return Math.round(100 * available.reduce((sum, [key, weight]) => sum + (parts[key as keyof typeof weights] ?? 0) * weight / weightTotal, 0));
}

export function evidenceLabel(days: number) {
  if (days < 7) return 'insufficient';
  if (days < 14) return 'early';
  if (days < 28) return 'moderate';
  return 'stronger';
}

const round = (value: number) => Math.round(value * 100) / 100;

