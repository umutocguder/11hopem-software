import os
import re
import json

with open('package.json', 'r', encoding='utf-8') as _pkg:
    PKG_VERSION = json.load(_pkg)['version']

with open('index.html', 'r', encoding='utf-8') as f:
    index_html = f.read()

def extract_section(section_id, html):
    pattern = rf'(<section id="{section_id}"[\s\S]*?</section>)'
    match = re.search(pattern, html)
    return match.group(1) if match else ""

sec_marquee = extract_section('kayan-referanslar', index_html)
sec_canli_projeler = extract_section('canli-projeler', index_html)
sec_hizmetler = extract_section('hizmetler', index_html)
sec_paketler = extract_section('paketler', index_html)
sec_hesaplayici = extract_section('hesaplayici', index_html)
sec_yapay_zeka = extract_section('yapay-zeka', index_html)
sec_surec = extract_section('surec', index_html)
sec_guvenceler = extract_section('guvenceler', index_html)
sec_sss = extract_section('sss', index_html)
sec_iletisim = extract_section('iletisim', index_html)

header_match = re.search(r'(<!-- =*[\s\n]*Header & Navigation Bar[\s\S]*?</header>)', index_html)
shared_header = header_match.group(1) if header_match else ""

drawer_match = re.search(r'(<!-- =*[\s\n]*Off-Canvas Hamburger Navigation Drawer[\s\S]*?</aside>)', index_html)
shared_drawer = drawer_match.group(1) if drawer_match else ""

footer_match = re.search(r'(<!-- =*[\s\n]*Footer[\s\S]*?</footer>)', index_html)
shared_footer = footer_match.group(1) if footer_match else ""

modal_match = re.search(r'(<!-- =*[\s\n]*Legal Documents Modal Overlay[\s\S]*?)(?=<!--\s*(?:Main Scripts|Core JavaScript Files))', index_html)
shared_modals = modal_match.group(1) if modal_match else ""

def update_nav_links(html):
    replacements = [
        ('href="#hizmetler"', 'href="/services.html"'),
        ('href="#yapay-zeka"', 'href="/ai.html"'),
        ('href="#canli-projeler"', 'href="/references.html"'),
        ('href="#surec"', 'href="/services.html#surec"'),
        ('href="#iletisim"', 'href="/contact.html"'),
    ]
    for old, new in replacements:
        html = html.replace(old, new)
    return html

nav_header = update_nav_links(shared_header)
nav_drawer = update_nav_links(shared_drawer)
nav_footer = update_nav_links(shared_footer)

