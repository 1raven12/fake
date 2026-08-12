# Kendi Dükkanın

Sipariş verme isteğini 12 dakikalık bir direniş oyununa çeviren, mobil öncelikli bir web uygulaması.

Kullanıcı sipariş verme isteği duyduğunda gerçek bir teslimat uygulaması yerine bu uygulamayı açar, sahte bir sepet oluşturur ve 12 dakikalık bir "kriz" (boss fight) başlatır. Krizi sipariş vermeden tamamlarsa sepet tutarı "bugün sende kalan" paraya dönüşür ve kendi pixel-art dükkanını büyütür.

Bu bir kalori takip, diyet veya tıbbi uygulama değildir. Sunucusuz, hesapsız, ödemesiz — tamamen tarayıcıda `localStorage` ile çalışan bir davranışsal erteleme / oyunlaştırma aracıdır.

## Çalıştırma

```bash
npm install
npm run dev
```

Üretim derlemesi:

```bash
npm run build
npm run preview
```

Lint:

```bash
npm run lint
```

## Proje yapısı

```
src/
  App.tsx          # Ekranlar arası gezinme ve durum yönetimi
  main.tsx         # React giriş noktası
  styles.css        # Tüm uygulama stilleri
  types.ts         # Veri modeli (TypeScript tipleri)
  storage.ts       # localStorage okuma/yazma
  progression.ts   # Dükkan aşama eşikleri ve ilerleme hesapları
  timer.ts         # 12 dakikalık kriz zamanlayıcısı ve checkpoint mantığı
  cards.ts         # Koleksiyon kartı oluşturma, nadirlik/tutar etiketleri
  copy.ts          # Tüm Türkçe kullanıcı metinleri
  components/
    Home.tsx        # Ana sayfa
    NewBasket.tsx    # Yeni sahte sepet oluşturma
    CrisisTimer.tsx  # Aktif kriz / boss fight zamanlayıcısı
    Victory.tsx      # Zafer sonucu
    Abandoned.tsx    # Sipariş verildiğinde / krizden çıkışta gösterilen ekran
    ShopScene.tsx    # CSS tabanlı pixel-art dükkan sahnesi (9 aşama)
    Album.tsx        # Kart albümü
    Stats.tsx        # İstatistikler
    Settings.tsx     # Ayarlar / veri sıfırlama
```

Demo/test amacıyla kriz süresini kısaltmak için `src/timer.ts` içindeki `CRISIS_DURATION_SECONDS` sabitini değiştirin.

## v2 için bırakılan kancalar (bu MVP'de yok)

- Arkadaş ligi / sosyal karşılaştırma (`src/types.ts` içindeki `AppState` TODO'su)
- Kozmetik dükkan yükseltmeleri ve Stripe ile kozmetik satın alma
- Daha fazla canavar türü ve kart nadirlik seviyesi (`src/cards.ts` TODO'su)
- PWA yükleme istemi
