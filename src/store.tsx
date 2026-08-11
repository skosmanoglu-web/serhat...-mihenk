import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, PropsWithChildren, useContext, useEffect, useMemo, useState } from 'react';
import { CapacityMode, recommendCapacity } from './core/analysis';

export type PlanItem = { id: string; title: string; minutes: number; core: boolean; status: 'planned' | 'completed' | 'skipped' };
type State = {
  hydrated: boolean; onboarded: boolean; mode: CapacityMode; readiness: number | null; topOutcome: string;
  items: PlanItem[]; setOnboarded(): void; checkIn(v: { energy: number; mood: number; sleepQuality: number }): void;
  setOutcome(v: string): void; updateItem(id: string, status: PlanItem['status']): void; reset(): void;
};

const initialItems: PlanItem[] = [
  { id: 'focus', title: 'Tek çıktı için odak bloğu', minutes: 60, core: true, status: 'planned' },
  { id: 'walk', title: 'Kısa yürüyüş', minutes: 10, core: false, status: 'planned' },
  { id: 'close', title: 'Açık döngüleri sisteme bırak', minutes: 8, core: true, status: 'planned' }
];
const Context = createContext<State | null>(null);
const key = 'mihenk-state-v1';

export function StoreProvider({ children }: PropsWithChildren) {
  const [hydrated, setHydrated] = useState(false);
  const [onboarded, setOnboardedState] = useState(false);
  const [mode, setMode] = useState<CapacityMode>('yellow');
  const [score, setScore] = useState<number | null>(null);
  const [topOutcome, setTopOutcome] = useState('');
  const [items, setItems] = useState(initialItems);
  useEffect(() => { AsyncStorage.getItem(key).then(raw => { if (raw) { const s = JSON.parse(raw); setOnboardedState(s.onboarded); setMode(s.mode); setScore(s.score); setTopOutcome(s.topOutcome); setItems(s.items); } }).finally(() => setHydrated(true)); }, []);
  useEffect(() => { if (hydrated) AsyncStorage.setItem(key, JSON.stringify({ onboarded, mode, score, topOutcome, items })); }, [hydrated, onboarded, mode, score, topOutcome, items]);
  const value = useMemo<State>(() => ({ hydrated, onboarded, mode, readiness: score, topOutcome, items,
    setOnboarded: () => setOnboardedState(true),
    checkIn: v => { const next = recommendCapacity(v); setMode(next); setScore(.4 * v.energy + .3 * v.mood + .3 * v.sleepQuality); setItems(current => current.map(item => ({ ...item, minutes: next === 'red' ? Math.min(item.minutes, item.core ? 10 : 5) : next === 'green' && item.id === 'focus' ? 90 : item.minutes }))); },
    setOutcome: setTopOutcome,
    updateItem: (id, status) => setItems(current => current.map(item => item.id === id ? { ...item, status } : item)),
    reset: () => { setOnboardedState(false); setMode('yellow'); setScore(null); setTopOutcome(''); setItems(initialItems); AsyncStorage.removeItem(key); }
  }), [hydrated, onboarded, mode, score, topOutcome, items]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export const useStore = () => { const value = useContext(Context); if (!value) throw new Error('StoreProvider eksik'); return value; };