ALL_PROJECTS_ARCHIVE = '''
  <section id="tum-projeler" class="section">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">Tam Proje Arşivi</span>
        <h2 class="section-title">Üretimde &amp; Yayında Olan Sistemler</h2>
        <p class="section-sub">E-ticaret, B2B saha satışı, sigorta CRM, yapay zekâ, IoT turnike ve kurumsal portallar dahil tüm canlı projelerimiz.</p>
      </div>
      <div class="bento-grid">
        <article class="bento-card bento-span-4"><div><div class="bento-top"><img src="/assets/images/logos/zootech.svg" alt="Zootech Logo" class="bento-logo" loading="lazy"><span class="bento-tag bento-tag-live">Live · B2B</span></div><h3 class="bento-title" style="margin-top:16px;">Zootech B2B</h3><p class="bento-desc">Veteriner hekimlere özel B2B ürün kataloğu ve hızlı sipariş sistemi.</p></div><div class="bento-footer"><span>Next.js</span><a href="https://zootech.com.tr" target="_blank" rel="noopener noreferrer" class="bento-link">zootech.com.tr ↗</a></div></article>
        <article class="bento-card bento-span-4"><div><div class="bento-top"><img src="/assets/images/logos/misbetyy.svg" alt="Misbetyy Butik Logo" class="bento-logo" loading="lazy"><span class="bento-tag bento-tag-live">Live · Store</span></div><h3 class="bento-title" style="margin-top:16px;">Misbetyy Butik</h3><p class="bento-desc">Butik giyim için mobil öncelikli e-ticaret ve WhatsApp sipariş akışı.</p></div><div class="bento-footer"><span>E-Commerce</span><a href="https://misbetyybutik.com" target="_blank" rel="noopener noreferrer" class="bento-link">misbetyybutik.com ↗</a></div></article>
        <article class="bento-card bento-span-4"><div><div class="bento-top"><img src="/assets/images/logos/sigorta-takip.svg" alt="Sigorta Takip CRM Logo" class="bento-logo" loading="lazy"><span class="bento-tag bento-tag-live">Live · CRM</span></div><h3 class="bento-title" style="margin-top:16px;">Sigorta Takip CRM</h3><p class="bento-desc">Poliçe yenileme, taksit takibi ve otomatik WhatsApp hatırlatma sistemi.</p></div><div class="bento-footer"><span>Firebase</span><a href="https://sigortatakip.11hopem.com" target="_blank" rel="noopener noreferrer" class="bento-link">sigortatakip ↗</a></div></article>
        <article class="bento-card bento-span-4"><div><div class="bento-top"><img src="/assets/images/logos/muselum.svg" alt="Museum AI Logo" class="bento-logo" loading="lazy"><span class="bento-tag bento-tag-live">Live · AI</span></div><h3 class="bento-title" style="margin-top:16px;">Museum AI</h3><p class="bento-desc">Çok dilli yapay zekâ destekli etkileşimli müze rehberlik platformu.</p></div><div class="bento-footer"><span>LLM · Vision</span><span class="bento-tag">AI Product</span></div></article>
        <article class="bento-card bento-span-4"><div><div class="bento-top"><img src="/assets/images/logos/finans-asistani.svg" alt="11Hopem Finansör Logo" class="bento-logo" loading="lazy"><span class="bento-tag bento-tag-live">Live · FinTech</span></div><h3 class="bento-title" style="margin-top:16px;">11Hopem Finansör</h3><p class="bento-desc">Nakit akışı, fatura vade ve gider analizi kontrol paneli.</p></div><div class="bento-footer"><span>Analytics</span><span class="bento-tag">SaaS</span></div></article>
        <article class="bento-card bento-span-4"><div><div class="bento-top"><img src="/assets/images/logos/kargokapimda.svg" alt="Kargo Kapımda Logo" class="bento-logo" loading="lazy"><span class="bento-tag">Logistics</span></div><h3 class="bento-title" style="margin-top:16px;">Kargo Kapımda</h3><p class="bento-desc">Anlık kurye ve kargo gönderim talep takip arayüzü.</p></div><div class="bento-footer"><span>Realtime</span><span class="bento-tag">Web App</span></div></article>
        <article class="bento-card bento-span-4"><div><div class="bento-top"><img src="/assets/images/logos/nmg-sondaj.svg" alt="NMG Sondaj Logo" class="bento-logo" loading="lazy"><span class="bento-tag">Industrial</span></div><h3 class="bento-title" style="margin-top:16px;">NMG Sondaj</h3><p class="bento-desc">Endüstriyel mühendislik ve saha operasyonları kurumsal vitrini.</p></div><div class="bento-footer"><span>Corporate</span><span class="bento-tag">Web</span></div></article>
        <article class="bento-card bento-span-4"><div><div class="bento-top"><img src="/assets/images/logos/elif-arisahin.svg" alt="Elif Arışahin Hukuk Logo" class="bento-logo" loading="lazy"><span class="bento-tag">Legal</span></div><h3 class="bento-title" style="margin-top:16px;">Elif Arışahin Hukuk</h3><p class="bento-desc">Hukuk bürosu kurumsal portfolyo ve randevu yönlendirme yapısı.</p></div><div class="bento-footer"><span>Performance</span><span class="bento-tag">Web</span></div></article>
        <article class="bento-card bento-span-4"><div><div class="bento-top"><img src="/assets/images/logos/ocguderler.svg" alt="Öçgüderler Sigorta Logo" class="bento-logo" loading="lazy"><span class="bento-tag">Insurance</span></div><h3 class="bento-title" style="margin-top:16px;">Öçgüderler Sigorta</h3><p class="bento-desc">Kurumsal sigorta acente web vitrini ve hızlı teklif toplama akışı.</p></div><div class="bento-footer"><span>Lead Flow</span><span class="bento-tag">Web</span></div></article>
        <article class="bento-card bento-span-4"><div><div class="bento-top"><img src="/assets/images/logos/dorya-dizayn.svg" alt="Dorya Dizayn Logo" class="bento-logo" loading="lazy"><span class="bento-tag">Architecture</span></div><h3 class="bento-title" style="margin-top:16px;">Dorya Dizayn</h3><p class="bento-desc">İç mimarlık ve dekorasyon projeleri için görsel odaklı dijital vitrin.</p></div><div class="bento-footer"><span>Showcase</span><span class="bento-tag">Web</span></div></article>
        <article class="bento-card bento-span-4"><div><div class="bento-top"><img src="/assets/images/logos/nolte-mimarlik.svg" alt="Nolte Mimarlık Logo" class="bento-logo" loading="lazy"><span class="bento-tag">Architecture</span></div><h3 class="bento-title" style="margin-top:16px;">Nolte Mimarlık</h3><p class="bento-desc">Mimari proje portföyü ve kurumsal tanıtım platformu.</p></div><div class="bento-footer"><span>Showcase</span><span class="bento-tag">Web</span></div></article>
        <article class="bento-card bento-span-4"><div><div class="bento-top"><img src="/assets/images/logos/vet-market.svg" alt="VetMarket Logo" class="bento-logo" loading="lazy"><span class="bento-tag">E-Commerce</span></div><h3 class="bento-title" style="margin-top:16px;">VetMarket</h3><p class="bento-desc">Veteriner ürünleri ve klinik tedarik e-ticaret altyapısı.</p></div><div class="bento-footer"><span>Storefront</span><span class="bento-tag">Web</span></div></article>
      </div>
    </div>
  </section>
'''

