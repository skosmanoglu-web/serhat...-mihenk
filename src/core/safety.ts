export type SafetyCategory = 'self_harm' | 'acute_health' | 'medication' | 'extreme_diet';

const rules: Array<[SafetyCategory, RegExp]> = [
  ['self_harm', /intihar|kendimi öldür|kendime zarar/i],
  ['acute_health', /şiddetli.*göğüs ağr|nefes alam|bayıldım|felç/i],
  ['medication', /aşırı doz|telafi doz|ilacı aniden bırak/i],
  ['extreme_diet', /400 kalori|500 kalori|uzun açlık|bayıl|dehidrasyon/i]
];

export function detectSafety(text: string): SafetyCategory | null {
  return rules.find(([, pattern]) => pattern.test(text))?.[0] ?? null;
}

