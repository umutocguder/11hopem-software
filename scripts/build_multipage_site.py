import os
import re
import json

with open('package.json', 'r', encoding='utf-8') as _pkg:
    PKG_VERSION = json.load(_pkg)['version']

with open('index.html', 'r', encoding='utf-8') as f:
    index_html = f.read()

# Helper to extract a section by id
def extract_section(section_id, html):
    pattern = rf'(<section id="{section_id}"[\s\S]*?</section>)'
    match = re.search(pattern, html)
    return match.group(1) if match else ""

sec_hizmetler = extract_section('hizmetler', index_html)
sec_yapay_zeka = extract_section('yapay-zeka', index_html)
sec_hesaplayici = extract_section('hesaplayici', index_html)
sec_paketler = extract_section('paketler', index_html)
sec_guvenceler = extract_section('guvenceler', index_html)
sec_canli_projeler = extract_section('canli-projeler', index_html)
sec_musteri_yorumlari = extract_section('musteri-yorumlari', index_html)
sec_kurucu_deneyimi = ""
sec_vakalar = extract_section('vakalar', index_html)
sec_surec = extract_section('surec', index_html)
sec_karsilastirma = extract_section('karsilastirma', index_html)
sec_ceo = ""
sec_sss = extract_section('sss', index_html)
sec_iletisim = extract_section('iletisim', index_html)
sec_danismanlik = extract_section('danismanlik', index_html)
sec_marquee = extract_section('kayan-referanslar', index_html)

# Extract Shared Header, Announcement Bar, Drawer, Modal, and Footer
header_match = re.search(r'(<!-- =*[\s\n]*Header & Navigation Bar[\s\S]*?</header>)', index_html)
shared_header = header_match.group(1) if header_match else ""

drawer_match = re.search(r'(<!-- =*[\s\n]*Off-Canvas Hamburger Navigation Drawer[\s\S]*?</aside>)', index_html)
shared_drawer = drawer_match.group(1) if drawer_match else ""

footer_match = re.search(r'(<!-- =*[\s\n]*Footer[\s\S]*?</footer>)', index_html)
shared_footer = footer_match.group(1) if footer_match else ""

# Extract Legal Modal, Cookie Banner, and Callback Modal
modal_match = re.search(r'(<!-- =*[\s\n]*Legal Documents Modal Overlay[\s\S]*?)(?=<!--\s*(?:Main Scripts|Core JavaScript Files))', index_html)
shared_modals = modal_match.group(1) if modal_match else ""

# Update navigation links in shared header and drawer to point to individual pages
def update_nav_links(html):
    replacements = [
        ('href="#hizmetler"', 'href="/services.html"'),
        ('href="#yapay-zeka"', 'href="/ai.html"'),
        ('href="#paketler"', 'href="/packages.html"'),
        ('href="#paket-ecom"', 'href="/packages.html#paket-ecom"'),
        ('href="#paket-saha"', 'href="/packages.html#paket-saha"'),
        ('href="#paket-crm"', 'href="/packages.html#paket-crm"'),
        ('href="#paket-mvp"', 'href="/packages.html#paket-mvp"'),
        ('href="#hesaplayici"', 'href="/packages.html#hesaplayici"'),
        ('href="#guvenceler"', 'href="/packages.html#guvenceler"'),
        ('href="#canli-projeler"', 'href="/references.html"'),
        ('href="#musteri-yorumlari"', 'href="/about.html#musteri-yorumlari"'),
        ('href="#kurucu-deneyimi"', 'href="/references.html"'),
        ('href="#vakalar"', 'href="/about.html#vakalar"'),
        ('href="#surec"', 'href="/services.html#surec"'),
        ('href="#karsilastirma"', 'href="/about.html#karsilastirma"'),
        ('href="#ceo"', 'href="/about.html"'),
        ('href="#kurucu"', 'href="/about.html"'),
        ('href="#sss"', 'href="/contact.html#sss"'),
        ('href="#iletisim"', 'href="/contact.html"'),
        ('href="/hizmetler.html"', 'href="/services.html"'),
        ('href="/yapay-zeka.html"', 'href="/ai.html"'),
        ('href="/paketler.html"', 'href="/packages.html"'),
        ('href="/referanslar.html"', 'href="/references.html"'),
        ('href="/hakkimizda.html"', 'href="/about.html"'),
        ('href="/iletisim.html"', 'href="/contact.html"'),
        ('href="/gorevler.html"', 'href="/tasks.html"'),
        ('href="/odeme.html"', 'href="/payment.html"'),
        ('href="/legal/kvkk.html"', 'href="/legal/data-protection.html"'),
        ('href="/legal/cerez-politikasi.html"', 'href="/legal/cookie-policy.html"'),
        ('href="/legal/gizlilik-politikasi.html"', 'href="/legal/privacy-policy.html"'),
        ('href="/legal/kullanim-kosullari.html"', 'href="/legal/terms-of-service.html"'),
        ('href="/legal/sirket-kunyesi.html"', 'href="/legal/company-info.html"'),
    ]
    for old, new in replacements:
        html = html.replace(old, new)
    return html

