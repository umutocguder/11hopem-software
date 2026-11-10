import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Update Navigation Bar Links
# Hizmetlerimiz
content = content.replace(
    '<a href="#hizmetler" class="nav-link dropdown-toggle">',
    '<a href="/hizmetler.html" class="nav-link dropdown-toggle">'
)
# In Hizmetler dropdown:
content = content.replace('<a href="#hizmetler" class="dropdown-item">', '<a href="/hizmetler.html" class="dropdown-item">')
content = content.replace('<a href="#yapay-zeka" class="dropdown-item">', '<a href="/yapay-zeka.html" class="dropdown-item">')

# Çözüm Paketleri
content = content.replace(
    '<a href="#paketler" class="nav-link dropdown-toggle">',
    '<a href="/paketler.html" class="nav-link dropdown-toggle">'
)
content = content.replace('<a href="#paket-ecom" class="dropdown-item">', '<a href="/paketler.html#paket-ecom" class="dropdown-item">')
content = content.replace('<a href="#paket-saha" class="dropdown-item">', '<a href="/paketler.html#paket-saha" class="dropdown-item">')
content = content.replace('<a href="#paket-crm" class="dropdown-item">', '<a href="/paketler.html#paket-crm" class="dropdown-item">')
content = content.replace('<a href="#paket-mvp" class="dropdown-item">', '<a href="/paketler.html#paket-mvp" class="dropdown-item">')

# Referanslar & Vitrin
content = content.replace(
    '<a href="#canli-projeler" class="nav-link dropdown-toggle">',
    '<a href="/referanslar.html" class="nav-link dropdown-toggle">'
)
content = content.replace('<a href="#kayan-referanslar" class="dropdown-item">', '<a href="/referanslar.html#kayan-referanslar" class="dropdown-item">')
content = content.replace('<a href="#canli-projeler" class="dropdown-item">', '<a href="/referanslar.html#canli-projeler" class="dropdown-item">')
content = content.replace('<a href="#kurucu-deneyimi" class="dropdown-item">', '<a href="/kurumsal-deneyim.html" class="dropdown-item">')
content = content.replace('<a href="#vakalar" class="dropdown-item">', '<a href="/hakkimizda.html#vakalar" class="dropdown-item">')
content = content.replace('<a href="#karsilastirma" class="dropdown-item">', '<a href="/hakkimizda.html#karsilastirma" class="dropdown-item">')
content = content.replace('<a href="#ceo" class="dropdown-item">', '<a href="/hakkimizda.html#ceo" class="dropdown-item">')
content = content.replace('<a href="#sss" class="dropdown-item">', '<a href="/iletisim.html#sss" class="dropdown-item">')

# Diğer ana menü linkleri
content = content.replace('<li class="nav-item"><a href="#surec" class="nav-link" data-i18n="nav_process">Nasıl Çalışıyoruz?</a></li>',
                          '<li class="nav-item"><a href="/hizmetler.html#surec" class="nav-link" data-i18n="nav_process">Nasıl Çalışıyoruz?</a></li>')
content = content.replace('<li class="nav-item"><a href="#iletisim" class="nav-link" data-i18n="nav_contact">İletişim</a></li>',
                          '<li class="nav-item"><a href="/iletisim.html" class="nav-link" data-i18n="nav_contact">İletişim</a></li>')
content = content.replace('<a href="#iletisim" class="btn btn-primary nav-cta-btn" data-i18n="nav_cta">',
                          '<a href="/iletisim.html" class="btn btn-primary nav-cta-btn" data-i18n="nav_cta">')

# 2. Update Hamburger Navigation Drawer Links (#navDrawer)
content = content.replace('<a href="#canli-projeler">\n              <span class="drawer-icon">🚀</span>',
                          '<a href="/referanslar.html">\n              <span class="drawer-icon">🚀</span>')
content = content.replace('<a href="#kayan-referanslar">\n              <span class="drawer-icon">✨</span>',
                          '<a href="/referanslar.html#kayan-referanslar">\n              <span class="drawer-icon">✨</span>')
