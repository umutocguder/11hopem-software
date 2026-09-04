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
        <p><a href="/legal/kvkk.html" target="_blank" style="color:#06b6d4; text-decoration:underline;">Tam Metni Ayrı Sayfada Aç →</a></p>
      `
    },
    privacy: {
      title: 'Gizlilik ve Güvenlik Politikası',
      content: `
        <h4>Veri Gizliliği Taahhüdümüz</h4>
        <p>11 Hopem Software Limited Şirketi, 11hopem.com kullanıcılarının ve iş ortaklarının gizliliğine mutlak saygı duyar. Verileriniz endüstri standardı 256-bit SSL/TLS şifreleme ile güvence altına alınır.</p>
        <h4>Proje ve Fikri Mülkiyet Gizliliği</h4>
        <p>Müşterilerimizle imzaladığımız Gizlilik Sözleşmesi (NDA) çerçevesinde; kaynak kodlar, iş mantığı, API anahtarları ve stratejik veriler %100 gizlilik prensibiyle izole sunucularda saklanır.</p>
        <p><a href="/legal/gizlilik-politikasi.html" target="_blank" style="color:#06b6d4; text-decoration:underline;">Tam Metni Ayrı Sayfada Aç →</a></p>
      `
    },
    cookie: {
      title: 'Çerez (Cookie) Politikası',
      content: `
        <h4>Çerezlerin Kullanımı</h4>
        <p>11hopem.com web sitemizde; sitenin düzgün çalışması için zorunlu teknik çerezler ve kullanıcı deneyimini iyileştirmeye yönelik anonim analitik çerezler kullanılmaktadır.</p>
        <h4>Çerez Yönetimi</h4>
        <p>Tarayıcınızın ayarlarından veya aşağıdaki çerez tercih bildiriminden dilediğiniz zaman çerez ayarlarınızı değiştirebilirsiniz.</p>
        <p><a href="/legal/cerez-politikasi.html" target="_blank" style="color:#06b6d4; text-decoration:underline;">Tam Metni Ayrı Sayfada Aç →</a></p>
      `
    },
    terms: {
      title: 'Hizmet ve Kullanım Koşulları',
      content: `
        <h4>11 Hopem Software Kullanım Şartları</h4>
        <p>11hopem.com web sitesini ziyaret eden tüm kullanıcılar sitenin telif hakları, kullanım kuralları ve güvenlik standartlarına uymayı kabul eder.</p>
        <h4>Fikri Mülkiyet</h4>
        <p>Sitede yer alan tüm tasarımlar, logo, marka ismi ve teknik içerikler 11 Hopem Software Limited Şirketi'ne aittir.</p>
        <p><a href="/legal/kullanim-kosullari.html" target="_blank" style="color:#06b6d4; text-decoration:underline;">Tam Metni Ayrı Sayfada Aç →</a></p>
      `
    },
    kunye: {
      title: 'Şirket Künyesi ve Yasal Bilgiler',
      content: `
        <h4>11 Hopem Software Limited Şirketi</h4>
        <p><strong>Kurucu & CEO:</strong> Umut Öçgüder</p>
        <p><strong>Faaliyet:</strong> Mobil Uygulama (iOS/Android), FinTech, IoT, Web Platformları, Kurumsal Mimari</p>
        <p><strong>Merkez:</strong> Ankara, Türkiye</p>
        <p><strong>Resmi Web Sitesi:</strong> https://11hopem.com</p>
        <p><strong>E-posta:</strong> info@11hopem.com | contact@11hopem.com</p>
        <p><strong>Telefon:</strong> +90 (507) 490 26 05</p>
        <p><a href="/legal/sirket-kunyesi.html" target="_blank" style="color:#06b6d4; text-decoration:underline;">Tam Künye Sayfasını Aç →</a></p>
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

  // 5. Contact & Quote form handling
  const contactForm = document.getElementById('projectQuoteForm');
  const formFeedback = document.getElementById('formFeedback');
  const sendWhatsAppBtn = document.getElementById('sendWhatsAppBtn');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('formName').value.trim();
      const email = document.getElementById('formEmail').value.trim();
      const phone = document.getElementById('formPhone').value.trim();
      const company = document.getElementById('formCompany').value.trim();
      const service = document.getElementById('formService').value;
      const budget = document.getElementById('formBudget').value;
      const message = document.getElementById('formMessage').value.trim();

      if (!name || !email || !message) {
        alert('Lütfen zorunlu alanları (Ad Soyad, E-posta, Proje Özeti) eksiksiz doldurunuz.');
        return;
      }

      // Show success feedback
      formFeedback.innerHTML = `
        <strong>✓ Talebiniz Başarıyla Alındı!</strong><br>
        Sayın ${name}, 11 Hopem Software mühendislik ekibimiz talebinizi inceleyip <strong>${email}</strong> adresiniz üzerinden en geç 24 saat içerisinde sizinle irtibata geçecektir.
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
      window.open(`https://wa.me/905074902605?text=${text}`, '_blank');
    });
  }

  // 7. Interactive Project Scope & Cost Estimator Engine
  const platformCards = document.querySelectorAll('.platform-option');
  const scaleCards = document.querySelectorAll('.scale-option');
  const featureCheckboxes = document.querySelectorAll('.feature-check-input');
  const priceDisplay = document.getElementById('calcPriceDisplay');
  const timelineDisplay = document.getElementById('calcTimelineDisplay');
  const calcWhatsAppBtn = document.getElementById('calcWhatsAppBtn');
  const calcFillFormBtn = document.getElementById('calcFillFormBtn');

  const platformData = {
    ios: { name: 'iOS Native (Swift & SwiftUI)', baseMin: 180000, baseMax: 280000, weeksMin: 4, weeksMax: 7 },
    cross: { name: 'Çapraz Platform (React Native & Expo)', baseMin: 190000, baseMax: 290000, weeksMin: 5, weeksMax: 8 },
    web: { name: 'Full-Stack Web & Bulut (Next.js)', baseMin: 140000, baseMax: 220000, weeksMin: 3, weeksMax: 6 },
    iot: { name: 'IoT & Donanım Haberleşme (MQTT/BLE)', baseMin: 220000, baseMax: 350000, weeksMin: 6, weeksMax: 10 },
    audit: { name: 'Mimari Analiz & Kod Denetimi (Audit)', baseMin: 80000, baseMax: 140000, weeksMin: 2, weeksMax: 4 }
  };

  const scaleData = {
    mvp: { name: 'MVP / Hızlı Başlangıç', multiplier: 1.0, weeksBonus: 0 },
    scale: { name: 'Büyüyen Startup / Kapsamlı Ürün', multiplier: 1.5, weeksBonus: 4 },
    enterprise: { name: 'Kurumsal / Yüksek Trafikli Sistem', multiplier: 2.2, weeksBonus: 8 }
  };

  const featureCosts = {
    auth: { name: 'Biyometrik & KYC Doğrulama', cost: 35000 },
    payment: { name: 'FinTech & Güvenli Ödeme Geçidi', cost: 45000 },
    realtime: { name: 'MQTT & Canlı Telemetri / WebSocket', cost: 40000 },
    admin: { name: 'Özel Yönetim (Admin) Paneli', cost: 50000 },
    ai: { name: 'Yapay Zeka (AI / LLM) Entegrasyonu', cost: 60000 },
    offline: { name: 'Offline-First Veri Senkronizasyonu', cost: 30000 }
  };

  let selectedPlatform = 'ios';
  let selectedScale = 'mvp';

  function formatTL(num) {
    return new Intl.NumberFormat('tr-TR').format(Math.round(num)) + ' TL';
  }

  function recalculateEstimate() {
    if (!priceDisplay || !timelineDisplay) return;

    const plat = platformData[selectedPlatform] || platformData.ios;
    const scl = scaleData[selectedScale] || scaleData.mvp;

    let featureTotal = 0;
    const selectedFeatureNames = [];

    featureCheckboxes.forEach(cb => {
      if (cb.checked && featureCosts[cb.value]) {
        featureTotal += featureCosts[cb.value].cost;
        selectedFeatureNames.push(featureCosts[cb.value].name);
      }
    });

    const minPrice = (plat.baseMin * scl.multiplier) + featureTotal;
    const maxPrice = (plat.baseMax * scl.multiplier) + (featureTotal * 1.2);
    const minWeeks = plat.weeksMin + scl.weeksBonus;
    const maxWeeks = plat.weeksMax + scl.weeksBonus;

    priceDisplay.textContent = `${formatTL(minPrice)} - ${formatTL(maxPrice)}`;
    timelineDisplay.textContent = `${minWeeks} - ${maxWeeks} Hafta`;

    // Return current calculation state
    return {
      platform: plat.name,
      scale: scl.name,
      features: selectedFeatureNames,
      price: `${formatTL(minPrice)} - ${formatTL(maxPrice)}`,
      timeline: `${minWeeks} - ${maxWeeks} Hafta`
    };
  }

  // Event listeners for platforms
  platformCards.forEach(card => {
    card.addEventListener('click', () => {
      platformCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      selectedPlatform = card.getAttribute('data-platform');
      recalculateEstimate();
    });
  });

  // Event listeners for scale
  scaleCards.forEach(card => {
    card.addEventListener('click', () => {
      scaleCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      selectedScale = card.getAttribute('data-scale');
      recalculateEstimate();
    });
  });

  // Event listeners for feature checkboxes
  featureCheckboxes.forEach(cb => {
    cb.addEventListener('change', () => {
      const parentItem = cb.closest('.feature-check-item');
      if (parentItem) {
        if (cb.checked) {
          parentItem.classList.add('selected');
        } else {
          parentItem.classList.remove('selected');
        }
      }
      recalculateEstimate();
    });
  });

  // WhatsApp transfer button
  if (calcWhatsAppBtn) {
    calcWhatsAppBtn.addEventListener('click', () => {
      const current = recalculateEstimate();
      const featuresText = current.features.length > 0 ? current.features.join(', ') : 'Temel Çekirdek Özellikler';
      const msg = `Merhaba Umut Bey / 11 Hopem Software, 11hopem.com üzerinden proje bütçesi hesapladım:\n\n• Platform: ${current.platform}\n• Proje Ölçeği: ${current.scale}\n• İstenen Modüller: ${featuresText}\n• Tahmini Bütçe: ${current.price}\n• Tahmini Süre: ${current.timeline}\n\nBu projenin detaylarını ve yol haritasını görüşmek istiyorum.`;
      window.open(`https://wa.me/905074902605?text=${encodeURIComponent(msg)}`, '_blank');
    });
  }

  // Transfer to contact form button
  if (calcFillFormBtn) {
    calcFillFormBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const current = recalculateEstimate();
      const featuresText = current.features.length > 0 ? current.features.join(', ') : 'Standart Modüller';
      
      const formService = document.getElementById('formService');
      const formMessage = document.getElementById('formMessage');

      if (formService) {
        if (selectedPlatform === 'ios' || selectedPlatform === 'cross') formService.value = 'Mobil Uygulama (iOS / Android)';
        else if (selectedPlatform === 'iot') formService.value = 'IoT & Donanım Entegrasyonu';
        else if (selectedPlatform === 'web') formService.value = 'Web & Bulut Platformları';
        else if (selectedPlatform === 'audit') formService.value = 'Mimari Analiz & Kod Denetimi';
      }

      if (formMessage) {
        formMessage.value = `[HESAPLAYICI ÖZETİ]\nPlatform: ${current.platform}\nÖlçek: ${current.scale}\nModüller: ${featuresText}\nHesaplanan Tahmini Bütçe: ${current.price}\n\nEk Proje Notlarım: `;
      }

      const contactSection = document.getElementById('iletisim');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => {
          if (formMessage) formMessage.focus();
        }, 600);
      }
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

  // 9. Portfolio Tab Filtering
  const portfolioTabs = document.querySelectorAll('.portfolio-tab-btn');
  const projectCards = document.querySelectorAll('.ref-project-card');

  portfolioTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      portfolioTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.getAttribute('data-filter');
      projectCards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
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

