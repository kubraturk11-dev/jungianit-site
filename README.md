# Jungian.it — site

Astro ile kurulmuş, 6 dilli (TR · EN · DE · FR · PT · ES), animasyonlu statik site. Netlify'da yayınlanır.

## Çalıştırma
    npm install
    npm run dev        # http://localhost:4321
    npm run build      # dist/ klasörüne üretir

## Metinleri değiştirme
- Tüm sayfa metinleri (6 dil): `src/i18n/ui.ts`
- Form metinleri: `src/i18n/forms.ts`

## Blog yazısı ekleme ve zamanlama
1. `npm run new-post -- yazi-adi 2027-01-15`
   → `src/content/blog/yazi-adi/` içinde her dil için bir `.md` dosyası açar.
2. Başlık, açıklama ve metni yaz, `draft: false` yap.
3. `date` geçmişte/bugünse yazı hemen yayınlanır; **gelecekteyse zamanlanmış olur**.
   Zamanlanmış yazının sadece başlığı ve geri sayımı "Sıradaki yazı" kutusunda görünür.
4. Bir dilde dosya yoksa o yazı o dilde görünmez.

## Netlify kurulumu (bir kez)
1. Bu klasörü bir GitHub reposuna koy, Netlify'da "Import from Git" ile bağla
   (build ayarları `netlify.toml`'dan otomatik gelir).
2. Netlify → Site configuration → Build & deploy → **Build hooks** → yeni hook oluştur.
3. Hook URL'sini Site configuration → **Environment variables** içine `BUILD_HOOK_URL` olarak ekle.
4. `netlify/functions/scheduled-publish.mjs` her gün 06:00 UTC'de (Türkiye 09:00) siteyi yeniden
   derler; tarihi gelen yazılar o anda yayına girer. Saati değiştirmek için dosyadaki `schedule`'ı düzenle.
5. **Formlar:** Netlify → Site configuration → Forms → *Enable form detection*. Sonra
   Forms → Form notifications → *Email notification* ile gelen başvuruları e-postana yönlendir.
   Seans talepleri `session`, program kayıtları `enroll` formunda toplanır.
6. Domain: Netlify → Domain management → `jungian.it` ekle ve DNS'i Netlify'a yönlendir.

`/` adresine gelen ziyaretçi tarayıcı diline göre `/tr/`, `/de/` vb. sayfaya yönlendirilir.