content = content.replace('<a href="#vakalar">\n              <span class="drawer-icon">📊</span>',
                          '<a href="/hakkimizda.html#vakalar">\n              <span class="drawer-icon">📊</span>')

content = content.replace('<a href="#yapay-zeka">\n              <span class="drawer-icon">🤖</span>',
                          '<a href="/yapay-zeka.html">\n              <span class="drawer-icon">🤖</span>')
content = content.replace('<a href="#paket-ecom">\n              <span class="drawer-icon">🛍️</span>',
                          '<a href="/paketler.html#paket-ecom">\n              <span class="drawer-icon">🛍️</span>')
content = content.replace('<a href="#paket-saha">\n              <span class="drawer-icon">💼</span>',
                          '<a href="/paketler.html#paket-saha">\n              <span class="drawer-icon">💼</span>')
content = content.replace('<a href="#paket-crm">\n              <span class="drawer-icon">💬</span>',
                          '<a href="/paketler.html#paket-crm">\n              <span class="drawer-icon">💬</span>')
content = content.replace('<a href="#paket-mvp">\n              <span class="drawer-icon">🚀</span>',
                          '<a href="/paketler.html#paket-mvp">\n              <span class="drawer-icon">🚀</span>')

content = content.replace('<a href="#hizmetler">\n              <span class="drawer-icon">📱</span>',
                          '<a href="/hizmetler.html">\n              <span class="drawer-icon">📱</span>')
content = content.replace('<a href="#hizmetler">\n              <span class="drawer-icon">💳</span>',
                          '<a href="/hizmetler.html#fintech">\n              <span class="drawer-icon">💳</span>')
content = content.replace('<a href="#hizmetler">\n              <span class="drawer-icon">📡</span>',
                          '<a href="/hizmetler.html#iot">\n              <span class="drawer-icon">📡</span>')
content = content.replace('<a href="#surec">\n              <span class="drawer-icon">⚙️</span>',
                          '<a href="/hizmetler.html#surec">\n              <span class="drawer-icon">⚙️</span>')

content = content.replace('<a href="#kurucu-deneyimi">\n              <span class="drawer-icon">🏛️</span>',
                          '<a href="/kurumsal-deneyim.html">\n              <span class="drawer-icon">🏛️</span>')
content = content.replace('<a href="#ceo">\n              <span class="drawer-icon">👤</span>',
                          '<a href="/hakkimizda.html">\n              <span class="drawer-icon">👤</span>')
content = content.replace('<a href="#karsilastirma">\n              <span class="drawer-icon">⚖️</span>',
                          '<a href="/hakkimizda.html#karsilastirma">\n              <span class="drawer-icon">⚖️</span>')
content = content.replace('<a href="#sss">\n              <span class="drawer-icon">❓</span>',
                          '<a href="/iletisim.html#sss">\n              <span class="drawer-icon">❓</span>')
content = content.replace('<a href="#iletisim">\n              <span class="drawer-icon">✉️</span>',
                          '<a href="/iletisim.html">\n              <span class="drawer-icon">✉️</span>')

# 3. Add Call-to-Action Banners linking each section to its dedicated page
# In Hizmetler section:
cta_hizmetler = '''      <!-- Hizmetler Dedicated Page CTA Banner -->
      <div style="margin-top: 36px; padding: 24px; background: rgba(6, 182, 212, 0.06); border: 1px solid rgba(6, 182, 212, 0.2); border-radius: 14px; text-align: center;">
        <p style="margin: 0 0 14px; font-size: 1rem; color: var(--text-secondary);">
          Swift, Kotlin, Next.js, IoT telemetrisi ve kurumsal kod denetim süreçlerimizin tam mimari detaylarını inceleyin.
        </p>
        <a href="/hizmetler.html" class="btn btn-secondary" style="font-weight: 700;">
          <span>⚙️</span> Tüm Hizmetlerimizi &amp; 4 Aşamalı Sürecimizi Ayrı Sayfada İncele →
        </a>
      </div>
    </div>
  </section>'''

