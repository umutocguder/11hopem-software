/**
 * 11Hopem (11hopem.com)
 * Core Interactive Scripts & Multi-Language (TR / EN / DE / ES / FR / AR) Engine
 * Dark / Light Mode System & Solution Drawer Navigation
 */

// Theme toggle marks: drawn at one stroke weight, never a unicode glyph.
const THEME_ICON_LIGHT = '<svg class="icon" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.4M12 19v2.4M4.3 4.3l1.7 1.7M18 18l1.7 1.7M2.6 12h2.4M19 12h2.4M4.3 19.7L6 18M18 6l1.7-1.7"/></svg>';
const THEME_ICON_DARK = '<svg class="icon" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.2 14.3A8.4 8.4 0 0 1 9.7 3.8a8.4 8.4 0 1 0 10.5 10.5z"/></svg>';

document.addEventListener('DOMContentLoaded', () => {
  // ========================================================================
  // 1. Theme Management (Dark / Light Mode)
  // ========================================================================
  const THEME_STORAGE_KEY = '11hopem_theme';

  function initTheme() {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme === 'light' || savedTheme === 'dark') {
      applyTheme(savedTheme, false);
    } else {
      // Default: dark theme
      applyTheme('dark', false);
    }
  }

  function applyTheme(theme, save = true) {
    document.documentElement.setAttribute('data-theme', theme);
    if (save) {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    }
    // Update theme toggle buttons (Sun for dark mode, Moon for light mode)
    document.querySelectorAll('.theme-toggle-btn').forEach(btn => {
      btn.innerHTML = theme === 'light' ? THEME_ICON_DARK : THEME_ICON_LIGHT;
      const label = theme === 'light' ? 'Koyu Moda Geç (Dark Mode)' : 'Açık Moda Geç (Light Mode)';
      btn.setAttribute('aria-label', label);
      btn.setAttribute('title', label);
    });
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'light' ? 'dark' : 'light';
    applyTheme(next, true);
  }

  initTheme();

  document.querySelectorAll('.theme-toggle-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      toggleTheme();
    });
  });

  // ========================================================================
  // 2. Language State & Detection Engine (TR / EN / DE / ES / FR / AR)
  // ========================================================================
  const SUPPORTED_LANGS = ['tr', 'en', 'de', 'es', 'fr', 'ar'];
  let currentLang = 'tr';

  function detectPreferredLanguage() {
    // Priority 1: User's saved preference
    const saved = localStorage.getItem('11hopem_lang');
    if (saved && SUPPORTED_LANGS.includes(saved)) return saved;

    // Priority 2: URL parameter e.g. ?lang=de or ?lang=tr
    const urlParams = new URLSearchParams(window.location.search);
    const urlLang = urlParams.get('lang');
    if (urlLang && SUPPORTED_LANGS.includes(urlLang)) return urlLang;

    // Priority 3: Browser language & Timezone heuristic
    const navLangs = navigator.languages || [navigator.language || navigator.userLanguage || ''];
    for (const nl of navLangs) {
      const code = (nl || '').toLowerCase().slice(0, 2);
      if (SUPPORTED_LANGS.includes(code)) return code;
    }

    const timeZone = (Intl.DateTimeFormat().resolvedOptions().timeZone || '').toLowerCase();
    if (timeZone.includes('istanbul')) {
      return 'tr';
    }

    // Default to Turkish for national or English for global
    return 'tr';
  }

  // Initialize Language (Privacy-First: Browser preferences & local timezone, no third-party IP tracking)
  function setLanguage(lang, saveToStorage = true) {
    if (!window.I18N_TRANSLATIONS || !window.I18N_TRANSLATIONS[lang]) return;
    currentLang = lang;

    if (saveToStorage) {
      localStorage.setItem('11hopem_lang', lang);
    }

    // 1. Update HTML tag and RTL direction
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';

    // 2. Update Page Title and Meta Description ONLY on homepage so subpages preserve their own SEO metadata
    const dict = window.I18N_TRANSLATIONS[lang];
    const pathname = window.location.pathname || '/';
    const isHomePage = pathname === '/' || pathname.endsWith('/index.html');
    if (isHomePage) {
      if (dict.meta_title) document.title = dict.meta_title;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && dict.meta_desc) metaDesc.setAttribute('content', dict.meta_desc);
    }

    // 3. Update Elements with data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        if (dict[key].includes('<') || dict[key].includes('&')) {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    // 4. Update Elements with data-i18n-placeholder
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    // 5. Update Switcher Buttons active state
    document.querySelectorAll('.lang-btn, .lang-pill-btn').forEach(btn => {
      if (btn.getAttribute('data-lang') === lang) {
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
      } else {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
      }
    });

    // 6. Notify dynamic widgets (e.g. Project Estimator)
    window.dispatchEvent(new CustomEvent('11hopem:langchange', { detail: { lang, dict } }));
  }

  // Initialize Language
  const initialLang = detectPreferredLanguage();
  setLanguage(initialLang, false);

  // Attach language switcher listeners
  document.querySelectorAll('.lang-btn, .lang-pill-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetLang = btn.getAttribute('data-lang');
      if (targetLang && targetLang !== currentLang) {
        setLanguage(targetLang, true);
      }
    });
  });

  // ========================================================================
  // 3. Header Scroll State
  // ========================================================================
  const header = document.querySelector('.header, .navbar');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  // ========================================================================
  // 4. Hamburger Navigation Drawer & Mobile Menu
  // ========================================================================
  const navDrawer = document.getElementById('navDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const drawerToggleBtns = document.querySelectorAll('.drawer-toggle-btn, #drawerToggleBtn, .mobile-toggle');
  const drawerCloseBtns = document.querySelectorAll('.drawer-close-btn, #drawerCloseBtn');

  function openDrawer() {
    if (navDrawer && drawerBackdrop) {
      navDrawer.classList.add('open');
      drawerBackdrop.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeDrawer() {
    if (navDrawer && drawerBackdrop) {
      navDrawer.classList.remove('open');
      drawerBackdrop.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  drawerToggleBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openDrawer();
    });
  });

  drawerCloseBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      closeDrawer();
    });
  });

  if (drawerBackdrop) {
    drawerBackdrop.addEventListener('click', closeDrawer);
  }

  // Close drawer on ESC key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navDrawer && navDrawer.classList.contains('open')) {
      closeDrawer();
    }
  });

  // Close drawer when any internal navigation link is clicked
  if (navDrawer) {
    navDrawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        closeDrawer();
      });
    });
  }

  // ========================================================================
  // 4. Modal Management (KVKK, Privacy, Cookies, Terms, Impressum)
  // ========================================================================
  const modalOverlay = document.getElementById('legalModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.querySelector('.modal-close-btn');
  const modalDismiss = document.getElementById('modalDismiss');

  const legalContents = {
    tr: {
      kvkk: {
        title: '6698 Sayılı KVKK Aydınlatma Metni',
        content: `
          <h4>Veri Sorumlusu: 11Hopem</h4>
          <p>11Hopem (“11 Hopem”) olarak, 6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) kapsamında veri sorumlusu sıfatıyla; kişisel verilerinizi hukuka ve dürüstlük kurallarına uygun olarak işlemekteyiz.</p>
          <h4>İşlenen Veriler</h4>
          <p>İletişim ve teklif formları vasıtasıyla paylaştığınız Ad, Soyad, E-posta, Telefon, Şirket adı ve proje açıklaması bilgileri, tarafınıza yazılım hizmeti ve teklif sunulması amacıyla işlenir.</p>
          <h4>Haklarınız</h4>
          <p>KVKK'nın 11. maddesi uyarınca verilerinizin işlenip işlenmediğini öğrenme, düzeltme, silinmesini talep etme haklarına sahipsiniz. Taleplerinizi <strong>umutocgdr@gmail.com</strong> adresine iletebilirsiniz.</p>
          <p><a href="/legal/data-protection.html" target="_blank" rel="noopener noreferrer" style="color:var(--stamp); text-decoration:underline;">Tam Metni Ayrı Sayfada Aç</a></p>
        `
      },
      privacy: {
        title: 'Gizlilik ve Güvenlik Politikası',
        content: `
          <h4>Veri Gizliliği Taahhüdümüz</h4>
          <p>11Hopem, 11hopem.com kullanıcılarının ve iş ortaklarının gizliliğine mutlak saygı duyar. Verileriniz endüstri standardı 256-bit SSL/TLS şifreleme ile güvence altına alınır.</p>
          <h4>Proje ve Fikri Mülkiyet Gizliliği</h4>
          <p>Müşterilerimizle imzaladığımız Gizlilik Sözleşmesi (NDA) çerçevesinde; kaynak kodlar, iş mantığı, API anahtarları ve stratejik veriler %100 gizlilik prensibiyle izole sunucularda saklanır.</p>
          <p><a href="/legal/privacy-policy.html" target="_blank" rel="noopener noreferrer" style="color:var(--stamp); text-decoration:underline;">Tam Metni Ayrı Sayfada Aç</a></p>
        `
      },
      cookie: {
        title: 'Çerez (Cookie) Politikası',
        content: `
          <h4>Çerezlerin Kullanımı</h4>
          <p>11hopem.com web sitemizde; sitenin düzgün çalışması için zorunlu teknik çerezler ve kullanıcı deneyimini iyileştirmeye yönelik anonim analitik çerezler kullanılmaktadır.</p>
          <h4>Çerez Yönetimi</h4>
          <p>Tarayıcınızın ayarlarından veya aşağıdaki çerez tercih bildiriminden dilediğiniz zaman çerez ayarlarınızı değiştirebilirsiniz.</p>
          <p><a href="/legal/cookie-policy.html" target="_blank" rel="noopener noreferrer" style="color:var(--stamp); text-decoration:underline;">Tam Metni Ayrı Sayfada Aç</a></p>
        `
      },
      terms: {
        title: 'Hizmet ve Kullanım Koşulları',
        content: `
          <h4>11Hopem Kullanım Şartları</h4>
          <p>11hopem.com web sitesini ziyaret eden tüm kullanıcılar sitenin telif hakları, kullanım kuralları ve güvenlik standartlarına uymayı kabul eder.</p>
          <h4>Fikri Mülkiyet</h4>
          <p>Sitede yer alan tüm tasarımlar, logo, marka ismi ve teknik içerikler 11Hopem'e aittir.</p>
          <p><a href="/legal/terms-of-service.html" target="_blank" rel="noopener noreferrer" style="color:var(--stamp); text-decoration:underline;">Tam Metni Ayrı Sayfada Aç</a></p>
        `
      },
      kunye: {
        title: 'Şirket Künyesi ve Yasal Bilgiler',
        content: `
          <h4>11Hopem</h4>
          <p><strong>Yönetim &amp; Mimari:</strong> 11Hopem Mühendislik Ekibi</p>
          <p><strong>Faaliyet (NACE 62.01):</strong> Bilgisayar Programlama, Mobil &amp; Web Platformları, FinTech, IoT Sistemleri</p>
          <p><strong>Merkez:</strong> Ankara, Türkiye</p>
          <p><strong>Resmi Web Sitesi:</strong> https://11hopem.com</p>
          <p><strong>E-posta:</strong> umutocgdr@gmail.com</p>
          <p><strong>Telefon:</strong> +90 (507) 490 26 05</p>
          <p><a href="/legal/company-info.html" target="_blank" rel="noopener noreferrer" style="color:var(--stamp); text-decoration:underline;">Tam Künye Sayfasını Aç</a></p>
        `
      }
    },
    en: {
      kvkk: {
        title: 'KVKK & GDPR Compliance Statement',
        content: `
          <h4>Data Controller: 11Hopem</h4>
          <p>11Hopem (“11 Hopem”) acts as Data Controller under Turkish Data Protection Law No. 6698 (KVKK) and the General Data Protection Regulation (GDPR). We process personal data lawfully and transparently.</p>
          <h4>Processed Data</h4>
          <p>Data provided via quotation forms (Name, Email, Phone, Company, Project Details) is processed solely to assess engineering feasibility and deliver software development proposals.</p>
          <h4>Your Rights</h4>
          <p>You retain full rights to query, correct, or request deletion of your records anytime. Direct requests to <strong>umutocgdr@gmail.com</strong>.</p>
          <p><a href="/legal/data-protection.html" target="_blank" rel="noopener noreferrer" style="color:var(--stamp); text-decoration:underline;">Open Full Document in New Page</a></p>
        `
      },
      privacy: {
        title: 'Privacy & Security Policy',
        content: `
          <h4>Our Privacy Commitment</h4>
          <p>11Hopem strictly protects client and partner privacy. All web traffic is encrypted with industry-standard 256-bit SSL/TLS protocols.</p>
          <h4>Source Code & Intellectual Property Confidentiality</h4>
          <p>Under our Non-Disclosure Agreement (NDA), client source code, business architectures, and API secrets are stored with 100% confidentiality on isolated environments.</p>
          <p><a href="/legal/privacy-policy.html" target="_blank" rel="noopener noreferrer" style="color:var(--stamp); text-decoration:underline;">Open Full Document in New Page</a></p>
        `
      },
      cookie: {
        title: 'Cookie & Tracking Policy',
        content: `
          <h4>Use of Cookies</h4>
          <p>11hopem.com uses necessary technical cookies for site operation and anonymous analytical cookies to continuously improve system responsiveness.</p>
          <h4>Cookie Preferences</h4>
          <p>You can modify your cookie settings anytime through your web browser preferences.</p>
          <p><a href="/legal/cookie-policy.html" target="_blank" rel="noopener noreferrer" style="color:var(--stamp); text-decoration:underline;">Open Full Document in New Page</a></p>
        `
      },
      terms: {
        title: 'Terms of Service & Usage',
        content: `
          <h4>11Hopem Terms of Use</h4>
          <p>All visitors to 11hopem.com agree to comply with our copyright terms, ethical guidelines, and system security standards.</p>
          <h4>Intellectual Property</h4>
          <p>All designs, code architectures, logo assets, and technical documentation are proprietary to 11Hopem.</p>
          <p><a href="/legal/terms-of-service.html" target="_blank" rel="noopener noreferrer" style="color:var(--stamp); text-decoration:underline;">Open Full Document in New Page</a></p>
        `
      },
      kunye: {
        title: 'Corporate Imprint & Legal Information',
        content: `
          <h4>11Hopem</h4>
          <p><strong>Engineering Leadership:</strong> 11Hopem Architecture Team</p>
          <p><strong>Activity (NACE 62.01):</strong> Computer Programming, Mobile &amp; Web Platforms, FinTech, IoT Systems</p>
          <p><strong>Headquarters:</strong> Ankara, Turkey</p>
          <p><strong>Official Website:</strong> https://11hopem.com</p>
          <p><strong>Email:</strong> umutocgdr@gmail.com</p>
          <p><strong>Phone:</strong> +90 (507) 490 26 05</p>
          <p><a href="/legal/company-info.html" target="_blank" rel="noopener noreferrer" style="color:var(--stamp); text-decoration:underline;">Open Full Imprint Page</a></p>
        `
      }
    }
  };

  function openLegalModal(type) {
    const langDict = legalContents[currentLang] || legalContents.tr;
    if (langDict[type] && modalOverlay) {
      modalTitle.textContent = langDict[type].title;
      modalBody.innerHTML = langDict[type].content;
      modalOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeLegalModal() {
    if (modalOverlay) {
      modalOverlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  // Delegated click handler so language switches never detach legal modal triggers
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest ? e.target.closest('[data-legal-trigger]') : null;
    if (trigger && modalOverlay) {
      e.preventDefault();
      const type = trigger.getAttribute('data-legal-trigger');
      openLegalModal(type);
    }
  });

  if (modalClose) modalClose.addEventListener('click', closeLegalModal);
  if (modalDismiss) modalDismiss.addEventListener('click', closeLegalModal);
  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeLegalModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('active')) {
      closeLegalModal();
    }
  });

  // ========================================================================
  // 5. Cookie Consent Banner
  // ========================================================================
  const cookieBanner = document.getElementById('cookieBanner');
  const cookieAccept = document.getElementById('cookieAcceptBtn') || document.getElementById('cookieAccept');
  const cookieDecline = document.getElementById('cookieDeclineBtn') || document.getElementById('cookieDecline');

  if (cookieBanner) {
    const cookieConsent = localStorage.getItem('11hopem_cookie_consent');
    if (!cookieConsent) {
      setTimeout(() => {
        cookieBanner.classList.add('active');
      }, 1200);
    }

    if (cookieAccept) {
      cookieAccept.addEventListener('click', () => {
        localStorage.setItem('11hopem_cookie_consent', 'accepted');
        cookieBanner.classList.remove('active');
      });
    }

    if (cookieDecline) {
      cookieDecline.addEventListener('click', () => {
        localStorage.setItem('11hopem_cookie_consent', 'declined');
        cookieBanner.classList.remove('active');
      });
    }
  }

  // Helper: Secure HTML escape to prevent DOM XSS
  function escapeHTML(str) {
    if (!str) return '';
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  // ========================================================================
  // 6. Contact & Quote Form Handling
  // ========================================================================
  const contactForm = document.getElementById('projectQuoteForm');
  const formFeedback = document.getElementById('formFeedback');
  const sendWhatsAppBtn = document.getElementById('sendWhatsAppBtn');

  if (contactForm) {
    // Restore prefilled scope from estimator when navigated from another page (e.g. packages.html -> contact.html)
    try {
      const prefillRaw = sessionStorage.getItem('11hopem_estimator_prefill');
      if (prefillRaw) {
        const prefill = JSON.parse(prefillRaw);
        const formMsgEl = document.getElementById('formMessage');
        const formSvcEl = document.getElementById('formService');
        if (formMsgEl && prefill.msg) formMsgEl.value = String(prefill.msg).slice(0, 1000);
        if (formSvcEl && prefill.service) formSvcEl.value = String(prefill.service);
        sessionStorage.removeItem('11hopem_estimator_prefill');
      }
    } catch {}

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Security Check: Anti-Spam Bot Honeypot
      const honeypot = document.getElementById('formHoneypot');
      if (honeypot && honeypot.value.trim() !== '') {
        console.warn('Bot detection: submission blocked.');
        return;
      }

      const name = document.getElementById('formName').value.trim();
      const email = document.getElementById('formEmail').value.trim();
      const phone = document.getElementById('formPhone').value.trim();
      const company = document.getElementById('formCompany').value.trim();
      const service = document.getElementById('formService').value;
      const budget = document.getElementById('formBudget').value;
      const message = document.getElementById('formMessage').value.trim();
      const kvkkConsent = document.getElementById('formKvkkConsent');

      // Basic field checks
      if (!name || !email || !message) {
        alert(currentLang === 'tr' 
          ? 'Lütfen zorunlu alanları (Ad Soyad, E-posta, Proje Özeti) eksiksiz doldurunuz.' 
          : 'Please complete the required fields (Full Name, Email, Project Details).');
        return;
      }

      // Legal Check: Active Consent
      if (kvkkConsent && !kvkkConsent.checked) {
        alert(currentLang === 'tr'
          ? 'Lütfen devam etmeden önce KVKK Aydınlatma Metni ve Gizlilik Politikasını onaylayınız.'
          : 'Please accept the KVKK / Privacy Policy consent before proceeding.');
        return;
      }

      // Security Check: Email Format Validation (RFC 5322 regex)
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (!emailRegex.test(email)) {
        alert(currentLang === 'tr'
          ? 'Lütfen geçerli bir kurumsal e-posta adresi giriniz.'
          : 'Please enter a valid corporate email address.');
        return;
      }

      // Safe HTML-escaped output (Prevents Stored & Reflected DOM XSS)
      const safeName = escapeHTML(name);
      const safeEmail = escapeHTML(email);

      if (currentLang === 'tr') {
        formFeedback.innerHTML = `
          <strong>Talebiniz Başarıyla Alındı!</strong><br>
          Sayın ${safeName}, 11Hopem mühendislik ekibimiz talebinizi inceleyip <strong>${safeEmail}</strong> adresiniz üzerinden en geç 24 saat içerisinde sizinle irtibata geçecektir.
        `;
      } else {
        formFeedback.innerHTML = `
          <strong>Request Successfully Received!</strong><br>
          Dear ${safeName}, our engineering team at 11Hopem will review your requirements and get back to you at <strong>${safeEmail}</strong> within 24 hours.
        `;
      }
      formFeedback.className = 'form-feedback success';
      contactForm.reset();

      // Form scroll into feedback view
      formFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  if (sendWhatsAppBtn) {
    sendWhatsAppBtn.addEventListener('click', () => {
      const name = document.getElementById('formName') ? document.getElementById('formName').value.trim() : '';
      const service = document.getElementById('formService') ? document.getElementById('formService').value : '';
      let text = '';
      if (currentLang === 'tr') {
        text = encodeURIComponent(
          `Merhaba 11Hopem, ${name ? `Ben ${name}. ` : ''}11hopem.com üzerinden yazılım hizmeti ${service ? `(${service}) ` : ''}için iletişime geçmek istiyorum.`
        );
      } else {
        text = encodeURIComponent(
          `Hello 11Hopem Team, ${name ? `I am ${name}. ` : ''}I would like to get in touch regarding software services ${service ? `(${service}) ` : ''}via 11hopem.com.`
        );
      }
      window.open(`https://wa.me/905074902605?text=${text}`, '_blank', 'noopener,noreferrer');
    });
  }

  // ========================================================================
  // 7. FAQ Accordion Handling
  // ========================================================================
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        faqItems.forEach(i => i.classList.remove('active'));
        if (!isActive) {
          item.classList.add('active');
        }
      });
    }
  });

  // ========================================================================
  // 8. Scoped Tab Filtering for Portfolio & References
  // ========================================================================
  document.querySelectorAll('.portfolio-tabs').forEach(tabContainer => {
    const parentSection = tabContainer.closest('section');
    if (!parentSection) return;
    const tabs = tabContainer.querySelectorAll('.portfolio-tab-btn');
    const cards = parentSection.querySelectorAll('.ref-project-card, .live-project-card');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const filter = tab.getAttribute('data-filter');
        cards.forEach(card => {
          if (filter === 'all' || card.getAttribute('data-category') === filter) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  });

  // ========================================================================
  // 10. "Sizi Arayalım" Callback Modal Logic
  // ========================================================================
  const callbackModal = document.getElementById('callbackModal');
  const callbackCloseBtn = document.querySelector('.callback-close-btn');
  const callbackForm = document.getElementById('callbackForm');
  const callbackPackageSelect = document.getElementById('cbPackage');

  function openCallbackModal(selectedPackage = '') {
    if (!callbackModal) return;
    // Restore callback form if a previous submission showed the confirmation panel
    const prevConfirmation = callbackModal.querySelector('#cbSuccessPanel');
    if (prevConfirmation) prevConfirmation.remove();
    if (callbackForm) callbackForm.style.display = '';
    if (selectedPackage && callbackPackageSelect) {
      callbackPackageSelect.value = selectedPackage;
    }
    callbackModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    const firstInput = document.getElementById('cbName');
    if (firstInput) setTimeout(() => firstInput.focus(), 100);
  }

  function closeCallbackModal() {
    if (!callbackModal) return;
    callbackModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.callback-trigger').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const pkg = btn.getAttribute('data-package') || '';
      openCallbackModal(pkg);
    });
  });

  if (callbackCloseBtn) {
    callbackCloseBtn.addEventListener('click', closeCallbackModal);
  }

  if (callbackModal) {
    callbackModal.addEventListener('click', (e) => {
      if (e.target === callbackModal) closeCallbackModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && callbackModal && callbackModal.classList.contains('active')) {
      closeCallbackModal();
    }
  });

  if (callbackForm) {
    callbackForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('cbName') ? document.getElementById('cbName').value.trim() : '';
      const phone = document.getElementById('cbPhone') ? document.getElementById('cbPhone').value.trim() : '';
      const pkg = callbackPackageSelect ? callbackPackageSelect.value : '';
      const note = document.getElementById('cbNote') ? document.getElementById('cbNote').value.trim() : '';

      const safeName = escapeHTML(name);
      const safePhone = escapeHTML(phone);

      const packageNames = {
        'ecom': 'Butik E-Ticaret & Dinamik Vitrin',
        'b2b': 'Kurumsal Saha Satış & B2B Sipariş',
        'crm': 'WhatsApp CRM & Müşteri Takip',
        'mvp': 'Özel SaaS & Yapay Zekâ MVP',
        'ai': 'Yapay Zekâ (AI) & LLM Entegrasyonu',
        'mobile': 'Mobil Uygulama (iOS & Android)',
        'other': 'Diğer / Danışmanlık'
      };
      const pkgName = packageNames[pkg] || pkg || 'Genel Yazılım Hizmeti';

      let waText = '';
      if (currentLang === 'tr') {
        waText = encodeURIComponent(
          `Merhaba 11Hopem Ekibi,\nBen ${name} (${phone}).\n11hopem.com üzerinden "Sizi Arayalım" talebi bıraktım.\nİlgilendiğim Çözüm: ${pkgName}.${note ? `\nNot: ${note}` : ''}`
        );
      } else {
        waText = encodeURIComponent(
          `Hello 11Hopem Team,\nI am ${name} (${phone}).\nI requested a callback via 11hopem.com.\nSelected Solution: ${pkgName}.${note ? `\nNote: ${note}` : ''}`
        );
      }

      const modalBody = callbackModal.querySelector('.modal-body');
      if (modalBody) {
        callbackForm.style.display = 'none';
        callbackForm.reset();
        const existingPanel = modalBody.querySelector('#cbSuccessPanel');
        if (existingPanel) existingPanel.remove();

        const panel = document.createElement('div');
        panel.id = 'cbSuccessPanel';
        panel.style.cssText = 'text-align: center; padding: 24px 0;';
        panel.innerHTML = `
          <h3 style="color: var(--ink); margin-bottom: 8px;">${currentLang === 'tr' ? 'Talebiniz Alındı!' : 'Request Received!'}</h3>
          <p style="color: var(--text-muted); font-size: 0.95rem; line-height: 1.6; margin-bottom: 20px;">
            ${currentLang === 'tr'
              ? `Sayın <strong>${safeName}</strong>, numaranız (<strong>${safePhone}</strong>) 11Hopem mühendislik ekibimize iletildi. 15 dakika içinde aranacaksınız.`
              : `Dear <strong>${safeName}</strong>, your callback request (<strong>${safePhone}</strong>) has been routed to 11Hopem engineering team. We will call you shortly.`}
          </p>
          <a href="https://wa.me/905074902605?text=${waText}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp" style="width: 100%; justify-content: center;">
            ${currentLang === 'tr' ? 'WhatsApp ile Hemen Konuş' : 'Continue on WhatsApp'}
          </a>
          <div style="margin-top: 14px;">
            <button type="button" class="btn btn-secondary" id="cbDoneBtn" style="padding: 8px 20px; font-size: 0.85rem;">
              ${currentLang === 'tr' ? 'Kapat' : 'Close'}
            </button>
          </div>
        `;
        modalBody.appendChild(panel);
        const doneBtn = document.getElementById('cbDoneBtn');
        if (doneBtn) doneBtn.addEventListener('click', closeCallbackModal);
      }

      setTimeout(() => {
        window.open(`https://wa.me/905074902605?text=${waText}`, '_blank', 'noopener,noreferrer');
      }, 400);
    });
  }

  // ========================================================================
  // 11. Mobile Navigation Dropdown Toggle
  // ========================================================================
  document.querySelectorAll('.nav-item.has-dropdown > .dropdown-toggle').forEach(toggle => {
    toggle.addEventListener('click', (e) => {
      if (window.innerWidth <= 1024) {
        e.preventDefault();
        const parent = toggle.closest('.nav-item.has-dropdown');
        if (parent) {
          parent.classList.toggle('active');
        }
      }
    });
  });

  // ========================================================================
  // 12. Smooth Scroll for Anchor Tags
  // ========================================================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '') return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 90;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ========================================================================
  // 13. Interactive Project Scope & Timeline Estimator
  // ========================================================================
  function initProjectEstimator() {
    const estimator = document.getElementById('hesaplayici');
    if (!estimator) return;

    let selectedType = 'mobile';
    let selectedModules = new Set(['pos', 'ai']);
    let selectedMode = 'mvp';

    function getEstDict() {
      return (window.I18N_TRANSLATIONS && window.I18N_TRANSLATIONS[currentLang]) || (window.I18N_TRANSLATIONS && window.I18N_TRANSLATIONS.tr) || {};
    }

    function getLocalizedMaps() {
      const d = getEstDict();
      const isTr = currentLang === 'tr';
      return {
        typeNames: {
          mobile: d.est_type_mobile || (isTr ? 'Mobil Uygulama (iOS & Android)' : 'Mobile App (iOS & Android)'),
          ecom: isTr ? 'E-Ticaret & Satış Vitrini' : 'E-Commerce & Sales Storefront',
          saas: d.est_type_saas || (isTr ? 'Kurumsal SaaS & Web Portalı' : 'Enterprise SaaS & Web Portal'),
          ai: d.est_type_ai || (isTr ? 'Yapay Zekâ (RAG & Ajan)' : 'Artificial Intelligence (RAG & Agent)'),
          iot: d.est_type_iot || (isTr ? 'IoT & Donanım Telemetrisi' : 'IoT & Hardware Telemetry')
        },
        moduleNames: {
          pos: d.est_mod_pos || (isTr ? 'Sanal POS & Ödeme' : 'Virtual POS & Payments'),
          ai: d.est_mod_ai || (isTr ? 'AI Akıllı Asistan' : 'AI Smart Assistant'),
          wa: d.est_mod_wa || (isTr ? 'WhatsApp/SMS Motoru' : 'WhatsApp/SMS Engine'),
          i18n: d.est_mod_i18n || (isTr ? 'Çoklu Dil & Para Birimi' : 'Multi-Language & Currency'),
          sec: d.est_mod_sec || (isTr ? 'Biyometri / KYC Doğrulama' : 'Biometrics / KYC Verification'),
          gps: d.est_mod_gps || (isTr ? 'Canlı Telemetri / GPS' : 'Live Telemetry / GPS')
        },
        modeNames: {
          mvp: d.est_mode_mvp || (isTr ? 'Hızlı MVP (3-4 Hafta)' : 'Rapid Live MVP (3-4 Weeks)'),
          full: d.est_mode_full || (isTr ? 'Tam Ölçekli Ürün (6-8 Hafta)' : 'Full-Scale Product (6-8 Weeks)'),
          retainer: d.est_mode_retainer || (isTr ? 'Sürekli Mimar Sprinti' : 'Dedicated Architect Sprint')
        },
        weeksUnit: d.est_weeks_unit || (isTr ? 'Hafta' : 'Weeks'),
        monthlySprint: d.est_monthly_sprint || (isTr ? 'Aylık Sprint' : 'Monthly Sprint'),
        baseInfra: d.est_base_infra || (isTr ? 'Temel Altyapı' : 'Core Infrastructure'),
        spec1: d.est_spec_1 || (isTr ? '11Hopem Kıdemli Sistem Mimarları liderliğinde kodlama' : 'Direct coding led by 11Hopem Senior System Architects'),
        spec2: d.est_spec_2 || (isTr ? '%100 Kaynak kod ve fikri mülkiyet teslimi (Vendor lock-in yok)' : '100% Source code & IP ownership (Zero vendor lock-in)'),
        spec3Prefix: d.est_spec_3_prefix || (isTr ? 'Seçilen Modüller:' : 'Selected Modules:'),
        spec4: d.est_spec_4 || (isTr ? '30 gün kesintisiz canlı sonrası hata garantisi' : '30-day uninterrupted post-launch bug warranty')
      };
    }

    function recalculate() {
      const maps = getLocalizedMaps();
      // Calculate weeks
      let baseWeeksMin = 3;
      let baseWeeksMax = 4;

      if (selectedType === 'mobile' || selectedType === 'iot') {
        baseWeeksMin += 1;
        baseWeeksMax += 1;
      } else if (selectedType === 'saas' || selectedType === 'ai') {
        baseWeeksMin += 1;
        baseWeeksMax += 2;
      }

      // Add for modules
      const modCount = selectedModules.size;
      if (modCount > 3) {
        baseWeeksMin += 1;
        baseWeeksMax += 2;
      } else if (modCount > 1) {
        baseWeeksMax += 1;
      }

      if (selectedMode === 'full') {
        baseWeeksMin += 2;
        baseWeeksMax += 3;
      } else if (selectedMode === 'retainer') {
        baseWeeksMin = 4;
        baseWeeksMax = 12;
      }

      const timelineEl = document.getElementById('estimatorTimelineOutput');
      if (timelineEl) {
        if (selectedMode === 'retainer') {
          timelineEl.textContent = maps.monthlySprint;
        } else {
          timelineEl.textContent = baseWeeksMin + ' - ' + baseWeeksMax + ' ' + maps.weeksUnit;
        }
      }

      // Update deliverables list
      const specList = document.getElementById('estimatorSpecList');
      if (specList) {
        const checkSvg = '<svg class="icon icon-check" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 12.5l5 5 10-11"/></svg>';
        const safeModules = Array.from(selectedModules)
          .map(m => maps.moduleNames[m])
          .filter(Boolean)
          .map(escapeHTML)
          .join(', ') || maps.baseInfra;
        const items = [
          maps.spec1,
          maps.spec2,
          maps.spec3Prefix + ' ' + safeModules,
          maps.spec4
        ];
        specList.innerHTML = items.map(t => '<li class="estimator-spec-item">' + checkSvg + '<span>' + t + '</span></li>').join('');
      }
    }

    window.addEventListener('11hopem:langchange', recalculate);

    // Bind Type Buttons
    estimator.querySelectorAll('.estimator-type-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        estimator.querySelectorAll('.estimator-type-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedType = btn.dataset.type || 'mobile';
        recalculate();
      });
    });

    // Bind Module Buttons (Multi-select)
    estimator.querySelectorAll('.estimator-mod-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const mod = btn.dataset.mod;
        if (selectedModules.has(mod)) {
          selectedModules.delete(mod);
          btn.classList.remove('active');
        } else {
          selectedModules.add(mod);
          btn.classList.add('active');
        }
        recalculate();
      });
    });

    // Bind Mode Buttons
    estimator.querySelectorAll('.estimator-mode-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        estimator.querySelectorAll('.estimator-mode-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedMode = btn.dataset.mode || 'mvp';
        recalculate();
      });
    });

    // CTA Trigger
    const ctaBtn = document.getElementById('estimatorCtaBtn');
    if (ctaBtn) {
      ctaBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const maps = getLocalizedMaps();
        const modText = Array.from(selectedModules).map(m => maps.moduleNames[m]).filter(Boolean).join(', ') || maps.baseInfra;
        const msg = currentLang === 'tr'
          ? '[Simülatör Teklifi]: ' + maps.typeNames[selectedType] + ' (' + maps.modeNames[selectedMode] + ') talep ediyorum. Seçilen modüller: ' + modText + '.'
          : '[Architecture Estimate]: Requesting ' + maps.typeNames[selectedType] + ' (' + maps.modeNames[selectedMode] + '). Selected modules: ' + modText + '.';
        let mappedService = '';
        if (selectedType === 'mobile') mappedService = 'mobile';
        else if (selectedType === 'ai') mappedService = 'ai';
        else if (selectedType === 'ecom') mappedService = 'web';
        else if (selectedType === 'iot') mappedService = 'iot';

        const contactSec = document.getElementById('iletisim');
        if (contactSec) {
          const formMsg = document.getElementById('formMessage');
          const formSvc = document.getElementById('formService');
          if (formMsg) formMsg.value = msg;
          if (formSvc && mappedService) formSvc.value = mappedService;
          contactSec.scrollIntoView({ behavior: 'smooth' });
        } else {
          try {
            sessionStorage.setItem('11hopem_estimator_prefill', JSON.stringify({ msg, service: mappedService }));
          } catch {}
          window.location.href = '/contact.html#iletisim';
        }
      });
    }

    recalculate();
  }

  // ========================================================================
  // 14. Interactive FAQ Category Filter & Live Search
  // ========================================================================
  function initFaqInteractive() {
    const faqSection = document.getElementById('sss');
    if (!faqSection) return;

    const filterBtns = faqSection.querySelectorAll('.faq-pill-btn');
    const searchInput = faqSection.querySelector('#faqSearchInput');
    const faqItems = faqSection.querySelectorAll('.faq-item');

    let currentFilter = 'all';
    let searchQuery = '';

    function applyFaqFilter() {
      faqItems.forEach(item => {
        const cat = item.dataset.category || 'all';
        const questionText = (item.querySelector('.faq-question') ? item.querySelector('.faq-question').innerText : '').toLowerCase();
        const answerText = (item.querySelector('.faq-answer') ? item.querySelector('.faq-answer').innerText : '').toLowerCase();

        const matchesCat = currentFilter === 'all' || cat === currentFilter;
        const matchesSearch = searchQuery === '' || questionText.includes(searchQuery) || answerText.includes(searchQuery);

        if (matchesCat && matchesSearch) {
          item.style.display = '';
        } else {
          item.style.display = 'none';
        }
      });
    }

    filterBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter || 'all';
        applyFaqFilter();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = (e.target.value || '').trim().toLowerCase();
        applyFaqFilter();
      });
    }
  }

  initProjectEstimator();
  initFaqInteractive();

});
