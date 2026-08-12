# Kendi Dükkanın

Sipariş verme isteğini dakikalarca süren bir direniş oyununa çeviren, mobil öncelikli bir web uygulaması.

Kullanıcı sipariş verme isteği duyduğunda gerçek bir teslimat uygulaması yerine bu uygulamayı açar. Kurgusal "Sahte Yemek Pazarı"ndan (ya da elle) bir sepet oluşturur ve sepetin büyüklüğüne göre 12 ila 45 dakika süren bir "kriz" (boss fight) başlatır. Krizi sipariş vermeden tamamlarsa sepet tutarı "bugün sende kalan" paraya dönüşür ve kendi pixel-art dükkanını büyütür.

Bu bir kalori takip, diyet veya tıbbi uygulama değildir; gerçek bir yemek siparişi vermez. Sunucusuz, hesapsız, ödemesiz — tamamen tarayıcıda `localStorage` ile çalışan bir davranışsal erteleme / oyunlaştırma aracıdır.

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

## Sahte Yemek Pazarı

"Pazar" modu, yüzlerce fictional ülke/şehir/mutfak düğümünden (`src/data/foodAtlas.ts`) deterministik olarak üretilen kurgusal bir restoran kataloğu sunar (`src/data/restaurantGenerator.ts`) — gerçek restoran, marka veya sipariş entegrasyonu yoktur. Aynı tohum her zaman aynı restoran/menü setini üretir, bu yüzden hiçbir şey `localStorage`'da saklanmaz; sadece kullanıcının sepeti ve tamamladığı krizler saklanır.

- **Kapsam:** 11 kıta/kıtasal grup, 32 makro-bölge, 144 ülke/bölge, ~370 şehir/mutfak-stili düğümü → 750+ kurgusal restoran, 10.000+ menü ürünü.
- **Gezinme:** şemsiye kategoriler (Türkiye, Avrupa, Asya, Afrika, Antarktika, Tatlı & Bakery, Gece Krizleri, vb.) ve alt kategoriler, arama, "Bugün dünyanın neresinden kriz geliyor?" dünya turu, "Bana rastgele bir mutfak göster" sürpriz seçim.
- **Sepet:** bir restoranın menüsünden ürün seçip miktar belirleme; sepet tek bir krize dönüşür.

## Dinamik kriz süresi

Kriz süresi artık sabit değildir. Sepetin toplam tutarına, ürün/miktar sayısına, restoran ve ürün karmaşıklığına ve gece saatine (22:00–03:00) göre `src/crisisDuration.ts` içinde hesaplanır ve 5 banda ayrılır: `quick` (12 dk), `standard` (15 dk), `hearty` (20 dk), `complex` (30 dk), `feast` (45 dk). Kullanıcı, sepet ekranında önerilen süreyi görüp isterse başka bir süreye geçebilir. Olay kartları (tetikleyici kontrolü, mikro görev, para aynası, savunma eşyası, dükkan önizlemesi, son uyarı, son dakika) artık sabit dakikalara değil, sürenin yüzdesine göre tetiklenir (`src/timer.ts`), böylece aynı akış her süre bandında çalışır.

## Proje yapısı

```
src/
  App.tsx            # Ekranlar arası gezinme ve durum yönetimi
  main.tsx           # React giriş noktası
  styles.css         # Tüm uygulama stilleri
  types.ts           # Veri modeli (TypeScript tipleri)
  storage.ts         # localStorage okuma/yazma
  basket.ts          # Miktar-duyarlı sepet toplamı yardımcıları
  progression.ts     # Dükkan aşama eşikleri ve ilerleme hesapları
  timer.ts           # Yüzde tabanlı kriz zamanlayıcısı ve checkpoint mantığı
  crisisDuration.ts  # Dinamik kriz süresi hesaplama (12/15/20/30/45 dk bantları)
  cards.ts           # Koleksiyon kartı oluşturma, nadirlik/tutar etiketleri
  copy.ts            # Tüm Türkçe kullanıcı metinleri
  data/
    seededRandom.ts        # Deterministik pseudo-random yardımcılar
    foodAtlas.ts            # Hiyerarşik kurgusal mutfak taksonomisi
    menuTemplates.ts        # Paylaşılan içecek/tatlı/yan ürün/sos şablonları
    restaurantGenerator.ts  # Taksonomiden restoran + menü üretimi, arama
    umbrellaCategories.ts   # Şemsiye kategori/alt kategori filtreleri, dünya turu
  components/
    Home.tsx          # Ana sayfa
    NewBasket.tsx      # Yeni sahte sepet oluşturma (Pazar / Detaylı / Hızlı mod)
    Marketplace.tsx    # Sahte Yemek Pazarı gezinme ve restoran menüsü
    CrisisTimer.tsx    # Aktif kriz / boss fight zamanlayıcısı
    Victory.tsx        # Zafer sonucu
    Abandoned.tsx      # Sipariş verildiğinde / krizden çıkışta gösterilen ekran
    ShopScene.tsx      # CSS tabanlı pixel-art dükkan sahnesi (9 aşama)
    Album.tsx          # Kart albümü
    Stats.tsx          # İstatistikler
    Settings.tsx       # Ayarlar / veri sıfırlama
```

Demo/test amacıyla kriz sürelerini kısaltmak için `src/crisisDuration.ts` içindeki `CRISIS_DURATION_CONFIG` sabitini değiştirin.

## v2 için bırakılan kancalar (bu MVP'de yok)

- Arkadaş ligi / sosyal karşılaştırma (`src/types.ts` içindeki `AppState` TODO'su)
- Kozmetik dükkan yükseltmeleri ve Stripe ile kozmetik satın alma
- Daha fazla canavar türü ve kart nadirlik seviyesi (`src/cards.ts` TODO'su)
- Daha fazla mutfak düğümü ve pazar özelleştirmesi (`src/data/foodAtlas.ts` yapısı genişletmeye açık)
- PWA yükleme istemi
