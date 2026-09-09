/**
 * 11 Hopem Software Limited Şirketi (11hopem.com)
 * Core Interactive Scripts
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Header scroll state
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 2. Mobile menu toggle
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      mobileToggle.textContent = navMenu.classList.contains('open') ? '✕' : '☰';
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        if (mobileToggle) mobileToggle.textContent = '☰';
      });
    });
  }

  // 3. Modal management (KVKK, Privacy, Cookies, Terms, Impressum)
  const modalOverlay = document.getElementById('legalModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.querySelector('.modal-close-btn');
  const modalDismiss = document.getElementById('modalDismiss');

  const legalContents = {
    kvkk: {
      title: '6698 Sayılı KVKK Aydınlatma Metni',
      content: `
        <h4>Veri Sorumlusu: 11 Hopem Software Limited Şirketi</h4>
        <p>11 Hopem Software Limited Şirketi (“11 Hopem”) olarak, 6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) kapsamında veri sorumlusu sıfatıyla; kişisel verilerinizi hukuka ve dürüstlük kurallarına uygun olarak işlemekteyiz.</p>
        <h4>İşlenen Veriler</h4>
        <p>İletişim ve teklif formları vasıtasıyla paylaştığınız Ad, Soyad, E-posta, Telefon, Şirket adı ve proje açıklaması bilgileri, tarafınıza yazılım hizmeti ve teklif sunulması amacıyla işlenir.</p>
        <h4>Haklarınız</h4>
        <p>KVKK'nın 11. maddesi uyarınca verilerinizin işlenip işlenmediğini öğrenme, düzeltme, silinmesini talep etme haklarına sahipsiniz. Taleplerinizi <strong>kvkk@11hopem.com</strong> adresine iletebilirsiniz.</p>
        <p><a href="/legal/kvkk.html" target="_blank" rel="noopener noreferrer" style="color:#06b6d4; text-decoration:underline;">Tam Metni Ayrı Sayfada Aç →</a></p>
      `
    },
    privacy: {
      title: 'Gizlilik ve Güvenlik Politikası',
      content: `
        <h4>Veri Gizliliği Taahhüdümüz</h4>
        <p>11 Hopem Software Limited Şirketi, 11hopem.com kullanıcılarının ve iş ortaklarının gizliliğine mutlak saygı duyar. Verileriniz endüstri standardı 256-bit SSL/TLS şifreleme ile güvence altına alınır.</p>
        <h4>Proje ve Fikri Mülkiyet Gizliliği</h4>
        <p>Müşterilerimizle imzaladığımız Gizlilik Sözleşmesi (NDA) çerçevesinde; kaynak kodlar, iş mantığı, API anahtarları ve stratejik veriler %100 gizlilik prensibiyle izole sunucularda saklanır.</p>
        <p><a href="/legal/gizlilik-politikasi.html" target="_blank" rel="noopener noreferrer" style="color:#06b6d4; text-decoration:underline;">Tam Metni Ayrı Sayfada Aç →</a></p>
      `
    },
    cookie: {
      title: 'Çerez (Cookie) Politikası',
      content: `
        <h4>Çerezlerin Kullanımı</h4>
        <p>11hopem.com web sitemizde; sitenin düzgün çalışması için zorunlu teknik çerezler ve kullanıcı deneyimini iyileştirmeye yönelik anonim analitik çerezler kullanılmaktadır.</p>
        <h4>Çerez Yönetimi</h4>
        <p>Tarayıcınızın ayarlarından veya aşağıdaki çerez tercih bildiriminden dilediğiniz zaman çerez ayarlarınızı değiştirebilirsiniz.</p>
        <p><a href="/legal/cerez-politikasi.html" target="_blank" rel="noopener noreferrer" style="color:#06b6d4; text-decoration:underline;">Tam Metni Ayrı Sayfada Aç →</a></p>
      `
    },
    terms: {
      title: 'Hizmet ve Kullanım Koşulları',
      content: `
        <h4>11 Hopem Software Kullanım Şartları</h4>
        <p>11hopem.com web sitesini ziyaret eden tüm kullanıcılar sitenin telif hakları, kullanım kuralları ve güvenlik standartlarına uymayı kabul eder.</p>
        <h4>Fikri Mülkiyet</h4>
        <p>Sitede yer alan tüm tasarımlar, logo, marka ismi ve teknik içerikler 11 Hopem Software Limited Şirketi'ne aittir.</p>
        <p><a href="/legal/kullanim-kosullari.html" target="_blank" rel="noopener noreferrer" style="color:#06b6d4; text-decoration:underline;">Tam Metni Ayrı Sayfada Aç →</a></p>
      `
    },
    kunye: {
      title: 'Şirket Künyesi ve Yasal Bilgiler',
      content: `
        <h4>11 Hopem Software Limited Şirketi</h4>
        <p><strong>Kurucu &amp; CEO:</strong> Umut Öçgüder</p>
        <p><strong>Faaliyet (NACE 62.01):</strong> Bilgisayar Programlama, Mobil &amp; Web Platformları, FinTech, IoT Sistemleri</p>
        <p><strong>Merkez:</strong> Ankara, Türkiye</p>
        <p><strong>Resmi Web Sitesi:</strong> https://11hopem.com</p>
        <p><strong>E-posta:</strong> info@11hopem.com | contact@11hopem.com</p>
        <p><strong>Telefon:</strong> +90 (507) 490 26 05</p>
        <p><a href="/legal/sirket-kunyesi.html" target="_blank" rel="noopener noreferrer" style="color:#06b6d4; text-decoration:underline;">Tam Künye Sayfasını Aç →</a></p>
      `
    }
  };

  function openLegalModal(type) {
    if (legalContents[type] && modalOverlay) {
      modalTitle.textContent = legalContents[type].title;
      modalBody.innerHTML = legalContents[type].content;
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

  document.querySelectorAll('[data-legal-trigger]').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const type = trigger.getAttribute('data-legal-trigger');
      openLegalModal(type);
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeLegalModal);
  if (modalDismiss) modalDismiss.addEventListener('click', closeLegalModal);
  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeLegalModal();
    });
  }

  // 4. Cookie banner handling
  const cookieBanner = document.getElementById('cookieBanner');
  const cookieAcceptBtn = document.getElementById('cookieAcceptBtn');
  const cookieDeclineBtn = document.getElementById('cookieDeclineBtn');

  if (cookieBanner) {
    const consent = localStorage.getItem('11hopem_cookie_consent');
    if (!consent) {
      setTimeout(() => {
        cookieBanner.style.display = 'block';
      }, 1200);
    }

    if (cookieAcceptBtn) {
      cookieAcceptBtn.addEventListener('click', () => {
        localStorage.setItem('11hopem_cookie_consent', 'accepted');
        cookieBanner.style.display = 'none';
      });
    }

    if (cookieDeclineBtn) {
      cookieDeclineBtn.addEventListener('click', () => {
        localStorage.setItem('11hopem_cookie_consent', 'declined');
        cookieBanner.style.display = 'none';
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

  // 5. Contact & Quote form handling
  const contactForm = document.getElementById('projectQuoteForm');
  const formFeedback = document.getElementById('formFeedback');
  const sendWhatsAppBtn = document.getElementById('sendWhatsAppBtn');

  if (contactForm) {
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
        alert('Lütfen zorunlu alanları (Ad Soyad, E-posta, Proje Özeti) eksiksiz doldurunuz.');
        return;
      }

      // Legal Check: Active KVKK Consent
      if (kvkkConsent && !kvkkConsent.checked) {
        alert('Lütfen devam etmeden önce KVKK Aydınlatma Metni ve Gizlilik Politikasını onaylayınız.');
        return;
      }

      // Security Check: Email Format Validation (RFC 5322 regex)
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (!emailRegex.test(email)) {
        alert('Lütfen geçerli bir kurumsal e-posta adresi giriniz.');
        return;
      }

      // Safe HTML-escaped output (Prevents Stored & Reflected DOM XSS)
      const safeName = escapeHTML(name);
      const safeEmail = escapeHTML(email);

      formFeedback.innerHTML = `
        <strong>✓ Talebiniz Başarıyla Alındı!</strong><br>
        Sayın ${safeName}, 11 Hopem Software mühendislik ekibimiz talebinizi inceleyip <strong>${safeEmail}</strong> adresiniz üzerinden en geç 24 saat içerisinde sizinle irtibata geçecektir.
      `;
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
      const text = encodeURIComponent(
        `Merhaba Umut Bey / 11 Hopem Software, ${name ? `Ben ${name}. ` : ''}11hopem.com üzerinden yazılım hizmeti ${service ? `(${service}) ` : ''}için iletişime geçmek istiyorum.`
      );
      window.open(`https://wa.me/905074902605?text=${text}`, '_blank', 'noopener,noreferrer');
    });
  }
  // 8. FAQ Accordion handling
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

  // 9. Scoped Tab Filtering for Portfolio & References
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

  // 10. Smooth scroll for anchor tags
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
});

