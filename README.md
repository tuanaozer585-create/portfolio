# Tuana Özer - Kişisel Portfolyo Sitesi (Cloudflare Pages)

Bu proje, **Cloudflare Pages** üzerinde sıfır derleme (zero-build) adımıyla doğrudan ve yüksek hızda yayınlanmak üzere hazırlanmış modern statik portfolyo web sitesidir.

## Klasör Yapısı
- `index.html` — Ana sayfa yapısı (Hakkımda, Yetenekler, Projeler, Eğitim & Deneyim, İletişim)
- `css/style.css` — Modern koyu tema, cam efekti (glassmorphism) ve duyarlı (responsive) tasarım stilleri
- `js/main.js` — Mobil menü, e-posta kopyalama ve iletişim yönlendirme etkileşimleri
- `_headers` — Cloudflare Pages güvenlik başlıkları (X-Frame-Options, nosniff) ve önbellekleme kuralları
- `_redirects` — Cloudflare Pages yönlendirme kuralları

## Özelleştirme Notları
1. `index.html` ve `js/main.js` içindeki `tuana.ozer@example.com` adresini kendi gerçek e-posta adresinizle güncelleyin.
2. `index.html` içindeki GitHub profil bağlantısını (`https://github.com`) kendi kullanıcı adınızla değiştirin.

## Cloudflare Pages'e Yükleme (2 Yöntem)
### Yöntem 1: Sürükle & Bırak (Direct Upload)
1. Cloudflare Dashboard'da **Workers & Pages** > **Create** > **Pages** > **Upload assets** yolunu izleyin.
2. Proje adını girin (ör. `tuana-ozer`).
3. Bu ZIP içerisindeki dosyaları klasörün içinden çıkarıp doğrudan sürükleyip bırakın ve **Deploy site** butonuna basın.

### Yöntem 2: GitHub Entegrasyonu
1. Dosyaları bir GitHub deposuna (repository) yükleyin.
2. Cloudflare Pages üzerinden ilgili depoyu seçin.
3. **Framework preset:** `None`, **Build command:** boş, **Build output directory:** `/` olarak bırakıp yayınlayın.
