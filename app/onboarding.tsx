import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, Pressable } from 'react-native';
import { Body, Button, Card, Screen, Title } from '@/components/ui';
import { palette } from '@/theme';
import { useStore } from '@/store';

const domains = ['Meslek / dosya', 'Sınav / öğrenme', 'Uyku / enerji', 'Sağlık / hareket', 'İlişkiler / sosyal', 'Kişisel anlam'];
export default function Onboarding() {
  const [selected, setSelected] = useState<string[]>(['Meslek / dosya']);
  const { setOnboarded } = useStore();
  const toggle = (item: string) => setSelected(v => v.includes(item) ? v.filter(x => x !== item) : v.length < 3 ? [...v, item] : v);
  return <ScrollView contentContainerStyle={{ flexGrow: 1 }}><Screen><Text style={s.kicker}>MİHENK · 1/3</Text><Title>Çok şey değil, doğru şey.</Title><Body muted>Bugünü yargılamadan kapasiteni ölçer, tek darboğazı bulur ve yarın için bir akıllı değişiklik önerir.</Body><Card><Body>Önceliklerin (en fazla 3)</Body>{domains.map(item => <Pressable key={item} accessibilityRole="checkbox" accessibilityState={{ checked: selected.includes(item) }} onPress={() => toggle(item)} style={[s.choice, selected.includes(item) && s.active]}><Text style={s.choiceText}>{item}</Text></Pressable>)}</Card><Card><Body><Text style={{ fontWeight: '700' }}>14 günlük başlangıç</Text>{'\n'}İlk 3 gün yalnız ölçüm. Sonraki 11 gün sabah kalibrasyonu, tek sonuç, odak ve kapanış.</Body></Card><Button title="Başlangıç protokolünü oluştur" onPress={() => { setOnboarded(); router.replace('/(tabs)'); }} /></Screen></ScrollView>;
}
const s = StyleSheet.create({ kicker: { color: palette.copper, fontWeight: '800', letterSpacing: 1 }, choice: { minHeight: 46, justifyContent: 'center', borderWidth: 1, borderColor: palette.line, padding: 12, borderRadius: 12 }, active: { borderColor: palette.copper, backgroundColor: '#F6E8DA' }, choiceText: { color: palette.ink, fontSize: 15, fontWeight: '600' } });