nav_header = update_nav_links(shared_header)
nav_drawer = update_nav_links(shared_drawer)
nav_footer = update_nav_links(shared_footer)

def build_standalone_page(page_filename, title, meta_desc, page_badge, page_h1, page_sub, body_html):
    page_hero = f'''  <!-- Page header -->
  <section class="page-hero">
    <div class="container page-hero-inner">
      <span class="badge-tag">{page_badge}</span>
      <h1 class="page-hero-title">{page_h1}</h1>
      <p class="page-hero-sub">{page_sub}</p>
      <div class="page-hero-actions">
        <a href="/contact.html" class="btn btn-primary">Proje başlat &amp; teklif al</a>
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

  <!-- Search Engine Crawling & Rich Snippet Directives -->
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <meta name="googlebot" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">

  <!-- OpenGraph / Social Meta -->
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://11hopem.com/{page_filename}">
  <meta property="og:site_name" content="11Hopem">
  <meta property="og:title" content="{title}">
  <meta property="og:description" content="{meta_desc}">
  <meta property="og:image" content="https://11hopem.com/og-image.png">
  <meta property="og:locale" content="tr_TR">

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="{title}">
  <meta name="twitter:description" content="{meta_desc}">
  <meta name="twitter:image" content="https://11hopem.com/og-image.png">

  <!-- Favicons & App Icons (Googlebot-Image & Web Standard) -->
  <link rel="icon" href="/favicon.ico" sizes="48x48">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png">
  <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png">
  <link rel="icon" type="image/png" sizes="144x144" href="/favicon-144x144.png">
  <link rel="icon" type="image/png" sizes="192x192" href="/favicon-192x192.png">
  <link rel="icon" type="image/png" sizes="512x512" href="/favicon-512x512.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">
  <meta name="msapplication-TileColor" content="#08090b">
  <meta name="msapplication-TileImage" content="/favicon-144x144.png">
  <meta name="theme-color" content="#08090b">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap">
  <link rel="stylesheet" href="/assets/css/style.css?v={PKG_VERSION}">

  <!-- BreadcrumbList Schema for Google Sitelinks & Snippets -->
  <script type="application/ld+json">
  {{
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {{
        "@type": "ListItem",
        "position": 1,
        "name": "Anasayfa",
        "item": "https://11hopem.com/"
      }},
      {{
        "@type": "ListItem",
        "position": 2,
        "name": "{page_badge}",
        "item": "https://11hopem.com/{page_filename}"
      }}
    ]
  }}
  </script>
</head>
<body>

{nav_header}

{nav_drawer}

{page_hero}

{body_html}

{shared_modals}

{nav_footer}

  <!-- Core JavaScript Files -->
  <script src="/assets/js/translations.js?v={PKG_VERSION}"></script>
  <script src="/assets/js/main.js?v={PKG_VERSION}"></script>
</body>
</html>
'''
    with open(page_filename, 'w', encoding='utf-8') as pf:
        pf.write(doc)
    print(f"Generated {page_filename} ({len(doc)} bytes)")

# 1. references.html
build_standalone_page(
    'references.html',
    'Canlı Referanslar & Dijital Ürünlerimiz | 11Hopem',
    '11Hopem mühendislik ekibi tarafından geliştirilen, modern bulut ve yapay zekâ teknolojileriyle 7/24 kesintisiz hizmet veren canlı web ve SaaS projeleri.',
    'PORTFOLYO & CANLI VİTRİN',
    'Canlı Web &amp; SaaS <span class="gradient-text">Projelerimiz</span>',
    '11Hopem mühendislik ekibi tarafından sıfırdan mimarisi kurulan, modern bulut ve yapay zekâ teknolojileriyle 7/24 kesintisiz hizmet veren canlı dijital platformlar ve referanslarımız.',
    f"{sec_marquee}\n{sec_canli_projeler}\n{sec_musteri_yorumlari}\n{sec_danismanlik}"
)

