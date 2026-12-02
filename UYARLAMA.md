# Uyarlama Kaydı — Nöroçeşitlilik Rehberi

- **Özgün çalışma:** [alvarlagerlof/neurodiversity](https://github.com/alvarlagerlof/neurodiversity) (*Neurodiversity Wiki*), **MIT Lisansı** ([`LICENSE`](LICENSE)).
- **Türkçe uyarlama:** Doç. Dr. Miraç Barış Usta (Ondokuz Mayıs Üniversitesi Tıp Fakültesi, Çocuk ve Ergen Ruh Sağlığı ve Hastalıkları Anabilim Dalı, Aralık 2026). Özgün yazarlar bu uyarlamayı incelemiş ya da onaylamış değildir.
- **Canlı yayın:** https://hypothermia15.github.io/neurodiversity/

> **Klinik uyarı:** İçerikler genel bilgilendirme ve farkındalık amaçlıdır; tıbbi tanı, değerlendirme veya tedavi yerine geçmez.

## Yapılan Değişiklikler

### 1. Arayüz ve Dil Yerelleştirmesi
- [`app/layout.tsx`](app/layout.tsx): `<html lang="tr">`, Türkçe Open Graph `siteName` ve `tr_TR` yereli eklendi.
- [`app/page.tsx`](app/page.tsx): Ana sayfa başlığı, giriş açıklaması, *"Neden bu rehber?"* ve *"Uyarlama hakkında"* bölümleri Türkçeleştirildi.
- [`app/components/Navbar.tsx`](app/components/Navbar.tsx), [`app/components/Footer.tsx`](app/components/Footer.tsx), [`app/components/DocLinkBanner.tsx`](app/components/DocLinkBanner.tsx), [`app/join/page.tsx`](app/join/page.tsx): Gezinme çubuğu, alt bilgi (MIT atfı, uyarlama künyesi, klinik uyarı ve `miracbarisusta.com/rehberler/` bağlantısı) ve katkı sayfası Türkçeleştirildi.
- [`app/[slug]/components/WrongRight.tsx`](app/[slug]/components/WrongRight.tsx), [`app/[slug]/page.tsx`](app/[slug]/page.tsx), [`app/not-found.tsx`](app/not-found.tsx), [`app/[slug]/not-found.tsx`](app/[slug]/not-found.tsx): *"Şu değildir / Şudur"* kart başlıkları, sayfa meta bilgileri ve 404 sayfaları Türkçeleştirildi.
- [`app/calendar/page.tsx`](app/calendar/page.tsx), [`app/calendar/[slug]/page.tsx`](app/calendar/[slug]/page.tsx), [`app/calendar/components/EventItem.tsx`](app/calendar/components/EventItem.tsx): Farkındalık takvimi arayüzü Türkçeleştirildi ve `Intl.DateTimeFormat("tr-TR")` ile ay/gün adları Türkçeye alındı.

### 2. İçerik Sayfaları (`content/pages/*.mdx` — 9 durum)
Tüm sayfa slug'ları (`/adhd`, `/autism`, `/dyslexia`, `/dyscalculia`, `/ocd`, `/anxiety`, `/bipolar`, `/insomnia`, `/did`) korunarak içerikler TDK uyumlu, damgalayıcı olmayan Türkçeye çevrildi:
- `adhd.mdx` (DEHB), `autism.mdx` (OSB), `dyslexia.mdx` (Disleksi), `dyscalculia.mdx` (Diskalkuli), `ocd.mdx` (OKB), `anxiety.mdx` (Kaygı Bozukluğu), `bipolar.mdx` (Bipolar Bozukluk), `insomnia.mdx` (İnsomni), `did.mdx` (DKB).
- `bipolar.mdx` özgün metnindeki *"anxiety disorder"* yazım hatası bağlama uygun biçimde *"bipolar bozukluk"* olarak düzeltildi.

### 3. Farkındalık Takvimi (`content/events/*.mdx` — 17 etkinlik)
- Tüm 17 etkinlik başlığı ve durum adı Türkçeleştirildi; `startDate`, `length` ve `linkedPage` alanları statik derleme uyumluluğu için özgün biçiminde korundu.

### 4. GitHub Pages Yayını
- [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) ile her `main` güncellemesinde `GITHUB_PAGES=true` statik dışa aktarım (`out/`) üzerinden GitHub Pages'e yayımlanır.
