export type Routine = {
  slug: string; title: string; evidence: 'A' | 'B' | 'C'; minimum: string; standard: string;
  strong: string; anchor: string; doesNotProve: string;
};

export const routines: Routine[] = [
  { slug: 'morning', title: 'Sabah kalibrasyonu', evidence: 'B', minimum: '60 sn durum kaydı', standard: '5–12 dk dış ortam, kayıt ve tek sonuç', strong: '15–25 dk hareket, düşünme ve plan', anchor: 'Temel bakımdan sonra', doesNotProve: 'Erken saatin özel üstünlüğünü kanıtlamaz.' },
  { slug: 'outcome', title: 'Günün tek sonucu', evidence: 'B', minimum: 'İlk 10 dakikalık eylem', standard: 'Bir odak bloğunda görünür çıktı', strong: 'Çıktı ve kalite kontrol', anchor: 'Gün planlanırken', doesNotProve: 'Her gün aynı kapasitede olunacağını kanıtlamaz.' },
  { slug: 'deep-work', title: 'Derin çalışma', evidence: 'B', minimum: '10 dk, tek belge', standard: '60–90 dk tek çıktı', strong: 'İki ayrı odak bloğu', anchor: 'Yüksek enerji penceresi', doesNotProve: 'Belirli bir verim artışı vaat etmez.' },
  { slug: 'movement', title: 'Hareket', evidence: 'A', minimum: '5–10 dk yürüyüş', standard: '20–40 dk orta şiddet', strong: 'Planlı antrenman', anchor: 'Öğün veya iş bloğu sonrası', doesNotProve: 'Tek seansın sağlık sonucu yaratacağını kanıtlamaz.' },
  { slug: 'learning', title: 'Öğrenme', evidence: 'C', minimum: '5 dk ve tek not', standard: '20–30 dk üç sorulu okuma', strong: '45–60 dk kesintisiz çalışma', anchor: 'İkinci odak penceresi', doesNotProve: 'Çok okumanın tek başına başarı getirdiğini kanıtlamaz.' },
  { slug: 'connection', title: 'Gerçek sosyal temas', evidence: 'B', minimum: 'Bir belirli ve samimi mesaj', standard: '10–20 dk bölünmemiş konuşma', strong: 'Planlı buluşma', anchor: 'Akşam geçişi', doesNotProve: 'Her temasın ruh halini düzelteceğini kanıtlamaz.' },
  { slug: 'shutdown', title: 'İş kapanışı', evidence: 'B', minimum: 'Bitmeyenleri ve ilk eylemi yaz', standard: 'Gelen kutusu, takvim ve yarın', strong: 'Haftalık planla hizala', anchor: 'İşi kapatırken', doesNotProve: 'Tüm stresi ortadan kaldıracağını kanıtlamaz.' },
  { slug: 'sleep', title: 'Uyku penceresi', evidence: 'A', minimum: 'Uyanış saatini kaydet', standard: 'Yeterli ve tutarlı pencere', strong: 'Ortam ve düzenlilik incelemesi', anchor: 'Uyku öncesi', doesNotProve: '05.00’te kalkmanın üstünlüğünü kanıtlamaz.' }
];

