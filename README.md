# Jungian.it — site

Astro ile kurulmuş, 6 dilli (TR · EN · DE · FR · PT · ES), animasyonlu statik site. GitHub Pages'te yayınlanır.

## Çalıştırma
    npm install
    npm run dev        # http://localhost:4321
    npm run build      # dist/ klasörüne üretir

## Metinleri değiştirme
- Tüm sayfa metinleri (6 dil): `src/i18n/ui.ts`
- Form metinleri: `src/i18n/forms.ts`
- Instagram hesabı ve form e-postası: `src/lib/url.ts`

## SEO
`/sitemap.xml` (tüm diller, hreflang), `/robots.txt`, her dil için `/<dil>/rss.xml`, canonical ve Open Graph etiketleri,
ana sayfada Organization/WebSite, yazılarda BlogPosting yapısal verisi (JSON-LD) otomatik üretilir.
Google Search Console'a `https://jungian.it.com/sitemap.xml` adresini bir kez eklemen yeterli.

## Blog yazısı ekleme ve zamanlama
1. `npm run new-post -- yazi-adi 2027-01-15 am` (sabah 09:00) veya `... pm` (akşam 21:00)
   → `src/content/blog/yazi-adi/` içinde her dil için bir `.md` dosyası açar.
2. Başlık, açıklama ve metni yaz, `draft: false` yap.
3. `date` geçmişte/bugünse yazı hemen yayınlanır; **gelecekteyse zamanlanmış olur**.
   Zamanlanmış yazının sadece başlığı ve geri sayımı "Sıradaki yazı" kutusunda görünür.
4. Bir dilde dosya yoksa o yazı o dilde görünmez.

## Yayın: GitHub Pages
- Her `main` push'unda ve **her gün iki kez: 06:00 ve 18:00 UTC'de (Türkiye 09:00 ve 21:00)** `.github/workflows/deploy.yml` siteyi derleyip yayınlar.
  Tarihi gelen yazılar o anda yayına girer. Saati değiştirmek için dosyadaki `cron` satırını düzenle.
- Elle tetiklemek için: GitHub → Actions → *Deploy site* → *Run workflow*.
- Not: GitHub, açık depolarda 60 gün hiç commit olmazsa zamanlanmış işi durdurur. Düzenli yazı ekledikçe sorun olmaz;
  durursa Actions sekmesinden tekrar *Enable* demek yeterli.

## Formlar
- Seans ve program formları FormSubmit üzerinden `src/lib/url.ts` içindeki adrese e-posta olarak gelir (`src/lib/url.ts`).
- İlk başvuruda FormSubmit bu adrese bir **onay maili** gönderir; içindeki linke tıklamadan başvurular gelmez.
- Ücretsizdir, hesap gerekmez.

## jungian.it alan adını bağlama
1. GitHub → depo → Settings → Pages → *Custom domain*: `jungian.it` yaz, kaydet.
2. Alan adını aldığın firmanın DNS panelinde:
   - `A` kayıtları (@): 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - `CNAME` (www): `kubraturk11-dev.github.io`
3. DNS yayılınca *Enforce HTTPS*'i işaretle. Site adresi otomatik olarak jungian.it olur.

`/` adresine gelen ziyaretçi tarayıcı diline göre `/tr/`, `/de/` vb. sayfaya yönlendirilir.
