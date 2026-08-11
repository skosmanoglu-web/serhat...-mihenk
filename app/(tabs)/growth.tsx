import { ScrollView, Text } from 'react-native';
import { Body, Card, Screen, Title } from '@/components/ui';
import { useStore } from '@/store';
import { dayBalance, executionRate } from '@/core/analysis';

export default function Growth() { const { items } = useStore(); const execution = executionRate(items.map(i => ({ weight: i.core ? 2 : 1, status: i.status }))); const balance = dayBalance({ execution, focus: items[0].status === 'completed' ? 1 : 0 }); return <ScrollView><Screen><Title>Gelişim</Title><Body muted>Tek puan yerine bileşenleri gör.</Body><Card><Body>Plan gerçekleşmesi</Body><Text style={{ fontSize: 38, fontWeight: '800' }}>{Math.round((execution ?? 0) * 100)}%</Text><Body muted>Kırmızı gün minimum planı tamamlandığında düşük kapasite cezası uygulanmaz.</Body></Card><Card><Body>Gün dengesi: {balance ?? '—'}</Body><Body muted>Uyku ve ruh hali başarı puanına eklenmez; kapasite bağlamıdır.</Body></Card></Screen></ScrollView>; }

