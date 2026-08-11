import { ScrollView, StyleSheet, Text } from 'react-native';
import { Body, Card, Screen, Title } from '@/components/ui';
import { routines } from '@/data/routines';
import { palette } from '@/theme';
export default function Library() { return <ScrollView><Screen><Title>Kütüphane</Title><Body muted>Şöhrete değil, kanıt düzeyine göre.</Body>{routines.map(r => <Card key={r.slug}><Text style={s.label}>KANIT {r.evidence}</Text><Body><Text style={{ fontWeight: '800' }}>{r.title}</Text></Body><Body muted>{r.standard}</Body><Body>Bu neyi kanıtlamaz?</Body><Body muted>{r.doesNotProve}</Body></Card>)}</Screen></ScrollView>; }
const s = StyleSheet.create({ label: { color: palette.copper, fontWeight: '900', fontSize: 12, letterSpacing: 1 } });

