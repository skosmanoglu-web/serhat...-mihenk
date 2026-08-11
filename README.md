# MİHENK

Kanıta saygılı, kapasiteye uyarlanan kişisel gelişim işletim sistemi. Bu depo ilk çalışan mobil dikey dilimi içerir: onboarding, sabah check-in, kapasite önerisi, günlük tek sonuç, plan tamamlama/atlama, yerel kalıcılık, gelişim görünümü, veri yeterliliği ve kanıt etiketli rutin kitaplığı.

## Çalıştırma

Node.js 20+ ile:

```bash
npm install
npm run start
```

Expo Go ile QR kodunu okutun. Web için `npm run web` kullanılabilir.

## Doğrulama

```bash
npm run typecheck
npm test
```

## Mimari

- `app/`: Expo Router ekranları ve beş sekmeli navigasyon
- `src/core/`: deterministik analiz ve yerel güvenlik motoru
- `src/data/`: kanıt düzeyi taşıyan rutin seed verisi
- `src/store.tsx`: AsyncStorage tabanlı çevrimdışı ilk dikey dilim
- `src/components/`: erişilebilir ortak UI parçaları

## Güvenlik ve gizlilik

Bu ürün sağlık uygulaması veya terapist değildir. Tanı, ilaç dozu, aşırı düşük kalorili diyet ya da uykudan kısma önermez. Müvekkil adı, dosya içeriği ve hassas günlük metni eklemeyin. AI paylaşımı varsayılan olarak kapalı tasarlanmıştır.

## Bu PR'da tamamlananlar

- Türkçe, sakin ve yetişkin mobil tasarım
- İlk 14 günlük protokolü açıklayan onboarding
- Readiness formülü ve kırmızı/sarı/yeşil kapasite önerisi
- Kapasiteye göre küçülen/güçlenen günlük plan
- Utandırmayan tamamla/bilinçli atla akışı
- Eksik metriği sıfır saymayan deterministik analiz fonksiyonları
- Veri yeterliliği eşikleri ve safety trigger testleri
- Kanıt A/B/C ve “Bu neyi kanıtlamaz?” içeren rutin kütüphanesi

## Sonraki fazlar

Bu sürüm, geniş ürün şartnamesinin doğrulanabilir ilk dikey dilimidir; aşağıdakiler henüz uygulanmış gibi gösterilmez:

- Replit Auth, PostgreSQL/Drizzle ve çok kullanıcılı API
- Expo Notifications planlama/snooze/iptal
- Akşam değerlendirmesi ve haftalık rapor ekranları
- Yönetilen OpenAI entegrasyonu ve Zod doğrulamalı fallback
- JSON/CSV export ve hesap silme
- 26 kaynak kaydının tamamı, N-of-1 deneyleri ve 21 günlük demo veri
- Entegrasyon/E2E testleri ve gerçek cihaz bildirim QA

Bu entegrasyonlar eklenmeden uygulamaya hassas gerçek veri girilmemelidir.