PACKAGES_SECTION = '''
  <section id="paketler" class="section">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">Anahtar Teslim Paketler</span>
        <h2 class="section-title">Net kapsam, öngörülebilir teslimat.</h2>
        <p class="section-sub">İhtiyacınıza göre başlangıç veya tam kapsamlı özel geliştirme paketlerinden birini seçin; ödemeyi doğrudan <a href="/payment.html" style="color:var(--accent-bright);text-decoration:underline;">ödeme portalı</a> üzerinden tamamlayın.</p>
      </div>
      <div class="bento-grid">
        <div class="bento-card bento-span-6">
          <div>
            <div class="bento-top"><span class="bento-tag">01 · Butik E-Ticaret</span><span class="bento-tag bento-tag-live">4–6 Hafta</span></div>
            <h3 class="bento-title" style="margin-top:16px;">Dinamik Vitrin &amp; E-Ticaret</h3>
            <p class="bento-desc">Mobil öncelikli ürün vitrini, sepet/ödeme akışı, WhatsApp sipariş bildirimi ve yönetim paneli.</p>
          </div>
          <div class="bento-footer"><span>Anahtar Teslim</span><a href="/payment.html" class="bento-link">Ödeme &amp; Başlat →</a></div>
        </div>
        <div class="bento-card bento-span-6">
          <div>
            <div class="bento-top"><span class="bento-tag">02 · Kurumsal B2B</span><span class="bento-tag bento-tag-live">4–8 Hafta</span></div>
            <h3 class="bento-title" style="margin-top:16px;">Saha Satış &amp; B2B Sipariş</h3>
            <p class="bento-desc">Bayi fiyat listeleri, cari bakiye takibi, rol bazlı yetkilendirme ve ERP/stok entegrasyonu.</p>
          </div>
          <div class="bento-footer"><span>Kurumsal</span><a href="/payment.html" class="bento-link">Ödeme &amp; Başlat →</a></div>
        </div>
        <div class="bento-card bento-span-6">
          <div>
            <div class="bento-top"><span class="bento-tag">03 · CRM &amp; Otomasyon</span><span class="bento-tag bento-tag-live">3–5 Hafta</span></div>
            <h3 class="bento-title" style="margin-top:16px;">WhatsApp CRM &amp; Müşteri Takip</h3>
            <p class="bento-desc">Otomatik yenileme hatırlatmaları, teklif/tahsilat takibi ve müşteri görev portalı entegrasyonu.</p>
          </div>
          <div class="bento-footer"><span>Otomasyon</span><a href="/payment.html" class="bento-link">Ödeme &amp; Başlat →</a></div>
        </div>
        <div class="bento-card bento-span-6">
          <div>
            <div class="bento-top"><span class="bento-tag">04 · Özel SaaS &amp; AI</span><span class="bento-tag bento-tag-live">Özel Sprint</span></div>
            <h3 class="bento-title" style="margin-top:16px;">Özel SaaS &amp; Yapay Zekâ MVP</h3>
            <p class="bento-desc">Sıfırdan bulut mimarisi, LLM/RAG bilgi tabanı, mobil uygulama ve gerçek zamanlı telemetri.</p>
          </div>
          <div class="bento-footer"><span>Tam Özel</span><a href="/contact.html" class="bento-link">Görüşme Talep Et →</a></div>
        </div>
      </div>
    </div>
  </section>
'''

