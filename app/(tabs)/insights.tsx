import { ScrollView } from 'react-native';
import { Body, Card, Screen, Title } from '@/components/ui';
import { evidenceLabel } from '@/core/analysis';
export default function Insights() { return <ScrollView><Screen><Title>İçgörüler</Title><Card><Body>Veri yeterliliği: {evidenceLabel(1)}</Body><Body muted>Henüz örüntü demek için veri yok. 0–6 günde yalnız tanımlayıcı sayımlar gösterilir.</Body></Card><Card><Body>İlk ihtiyatlı analiz</Body><Body muted>Planlanan ile gerçekleşen arasındaki farkı topluyoruz. İlişki, nedensellik değildir.</Body></Card></Screen></ScrollView>; }

