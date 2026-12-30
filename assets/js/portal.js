// Created by 11Hopem — client portal (sign-in, quotes, work board) and the payment request form
(() => {
  const WHATSAPP = 'https://wa.me/905074902605';
  const SESSION_KEY = '11hopem_fb_session';

  // ---------------------------------------------------------------------------
  // 1. Payment Page (Coming Soon Provider + WhatsApp Invoice Request)
  // ---------------------------------------------------------------------------
  const payChoices = document.getElementById('payPackageChoices');
  const payForm = document.getElementById('payRequestForm');
  if (payChoices && payForm) {
    let selectedPkg = 'Yazılım projesi';
    const pkgEl = document.getElementById('paySummaryPkg');

    payChoices.querySelectorAll('.choice-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        payChoices.querySelectorAll('.choice-btn').forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        selectedPkg = btn.dataset.pkg || selectedPkg;
        if (pkgEl) pkgEl.textContent = selectedPkg;
      });
    });

    payForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('payClientName')?.value.trim() || '';
      const ref = document.getElementById('payProjectRef')?.value.trim() || '';
      const stage = document.getElementById('payStage')?.value || '';
      const lines = [
        'Merhaba, 11Hopem ödeme ve fatura talebi oluşturmak istiyorum.',
        `Ad / Firma: ${name}`,
        `Hizmet: ${selectedPkg}`,
        `Ödeme türü: ${stage}`,
      ];
      if (ref) lines.push(`Proje / Not: ${ref}`);
      window.open(`${WHATSAPP}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener,noreferrer');
    });
  }

  // ---------------------------------------------------------------------------
  // 2. Client portal: Firebase sign-in, then the quotes and the work board from our own Worker
  // ---------------------------------------------------------------------------
  const loginForm = document.getElementById('portalLoginForm');
  const authGate = document.getElementById('authGate');
  const workspace = document.getElementById('portalWorkspace');
  if (!loginForm || !authGate || !workspace) return;

  const authMsg = document.getElementById('portalAuthMsg');
  const passMsg = document.getElementById('portalPassMsg');

  let fbConfig = null;
  let session = null;

  const setMsg = (el, text, kind = '') => {
    if (!el) return;
    el.textContent = text;
    el.className = `portal-msg${kind ? ` ${kind}` : ''}`;
  };

  async function loadFirebaseConfig() {
    if (fbConfig) return fbConfig;
    const res = await fetch('/__/firebase/init.json', { cache: 'no-store' });
    if (!res.ok) throw new Error('Firebase Hosting yapılandırması okunamadı. Canlı alan adından erişin.');
    fbConfig = await res.json();
    if (!fbConfig?.apiKey || !fbConfig?.projectId) {
      throw new Error('Firebase Auth yapılandırması eksik.');
    }
    return fbConfig;
  }

  function saveSession(data) {
    session = { email: data.email, idToken: data.idToken, refreshToken: data.refreshToken, until: Date.now() + (Number(data.expiresIn) || 3600) * 1000 };
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
  }

  // Firebase sessions last an hour; a board that stays open renews its own.
  let renewing = null;
  const renew = () => renewing ??= (async () => {
    const asked = session, cfg = await loadFirebaseConfig();
    const res = await fetch(`https://securetoken.googleapis.com/v1/token?key=${encodeURIComponent(cfg.apiKey)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: asked.refreshToken || '' }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error('Oturum süreniz doldu. Çıkış yapıp yeniden girin.');
    if (session === asked) saveSession({ email: asked.email, idToken: data.id_token, refreshToken: data.refresh_token, expiresIn: data.expires_in });
  })().finally(() => { renewing = null; });

  const ERRORS = {
    401: 'Oturum süreniz doldu. Çıkış yapıp yeniden girin.',
    404: 'Bu kart artık yok.',
    409: 'Bu kart üzerinde çalışmaya başladık, değişikliği yorum olarak yazın.',
    429: 'Çok sık denendi, bir dakika sonra tekrar deneyin.',
  };
  /** Asks our own server as the signed-in customer. */
  async function api(path, body) {
    if (session.until < Date.now() + 60_000) await renew();
    const asked = session.email;
    const res = await fetch(path, {
      method: body ? 'POST' : 'GET',
      headers: { Authorization: `Bearer ${session.idToken}`, ...(body && { 'Content-Type': 'application/json' }) },
      body: body && JSON.stringify(body),
      cache: 'no-store',
    });
    const data = await res.json().catch(() => ({}));
    if (session?.email !== asked) throw new Error('');
    if (res.status === 403 && data.error === 'verify') showVerify(true);
    if (!res.ok) throw new Error(res.status === 403 ? '' : ERRORS[res.status] || 'Bağlantı kurulamadı, biraz sonra tekrar deneyin.');
    showVerify(false);
    return data;
  }

  function clearSession() {
    session = null;
    board.stop();
    showQuotes([]);
    sessionStorage.removeItem(SESSION_KEY);
    document.body.classList.remove('signed-in');
    workspace.classList.add('hidden');
    authGate.classList.remove('hidden');
  }

  const board = window.hopemBoard(document.getElementById('portalBoard'), { load: () => api('/api/board'), send: (change) => api('/api/board', change) });
  const verifyBox = document.getElementById('portalVerify');
  const portalData = document.getElementById('portalData');
  const verifyMsg = document.getElementById('portalVerifyMsg');
  function showVerify(needed) {
    verifyBox.classList.toggle('hidden', !needed);
    portalData.classList.toggle('hidden', needed);
  }

  const quoteMsg = document.getElementById('portalQuoteMsg');
  const verifyBtn = document.getElementById('btnVerifyEmail');
  const make = (tag, text = '') => Object.assign(document.createElement(tag), { textContent: text });

  function showQuotes(quotes) {
    document.getElementById('portalQuotes').replaceChildren(...quotes.map((quote, i) => {
      const box = make('details');
      box.open = i === 0;
      box.append(make('summary', `${quote.customer || 'Teklif'}, ${quote.day}`), make('p', `Son geçerlilik: ${quote.until}`));
      for (const group of quote.groups) {
        const rows = make('dl');
        for (const [name, value] of group.rows) rows.append(make('dt', name), make('dd', value));
        box.append(make('h3', group.title), rows);
      }
      box.append(...quote.notes.map((note) => make('p', note)));
      return box;
    }));
  }

  async function fetchQuotes() {
    setMsg(quoteMsg, 'Teklifler yükleniyor...');
    try {
      const quotes = await api('/api/quotes');
      showQuotes(quotes);
      setMsg(quoteMsg, quotes.length ? '' : 'Size verilmiş bir teklif henüz yok.');
    } catch (err) {
      if (session) setMsg(quoteMsg, err.message, 'err');
    }
  }

  verifyBtn.addEventListener('click', async () => {
    verifyBtn.disabled = true;
    try {
      const cfg = await loadFirebaseConfig();
      const res = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:sendOobCode?key=${encodeURIComponent(cfg.apiKey)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ requestType: 'VERIFY_EMAIL', idToken: session.idToken }),
      });
      if (!res.ok) throw new Error();
      setMsg(verifyMsg, 'Bağlantı gönderildi. E-postanızdaki bağlantıya tıklayıp bu sayfaya dönün.', 'ok');
    } catch {
      setMsg(verifyMsg, 'E-posta gönderilemedi, biraz sonra tekrar deneyin.', 'err');
    }
    verifyBtn.disabled = false;
  });

  function enterWorkspace() {
    authGate.classList.add('hidden');
    document.body.classList.add('signed-in');
    workspace.classList.remove('hidden');
    const emailEl = document.getElementById('portalUserEmail');
    if (emailEl) emailEl.textContent = session.email;
    board.start();
    fetchQuotes();
  }

  // Back from the e-mail with the verification link: the board asks again by itself, the quotes here.
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && session && !verifyBox.classList.contains('hidden')) fetchQuotes();
  });

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('portalEmail')?.value.trim() || '';
    const secret = document.getElementById('portalSecret')?.value || '';
    setMsg(authMsg, 'Doğrulanıyor...');
    try {
      const cfg = await loadFirebaseConfig();
      const res = await fetch(
        `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${encodeURIComponent(cfg.apiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password: secret, returnSecureToken: true }),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error?.message === 'INVALID_LOGIN_CREDENTIALS'
          ? 'E-posta veya şifre hatalı.'
          : (data?.error?.message || 'Giriş yapılamadı.'));
      }
      document.getElementById('portalSecret').value = '';
      saveSession(data);
      setMsg(authMsg, '');
      enterWorkspace();
    } catch (err) {
      setMsg(authMsg, err.message || 'Giriş başarısız.', 'err');
    }
  });

  document.getElementById('btnResetPassword')?.addEventListener('click', async () => {
    const email = document.getElementById('portalEmail')?.value.trim() || '';
    if (!email) {
      setMsg(authMsg, 'Şifre sıfırlama bağlantısı için önce e-posta adresinizi yazın.', 'err');
      return;
    }
    setMsg(authMsg, 'Sıfırlama bağlantısı gönderiliyor...');
    try {
      const cfg = await loadFirebaseConfig();
      const res = await fetch(
        `https://identitytoolkit.googleapis.com/v1/accounts:sendOobCode?key=${encodeURIComponent(cfg.apiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ requestType: 'PASSWORD_RESET', email }),
        }
      );
      if (!res.ok) throw new Error('Sıfırlama e-postası gönderilemedi.');
      setMsg(authMsg, 'Kayıtlı e-posta adresinize şifre sıfırlama bağlantısı gönderildi.', 'ok');
    } catch (err) {
      setMsg(authMsg, err.message || 'İşlem başarısız.', 'err');
    }
  });

  document.getElementById('btnPortalLogout')?.addEventListener('click', clearSession);

  const changePassBox = document.getElementById('changePassBox');
  document.getElementById('btnToggleChangePass')?.addEventListener('click', () => changePassBox?.classList.toggle('hidden'));
  document.getElementById('btnCancelChangePass')?.addEventListener('click', () => changePassBox?.classList.add('hidden'));

  document.getElementById('portalChangePassForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const newPass = document.getElementById('newPortalPass')?.value || '';
    if (!session || newPass.length < 6) return;
    setMsg(passMsg, 'Şifre güncelleniyor...');
    try {
      const cfg = await loadFirebaseConfig();
      const res = await fetch(
        `https://identitytoolkit.googleapis.com/v1/accounts:update?key=${encodeURIComponent(cfg.apiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ idToken: session.idToken, password: newPass, returnSecureToken: true }),
        }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error?.message || 'Şifre güncellenemedi.');
      saveSession({ ...data, email: session.email });
      document.getElementById('newPortalPass').value = '';
      setMsg(passMsg, 'Şifreniz başarıyla güncellendi.', 'ok');
    } catch (err) {
      setMsg(passMsg, err.message || 'Güncelleme hatası.', 'err');
    }
  });

  // Restore existing session in current tab
  try {
    const saved = JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null');
    if (saved?.idToken && saved?.email) {
      session = saved;
      enterWorkspace();
    }
  } catch {
    clearSession();
  }
})();
