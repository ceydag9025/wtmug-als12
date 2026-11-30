# NFC Yoklama PWA

ALŞ12 — Web Tabanlı Mobil Uygulama Geliştirme
Tokat Gaziosmanpaşa Üniversitesi

## Kurulum (GitHub Pages)

1. Depoyu oluşturun: `wtmug-als12`
2. Bu 4 dosyayı kök dizine yükleyin: `index.html`, `manifest.json`, `sw.js`, `icon.svg`
3. **Settings → Pages → Source: Deploy from branch (main / root)**
4. Yayın adresi: `https://kullaniciAdiniz.github.io/wtmug-als12/`

## Gereksinimler

- **NFC**: Android + Chrome + HTTPS
- **Kamera (OCR)**: HTTPS + kamera izni
- iOS: Web NFC desteklenmez (uygulama iOS'ta açılır ama NFC çalışmaz)

## Dosyalar

| Dosya | Amaç |
|-------|------|
| `index.html` | Tüm arayüz + uygulama JS'i |
| `manifest.json` | PWA kimliği (isim, renk, ikon) |
| `sw.js` | Service Worker (offline cache) |
| `icon.svg` | Uygulama ikonu |

## Test

Masaüstünde NFC yoksa **“Kart Okut (test)”** alanına `04A1B2C3` gibi bir UID yazarak
tüm akışı (yeni kart → kimlik tanıtma → 14 haftalık kayıt → rapor) deneyebilirsiniz.