content = content.replace('    </div>\n  </section>\n\n  <!-- ========================================================================\n       Yapay Zekâ (AI) & LLM Entegrasyonu',
                          f"{cta_hizmetler}\n\n  <!-- ========================================================================\n       Yapay Zekâ (AI) & LLM Entegrasyonu", 1)

# In Yapay Zeka section:
cta_ai = '''      <!-- Yapay Zeka Dedicated Page CTA Banner -->
      <div style="margin-top: 32px; text-align: center;">
        <a href="/yapay-zeka.html" class="btn btn-primary" style="font-weight: 700; padding: 12px 28px;">
          <span>🤖</span> Yapay Zekâ &amp; LLM Entegrasyonu Özel Sayfamıza Git →
        </a>
      </div>
    </div>
  </section>'''

content = content.replace('    </div>\n  </section>\n\n  <!-- ========================================================================\n       Turnkey Solution Packages',
                          f"{cta_ai}\n\n  <!-- ========================================================================\n       Turnkey Solution Packages", 1)

# In Paketler section:
cta_paketler = '''      <!-- Paketler Dedicated Page CTA Banner -->
      <div style="margin-top: 32px; text-align: center;">
        <a href="/paketler.html" class="btn btn-secondary" style="font-weight: 700; padding: 12px 28px;">
          <span>📦</span> Tüm Paket Kapsamlarını &amp; Şeffaf Teslimat Sürelerini Görün →
        </a>
      </div>
    </div>
  </section>'''

content = content.replace('    </div>\n  </section>\n\n  <!-- ========================================================================\n       Live Projects Showcase',
                          f"{cta_paketler}\n\n  <!-- ========================================================================\n       Live Projects Showcase", 1)

# In Canli Projeler section:
cta_canli_projeler = '''      <!-- Canli Projeler Dedicated Page CTA Banner -->
      <div style="margin-top: 40px; padding: 28px; background: rgba(6, 182, 212, 0.08); border: 1px solid rgba(6, 182, 212, 0.25); border-radius: 16px; text-align: center;">
        <h3 style="font-size: 1.35rem; margin-bottom: 8px; color: var(--text-heading);">🚀 Toplam 24+ Canlı Dijital Ürün ve SaaS Platformu</h3>
        <p style="color: var(--text-secondary); max-width: 680px; margin: 0 auto 18px; font-size: 0.95rem;">
          E-Ticaret, Yapay Zekâ, EdTech, FinTech ve IoT alanlarında geliştirdiğimiz tüm canlı referanslarımızı filtreleyin, domain linklerini inceleyin ve canlı sistemleri test edin.
        </p>
        <a href="/referanslar.html" class="btn btn-primary" style="font-weight: 700; padding: 12px 28px;">
          <span>🌐</span> Tüm 24+ Canlı Referansı Ayrı Sayfada Filtrele ve İncele →
        </a>
      </div>
    </div>
  </section>'''

content = content.replace('    </div>\n  </section>\n\n  <!-- ========================================================================\n       Corporate Systems & Engineering Contributions',
                          f"{cta_canli_projeler}\n\n  <!-- ========================================================================\n       Corporate Systems & Engineering Contributions", 1)

# In Kurucu Deneyimi section:
cta_kurucu = '''      <!-- Kurumsal Deneyim Dedicated Page CTA Banner -->
      <div style="margin-top: 36px; text-align: center;">
        <a href="/kurumsal-deneyim.html" class="btn btn-secondary" style="font-weight: 700; padding: 12px 28px;">
          <span>🏛️</span> 11Hopem Ekibinin Katkıda Bulunduğu Tüm 9 Kurumsal Sistemi İncele →
        </a>
      </div>
    </div>
  </section>'''

content = content.replace('    </div>\n  </section>\n\n  <!-- ========================================================================\n       Case Studies Section',
                          f"{cta_kurucu}\n\n  <!-- ========================================================================\n       Case Studies Section", 1)

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("Updated index.html successfully!")
