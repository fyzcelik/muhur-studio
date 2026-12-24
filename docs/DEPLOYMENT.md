# Hostinger dağıtımı

## Node.js uygulaması

Bu proje SSR ve ilerideki kimlik doğrulama ihtiyaçlarını korumak için statik export yerine Next.js standalone sunucusu üretir.

```bash
npm ci
npm run build
```

`postbuild` adımı statik dosyaları otomatik olarak standalone çalışma paketine kopyalar. Hostinger'da çalışma dizini standalone paketinin kökü, başlangıç dosyası `server.js` olacak biçimde de paket yüklenebilir. Panel doğrudan depo kökünden çalışıyorsa başlangıç dosyası `.next/standalone/server.js` olmalıdır.

## Ortam değişkenleri

- `NODE_ENV=production`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- İsteğe bağlı: `HOSTNAME=0.0.0.0`
- İsteğe bağlı: `PORT` (Hostinger tarafından sağlanan değeri kullanın)

Gizli Supabase service-role anahtarı ileride eklenirse yalnızca sunucu ortam değişkeni olarak tanımlanmalı ve hiçbir zaman repoya yazılmamalıdır.