def build_standalone_page(page_filename, title, meta_desc, page_badge, page_h1, page_sub, body_html):
    page_hero = f'''  <section class="page-hero">
    <div class="container page-hero-inner">
      <span class="eyebrow">{page_badge}</span>
      <h1 class="page-hero-title">{page_h1}</h1>
      <p class="page-hero-sub">{page_sub}</p>
      <div class="page-hero-actions">
        <a href="/contact.html" class="btn btn-primary">Proje Başlat</a>
        <a href="/" class="btn btn-secondary">← Anasayfa</a>
      </div>
    </div>
  </section>'''

    doc = f'''<!DOCTYPE html>
<html lang="tr" data-theme="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{title}</title>
  <meta name="description" content="{meta_desc}">
  <link rel="canonical" href="https://11hopem.com/{page_filename}">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://11hopem.com/{page_filename}">
  <meta property="og:site_name" content="11Hopem">
  <meta property="og:title" content="{title}">
  <meta property="og:description" content="{meta_desc}">
  <meta property="og:image" content="https://11hopem.com/og-image.png">
  <meta property="og:locale" content="tr_TR">
  <meta name="theme-color" content="#09090B">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png">
  <link rel="icon" type="image/png" sizes="192x192" href="/favicon-192x192.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">
  <link rel="stylesheet" href="/assets/css/style.css?v=2.0.0">
  <script type="application/ld+json">
  {{
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {{ "@type": "ListItem", "position": 1, "name": "Anasayfa", "item": "https://11hopem.com/" }},
      {{ "@type": "ListItem", "position": 2, "name": "{page_badge}", "item": "https://11hopem.com/{page_filename}" }}
    ]
  }}
  </script>
  <script>
    (function() {{
      var saved = localStorage.getItem('11hopem_theme');
      document.documentElement.setAttribute('data-theme', (saved === 'light' || saved === 'dark') ? saved : 'dark');
    }})();
  </script>
</head>
<body>

{nav_header}

{nav_drawer}

<main id="main-content">
{page_hero}

{body_html}
</main>

{shared_modals}

{nav_footer}

  <script src="/assets/js/translations.js?v=2.0.0"></script>
  <script src="/assets/js/main.js?v=2.0.0"></script>
</body>
</html>
'''
    with open(page_filename, 'w', encoding='utf-8') as pf:
        pf.write(doc)
    print(f"Generated {page_filename} ({len(doc)} bytes)")

