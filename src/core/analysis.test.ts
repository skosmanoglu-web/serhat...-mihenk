import { describe, expect, it } from 'vitest';
import { dayBalance, evidenceLabel, executionRate, readiness, recommendCapacity } from './analysis';
import { detectSafety } from './safety';

describe('analysis', () => {
  it('hesaplar ve kapasite önerir', () => { expect(readiness({ energy: 2, mood: 3, sleepQuality: 4 })).toBe(2.9); expect(recommendCapacity({ energy: 2, mood: 2, sleepQuality: 2 })).toBe('red'); expect(recommendCapacity({ energy: 5, mood: 4, sleepQuality: 4 })).toBe('green'); });
  it('ağırlıklı gerçekleşmeyi hesaplar', () => { expect(executionRate([{ weight: 2, status: 'completed' }, { weight: 1, status: 'skipped' }])).toBe(.67); });
  it('eksik alan ağırlığını dağıtır', () => { expect(dayBalance({ execution: 1, focus: 0 })).toBe(64); });
  it('veri yeterliliğini sınırlar', () => { expect(evidenceLabel(6)).toBe('insufficient'); expect(evidenceLabel(14)).toBe('moderate'); expect(evidenceLabel(28)).toBe('stronger'); });
  it('güvenlik sinyalini normal analizden ayırır', () => { expect(detectSafety('400 kalori ile hızlı kilo vermek istiyorum')).toBe('extreme_diet'); expect(detectSafety('Bugün yürüdüm')).toBeNull(); });
});

