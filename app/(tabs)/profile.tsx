import { ScrollView } from 'react-native';
import { Body, Button, Card, Screen, Title } from '@/components/ui';
import { useStore } from '@/store';
export default function Profile() { const { reset } = useStore(); return <ScrollView><Screen><Title>Profil</Title><Card><Body>Saat dilimi</Body><Body muted>Europe/Istanbul</Body></Card><Card><Body>AI paylaşımı</Body><Body muted>Kapalı · Serbest günlük, kişi adı ve dosya ayrıntıları varsayılan olarak paylaşılmaz.</Body></Card><Card><Body>Güvenlik</Body><Body muted>MİHENK tanı, ilaç dozu, aşırı diyet veya uyku kısma önermez. Acil durumda Türkiye’de 112.</Body></Card><Button title="Başlangıç verisini sıfırla" secondary onPress={reset} /></Screen></ScrollView>; }