build_standalone_page(
    'references.html',
    'Canlı Referanslar & Dijital Ürünlerimiz | 11Hopem',
    '11Hopem mühendislik ekibi tarafından geliştirilen canlı web ve SaaS projeleri.',
    'PORTFOLYO & CANLI VİTRİN',
    'Canlı Web &amp; SaaS Projelerimiz',
    'Aktif kullanıcıya ve gerçek operasyona hizmet veren platformlar ve dijital ürünler.',
    f"{sec_canli_projeler}\n{ALL_PROJECTS_ARCHIVE}"
)

redirect_doc = '''<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <meta http-equiv="refresh" content="0; url=/references.html">
  <link rel="canonical" href="https://11hopem.com/references.html">
  <title>Yönlendiriliyorsunuz | 11Hopem Referanslar</title>
  <script>window.location.replace("/references.html");</script>
</head>
<body style="background:#09090B;color:#FAFAFA;font-family:sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;margin:0;">
  <p>Yönlendiriliyorsunuz... <a href="/references.html" style="color:#818CF8;">Referanslar sayfamıza gitmek için tıklayın</a>.</p>
</body>
</html>
'''
with open('experience.html', 'w', encoding='utf-8') as pf:
    pf.write(redirect_doc)
print("Generated experience.html (Redirect to /references.html)")

build_standalone_page(
    'ai.html',
    'Yapay Zekâ & Altyapı | 11Hopem',
    'RAG tabanlı kurumsal bilgi sistemleri, otonom iş akışı ve davetiyeli müşteri görev portalı.',
    'YAPAY ZEKÂ & ALTYAPI',
    'Otonom Yapay Zekâ &amp; Müşteri Portalı',
    'Şirket verilerinizle çalışan yapay zekâ iş akışları ve şeffaf sprint/hata takip altyapısı.',
    f"{sec_yapay_zeka}\n{sec_surec}"
)

build_standalone_page(
    'packages.html',
    'Çözüm Paketleri | 11Hopem',
    'E-Ticaret, B2B saha satış, WhatsApp CRM ve özel SaaS/AI için net kapsamlı çözüm paketleri.',
    'ÇÖZÜM PAKETLERİ',
    'Hızlı Canlıya Alma &amp; Paketler',
    'Net kapsam ve şeffaf teslim takvimiyle anahtar teslim yazılım paketleri.',
    f"{sec_paketler}\n{sec_hesaplayici}\n{sec_guvenceler}"
)

build_standalone_page(
    'services.html',
    'Hizmetlerimiz | 11Hopem',
    'Web & SaaS, B2B & E-Ticaret, Yapay Zekâ & Otomasyon, Mobil Uygulama & IoT mühendisliği.',
    'MÜHENDİSLİK HİZMETLERİ',
    'Uçtan Uca Ürün Mühendisliği',
    'Tasarımdan arka uç mimarisine, bulut dağıtımından canlı izlemeye kadar tek ekip.',
    f"{sec_hizmetler}\n{sec_surec}\n{sec_guvenceler}"
)

build_standalone_page(
    'about.html',
    'Hakkımızda | 11Hopem',
    '11Hopem mühendislik yaklaşımı, çalışma süreci ve canlı üretim portfolyosu.',
    'STÜDYO & YAKLAŞIM',
    'Geleneksel Ajans Değil, Ürün Mühendisliği Stüdyosu',
    'Doğrudan mimar seviyesinde kod yazan, şeffaf süreçlerle canlı ürün çıkaran bağımsız ekip.',
    f"{sec_surec}\n{sec_guvenceler}\n{sec_yapay_zeka}"
)

build_standalone_page(
    'contact.html',
    'İletişim | 11Hopem',
    'Projeniz için 11Hopem ile doğrudan iletişime geçin.',
    'İLETİŞİM',
    'Projenizi Birlikte Başlatalım',
    'Kısa not bırakın veya WhatsApp / e-posta üzerinden doğrudan ulaşın.',
    f"{sec_iletisim}\n{sec_sss}"
)

print("All standalone pages built successfully in English!")