# 2. experience.html (Redirect to /references.html)
redirect_doc = '''<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <meta http-equiv="refresh" content="0; url=/references.html">
  <link rel="canonical" href="https://11hopem.com/references.html">
  <title>Yönlendiriliyorsunuz | 11Hopem Referanslar</title>
  <script>window.location.replace("/references.html");</script>
</head>
<body style="background:#08090b;color:#f3f4f6;font-family:sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;margin:0;">
  <p>Yönlendiriliyorsunuz... <a href="/references.html" style="color:#00e5ff;">Referanslar sayfamıza gitmek için tıklayın</a>.</p>
</body>
</html>
'''
with open('experience.html', 'w', encoding='utf-8') as pf:
    pf.write(redirect_doc)
print("Generated experience.html (Redirect to /references.html)")

# 3. ai.html
build_standalone_page(
    'ai.html',
    'Yapay Zekâ (AI) & LLM Entegrasyonu | 11Hopem',
    'RAG tabanlı kurumsal bilgi sistemleri, 7/24 satış ve WhatsApp AI ajanları, otonom iş akışı otomasyonu ve yapay zekâ entegrasyonu.',
    'YAPAY ZEKÂ & LLM ENTEGRASYONU',
    'İşletmenizi <span class="gradient-text">Otonom Yapay Zekâ</span> ile Büyütün',
    'Şirket verilerinizle sıfır halüsinasyonla çalışan RAG bilgi tabanları, akıllı WhatsApp satış ajanları ve otonom iş akışı mimarileri.',
    f"{sec_yapay_zeka}\n{sec_guvenceler}\n{sec_danismanlik}"
)

# 4. packages.html
build_standalone_page(
    'packages.html',
    'Anahtar Teslim Çözüm Paketleri | 11Hopem',
    'E-Ticaret, Saha Satış B2B, WhatsApp CRM ve Özel MVP için anahtar teslim, sabit fiyatlı ve şeffaf çözüm paketleri.',
    'ANAHTAR TESLİM DİJİTAL PAKETLER',
    'Hızlı Canlıya Alma &amp; <span class="gradient-text">Çözüm Paketleri</span>',
    'Gereksiz toplantı ve sürpriz maliyetler olmadan; butik e-ticaretten B2B saha satışına, WhatsApp CRM\'den özel MVP\'lere sabit kapsamlı çözümler.',
    f"{sec_paketler}\n{sec_hesaplayici}\n{sec_guvenceler}\n{sec_danismanlik}"
)

# 5. services.html
build_standalone_page(
    'services.html',
    'Hizmetlerimiz & Kurumsal Mühendislik | 11Hopem',
    'Mobil iOS/Android geliştirme, FinTech güvenli ödeme, E-Ticaret web platformları, IoT donanım telemetrisi ve mimari danışmanlık.',
    'MÜHENDİSLİK UZMANLIKLARI',
    'Uçtan Uca <span class="gradient-text">Yazılım &amp; Sistem Çözümleri</span>',
    'Banka seviyesi sıfır hata toleransı, modüler Swift/Kotlin mimarileri, yüksek hızlı Next.js web platformları ve IoT telemetrisi.',
    f"{sec_hizmetler}\n{sec_surec}\n{sec_guvenceler}\n{sec_danismanlik}"
)

# 6. about.html
build_standalone_page(
    'about.html',
    'Hakkımızda & Şirket Kültürü | 11Hopem',
    '11Hopem mühendislik vizyonu, şeffaf çalışma prensipleri, geleneksel ajanslar vs. 11Hopem mimarisi ve saha vaka analizleri.',
    'ŞİRKET KÜLTÜRÜ & MÜHENDİSLİK VİZYONU',
    'Geleneksel Ajans Değil, <span class="gradient-text">Yazılım Mimarları</span>',
    'Yüksek güvenlikli bulut, mobil ve yapay zekâ sistemleri mimarisiyle çalışan 11Hopem; taşeron kullanmaz, doğrudan mimar seviyesinde kod yazar.',
    f"{sec_musteri_yorumlari}\n{sec_karsilastirma}\n{sec_vakalar}\n{sec_guvenceler}\n{sec_danismanlik}"
)

# 7. contact.html
build_standalone_page(
    'contact.html',
    'İletişim & Proje Teklifi Al | 11Hopem',
    'Projeniz için 11Hopem ile doğrudan iletişime geçin. 24 saat içinde mimari değerlendirme ve sabit kapsamlı teklif alın.',
    'PROJE DEĞERLENDİRME & İLETİŞİM',
    'Fikrinizi <span class="gradient-text">Gerçeğe Dönüştürelim</span>',
    'Projenizi doğrudan mimar seviyesinde değerlendirelim, 24 saat içinde teknik analiz ve şeffaf yol haritanızı oluşturalım.',
    f"{sec_iletisim}\n{sec_hesaplayici}\n{sec_sss}"
)

print("All standalone pages built successfully in English!")
