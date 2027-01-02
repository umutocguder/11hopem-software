# 11Hopem Geliştirme Kuralları

Bu depo, Umut Öçgüder'in şahsi şirketi olan **11Hopem**'e ait tescilli projeleri, servisleri ve altyapı kodlarını barındırır.

## 1. Geliştirme ve Otomasyon Prensipleri
- Tüm geliştirmeler yüksek kalite standartlarında, tip güvenli ve modüler mimaride inşa edilmelidir.

## 2. Canlı Proje ve Referans Vitrini Güncelleme Kuralı
- Umut Öçgüder yeni bir web sitesi, SaaS platformu veya canlı dijital ürün geliştirdiğinde / yayına aldığında (ya da `ai-context/01-projeler.md` dizinine yeni bir canlı proje eklendiğinde); ilgili projenin adı, açıklaması, canlı bağlantısı, teknoloji etiketi ve kategorisi gecikmeksizin `site/projects.ts` listesine altı dilde eklenmelidir.
- Müşteri, aile ve arşivdeki müşteri işleri ile bütün SaaS ürünleri her zaman listelenir. `tests/app.test.js` içindeki `FOLDERS` klasörleri listeyle karşılaştırır; yeni klasör oraya da eklenir. Kişisel klasörler `~/Job/archived/.not-on-site` dosyasındadır. Yayında olmayan iş adres yerine `status` alır.
- Müşteri logosu müşterinin kendi sitesindeki ya da uygulamasındaki logonun aynısıdır (`assets/images/clients/*.webp`); yeniden çizilmez. Sitelerin ekran görüntüsü vitrine konmaz.
- Şirket yalnız mevcut işleri ya da paketleri yapıyormuş gibi anlatılmaz: her tür yazılım, sosyal medya yönetimi, girişimcilere yol gösterme ve danışmanlık.
- Yeni projede 11hopem.com sormadan yayınlanır (Umut, 28.12.2026). SaaS adı 11 ile başlar, logosu `design/logo/family.ts` içindeki ikon ailesine eklenir.
- Ürün sitelerinin ortak görünümü `design/brand/` klasöründedir (`brand.css`, `brand.js`, testi). Değişince `node scripts/copyBrand.js` sekiz ürüne ve `upcoming/` sayfalarına kopyalar; sonra her ürünün kendi deposunda test, commit ve yayın gerekir.
- Sayfa metinleri `site/content/<dil>.ts`, sayfa düzeni `site/pages.ts` dosyasındadır. `public/` elle düzenlenmez.
- Değişiklik sonrası `npm run build` ile `public/` güncellenmeli, testler (`npm test`) koşturulmalı.

## 3. Kodda, Dosya İsimlerinde ve URL Uzantılarında Kesin Türkçe Yasağı (Strict 100% English Standard)
- **Sayfa Uzantıları & URL'ler:** Sitedeki tüm dosya isimleri, alt sayfalar, route ve slug uzantıları **İSTİSNASIZ %100 İNGİLİZCE** olacaktır (`references.html`, `services.html`, `ai.html`, `about.html`, `contact.html`, `legal/privacy-policy.html`, `legal/terms-of-service.html`, `legal/cookie-policy.html`, `legal/data-protection.html`, `legal/company-info.html`).
- Kullanıcı arayüzünde çok dilli destek sağlansa bile, tüm dosya adları ve adres çubuğu URL uzantıları tamamen İngilizce kalacaktır.

## Ortak kurallar
Dil, test, imza, dal, commit, yayın ve güvenlik kuralları bütün projelerde aynıdır: önce `/Users/umut/AGENTS.md` dosyasını oku.
İş `dev` dalında yapılır, `master` yalnız yayınlanan sürümdür: `/Users/umut/ai-context/kurallar/git-ve-yayin.md`.
