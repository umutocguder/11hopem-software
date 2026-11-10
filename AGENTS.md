# 11Hopem Geliştirme Kuralları

Bu depo, Umut Öçgüder'in şahsi şirketi olan **11Hopem**'e ait tescilli projeleri, servisleri ve altyapı kodlarını barındırır.

## 1. Geliştirme ve Otomasyon Prensipleri
- Tüm geliştirmeler yüksek kalite standartlarında, tip güvenli ve modüler mimaride inşa edilmelidir.
- Yapılan tüm değişiklikler ve mimari kararlar bu dizindeki `WORKLOG.md` dosyasına "AI Handoff Ready" standardında işlenmelidir.
- Görev tamamlandığında kodlar beklemeden `Umut Öçgüder <umutocgdr@gmail.com>` kimliğiyle commitlenmeli ve GitHub Private reposuna (`origin main`) otomatik pushlanmalıdır.

## 2. Şirket İzolasyonu
- Bu depo kullanıcının şahsi şirketine ait olup dış işveren/müşteri kodlarından tamamen izole tutulur.

## 3. Canlı Proje ve Referans Vitrini Güncelleme Kuralı
- Umut Öçgüder yeni bir web sitesi, SaaS platformu veya canlı dijital ürün geliştirdiğinde / yayına aldığında (ya da `ai-context/01-projeler.md` dizinine yeni bir canlı proje eklendiğinde); ilgili projenin adı, açıklaması, canlı bağlantısı (`target="_blank" rel="noopener noreferrer"`), teknoloji etiketi ve kategorisi gecikmeksizin bu sitedeki (`index.html`) `#canli-projeler` vitrinine eklenmelidir.
- Değişiklik sonrası `npm run build` ile `public/` güncellenmeli, testler (`npm test`) koşturulmalı ve Vercel prod ortamına deploy edilmelidir.

## 4. Kodda, Dosya İsimlerinde ve URL Uzantılarında Kesin Türkçe Yasağı (Strict 100% English Standard)
- **Sayfa Uzantıları & URL'ler:** Sitedeki tüm dosya isimleri, alt sayfalar, route ve slug uzantıları **İSTİSNASIZ %100 İNGİLİZCE** olacaktır (`references.html`, `services.html`, `packages.html`, `ai.html`, `about.html`, `contact.html`, `tasks.html`, `payment.html`, `legal/privacy-policy.html`, `legal/terms-of-service.html`, `legal/cookie-policy.html`, `legal/data-protection.html`, `legal/company-info.html`).
- **Kod Dili:** Değişkenler, fonksiyonlar, sınıflar, API endpoint'leri, veritabanı alanları, testler ve kod içi açıklamalar %100 İngilizce olmak zorundadır. Kod katmanında veya dosya adlarında asla Türkçe kelime/karakter bulunamaz.
- Kullanıcı arayüzünde çok dilli destek sağlansa bile, tüm dosya adları ve adres çubuğu URL uzantıları tamamen İngilizce kalacaktır.


---

## Git Branch Model — `master` = production, `dev` = UAT  (MANDATORY)

Set by Umut on 2026-10-15. **This overrides any earlier branch or tagging
instruction in this file**, including "auto-bump and tag on every push".

| Branch | Meaning | Rule |
|---|---|---|
| `master` | **Production** — what is live / shipped right now | Never commit directly. Only released code is merged in. |
| `dev` | **UAT** — where development happens; always ahead of or equal to `master` | All work lands here. |

The branch name `main` is not used.

**The agent manages branch switching, commits, merges and tags itself — it does
not ask Umut which branch to work on.**

1. A code change is requested → if on `master`, **switch to `dev` immediately**.
   The change and the commit go to `dev`.
2. Builds and packages are produced from `dev`.
3. The moment it goes live — App Store approval, Vercel production, delivery to
   the client — merge `dev` into `master`.
4. Tag on `master`: `v<version>` (e.g. `v1.0`, `v1.1`). **A tag is only ever
   created for a version that actually shipped.** Never tag on every push.
5. Development continues on `dev`. After the merge, `dev` and `master` are equal.

If a merge conflict appears, stop and tell Umut — do not resolve it alone.

Full rule: `/Users/umut/ai-context/kurallar/git-dal-modeli-master-dev.md`
