# 11 Hopem Software Geliştirme Kuralları

Bu depo, Umut Öçgüder'in şahsi şirketi olan **11 Hopem Software**'e ait tescilli projeleri, servisleri ve altyapı kodlarını barındırır.

## 1. Geliştirme ve Otomasyon Prensipleri
- Tüm geliştirmeler yüksek kalite standartlarında, tip güvenli ve modüler mimaride inşa edilmelidir.
- Yapılan tüm değişiklikler ve mimari kararlar bu dizindeki `WORKLOG.md` dosyasına "AI Handoff Ready" standardında işlenmelidir.
- Görev tamamlandığında kodlar beklemeden `Umut Öçgüder <umutocgdr@gmail.com>` kimliğiyle commitlenmeli ve GitHub Private reposuna (`origin main`) otomatik pushlanmalıdır.

## 2. Şirket İzolasyonu
- Bu depo kullanıcının şahsi şirketine ait olup dış işveren/müşteri kodlarından tamamen izole tutulur.

## 3. Canlı Proje ve Referans Vitrini Güncelleme Kuralı
- Umut Öçgüder yeni bir web sitesi, SaaS platformu veya canlı dijital ürün geliştirdiğinde / yayına aldığında (ya da `ai-context/01-projeler.md` dizinine yeni bir canlı proje eklendiğinde); ilgili projenin adı, açıklaması, canlı bağlantısı (`target="_blank" rel="noopener noreferrer"`), teknoloji etiketi ve kategorisi gecikmeksizin bu sitedeki (`index.html`) `#canli-projeler` vitrinine eklenmelidir.
- Değişiklik sonrası `npm run build` ile `public/` güncellenmeli, testler (`npm test`) koşturulmalı ve Vercel prod ortamına deploy edilmelidir.

