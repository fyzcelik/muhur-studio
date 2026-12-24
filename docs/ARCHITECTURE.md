# Proje mimarisi

## İlkeler

- App Router ve varsayılan olarak Server Components
- Yalnızca etkileşim gereken yerlerde Client Components
- Supabase erişiminin `src/lib/supabase` altında merkezileştirilmesi
- Sunum, alan mantığı ve veri erişiminin birbirinden ayrılması
- Türkçe arayüz ve erişilebilir, mobil öncelikli sayfa yapısı

## Hedef klasör yapısı

```text
src/
  app/                    # Rotalar, layout'lar ve route handler'lar
    (marketing)/          # Ana sayfa, koleksiyonlar, özel tasarım
    (studio)/             # Davetiye kişiselleştirme deneyimi
    (dashboard)/          # Kullanıcı paneli, LCV ve misafir yönetimi
    admin/                 # Yetkili yönetim paneli
    api/                   # Webhook ve sunucu uçları
  components/
    ui/                    # Temel ve tekrar kullanılabilir bileşenler
    layout/                # Header, footer ve sayfa iskeletleri
  features/
    invitations/           # Davetiye alan mantığı
    collections/           # Koleksiyon filtreleme ve sunumu
    rsvp/                  # LCV akışları
    guests/                # Misafir yönetimi
    sharing/               # Paylaşım bağlantıları ve önizlemeler
  lib/
    supabase/              # Tarayıcı/sunucu istemcileri
  types/                   # Veritabanı ve ortak tipler
```

Klasörler, gerçek bir özellik geliştirilmeden boş olarak eklenmez. Bu sayede depo gereksiz yer tutucu dosyalarla dolmaz.

## Önerilen veri alanları

Veritabanı şeması ürün kararları netleştiğinde migration'larla kurulmalıdır. Beklenen ana tablolar: `profiles`, `collections`, `templates`, `invitations`, `invitation_pages`, `guests`, `rsvp_responses` ve `share_links`.

Kullanıcıya ait bütün tablolarda Supabase Row Level Security zorunlu tutulmalıdır. Yönetici işlemleri service-role anahtarını yalnızca sunucu tarafında kullanmalıdır; bu anahtar hiçbir zaman `NEXT_PUBLIC_` değişkeninde bulunmamalıdır.

## Uygulama aşamaları

1. Marka sistemi, ortak layout ve pazarlama sayfaları
2. Koleksiyon ve davetiye veri modeli
3. Kişiselleştirme stüdyosu ve önizleme
4. Kimlik doğrulama, LCV ve misafir yönetimi
5. Paylaşım, bildirimler ve yönetim paneli
