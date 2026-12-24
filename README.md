# MÜHÜR Studio

Türkiye odaklı premium dijital davetiye platformunun Next.js uygulaması.

## Gereksinimler

- Node.js 20.9 veya üzeri
- npm

## Yerel geliştirme

```bash
cp .env.example .env.local
npm install
npm run dev
```

Supabase kullanılmaya başlandığında `.env.local` içindeki iki değeri proje ayarlarından doldurun. Mevcut başlangıç sayfası bu değerler olmadan da çalışır.

## Kontroller

```bash
npm run typecheck
npm run lint
npm run build
```

## Hostinger dağıtımı

Proje `output: "standalone"` ile üretim için paketlenir. Hostinger panelinde Node.js uygulaması oluştururken:

- Node.js sürümünü 20 veya daha yeni seçin.
- Derleme komutu olarak `npm ci && npm run build` kullanın.
- Başlangıç dosyasını `.next/standalone/server.js` olarak ayarlayın.
- `NEXT_PUBLIC_SUPABASE_URL` ve `NEXT_PUBLIC_SUPABASE_ANON_KEY` değişkenlerini panelden ekleyin.

Next.js standalone çıktısında statik dosyaların çalışma paketine kopyalanması gerekebilir. Ayrıntılar için [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) dosyasına bakın.

## Mimari

Modül sınırları ve yol haritası [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) içinde tanımlıdır.
