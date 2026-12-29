// Created by 11Hopem — Real Firebase Auth Tasks Portal & Payment Request Helper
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
  // 2. Tasks Portal — Real Firebase Auth via /__/firebase/init.json + Firestore
  // ---------------------------------------------------------------------------
  const loginForm = document.getElementById('portalLoginForm');
  const authGate = document.getElementById('authGate');
  const workspace = document.getElementById('portalWorkspace');
  if (!loginForm || !authGate || !workspace) return;

  const authMsg = document.getElementById('portalAuthMsg');
  const boardStatus = document.getElementById('portalBoardStatus');
  const passMsg = document.getElementById('portalPassMsg');
  const taskMsg = document.getElementById('portalTaskMsg');

  let fbConfig = null;
  let session = null;
  let tasksCache = [];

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
    session = data;
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(data));
  }

  function clearSession() {
    session = null;
    tasksCache = [];
    showQuotes([]);
    sessionStorage.removeItem(SESSION_KEY);
    workspace.classList.add('hidden');
    authGate.classList.remove('hidden');
  }

  function parseFsValue(val) {
    if (!val || typeof val !== 'object') return '';
    if ('stringValue' in val) return val.stringValue;
    if ('integerValue' in val) return Number(val.integerValue);
    if ('doubleValue' in val) return Number(val.doubleValue);
    if ('booleanValue' in val) return Boolean(val.booleanValue);
    if ('timestampValue' in val) return val.timestampValue;
    return '';
  }

  function toFsFields(obj) {
    const out = {};
    for (const [k, v] of Object.entries(obj)) {
      if (typeof v === 'string') out[k] = { stringValue: v };
      else if (typeof v === 'number') out[k] = Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
      else if (typeof v === 'boolean') out[k] = { booleanValue: v };
    }
    return out;
  }

  const STATUS_FLOW = ['BACKLOG', 'IN_PROGRESS', 'TESTING', 'DONE'];
  const TYPE_LABELS = { BUG: 'Hata', FEATURE: 'Özellik', IMPROVEMENT: 'İyileştirme', HOTFIX: 'Acil' };
  const PRIORITY_LABELS = { LOW: 'Düşük', NORMAL: 'Normal', HIGH: 'Yüksek', CRITICAL: 'Kritik' };

  function renderBoard() {
    const filterProj = document.getElementById('filterProject')?.value || 'ALL';
    const q = (document.getElementById('searchTaskInput')?.value || '').trim().toLowerCase();

    const filtered = tasksCache.filter((t) => {
      if (filterProj !== 'ALL' && t.projectName !== filterProj) return false;
      if (q && !`${t.title} ${t.description} ${t.projectName}`.toLowerCase().includes(q)) return false;
      return true;
    });

    for (const st of STATUS_FLOW) {
      const col = document.getElementById(`col-${st}`);
      const cnt = document.getElementById(`count-${st}`);
      if (!col || !cnt) continue;
      col.replaceChildren();
      const items = filtered.filter((t) => (STATUS_FLOW.includes(t.status) ? t.status : 'BACKLOG') === st);
      cnt.textContent = String(items.length);

      for (const item of items) {
        const card = document.createElement('article');
        card.className = 'task-item';

        const h4 = document.createElement('h4');
        h4.textContent = item.title || 'Başlıksız görev';
        card.appendChild(h4);

        if (item.description) {
          const p = document.createElement('p');
          p.textContent = item.description;
          card.appendChild(p);
        }

        const meta = document.createElement('div');
        meta.className = 'task-meta';
        const left = document.createElement('span');
        left.textContent = `${item.projectName || 'Genel'} · ${TYPE_LABELS[item.type] || 'Görev'}`;
        const right = document.createElement('span');
        right.textContent = PRIORITY_LABELS[item.priority] || 'Normal';
        meta.append(left, right);
        card.appendChild(meta);

        const idx = STATUS_FLOW.indexOf(st);
        const actions = document.createElement('div');
        actions.className = 'task-actions';
        if (idx > 0) {
          const backBtn = document.createElement('button');
          backBtn.type = 'button';
          backBtn.textContent = '← Geri al';
          backBtn.addEventListener('click', () => moveTask(item, STATUS_FLOW[idx - 1]));
          actions.appendChild(backBtn);
        }
        if (idx < STATUS_FLOW.length - 1) {
          const nextBtn = document.createElement('button');
          nextBtn.type = 'button';
          nextBtn.textContent = 'İlerlet →';
          nextBtn.addEventListener('click', () => moveTask(item, STATUS_FLOW[idx + 1]));
          actions.appendChild(nextBtn);
        }
        card.appendChild(actions);
        col.appendChild(card);
      }
    }
  }

  async function fetchTasks() {
    if (!session) return;
    setMsg(boardStatus, 'Görevler yükleniyor...');
    try {
      const cfg = await loadFirebaseConfig();
      const documents = `https://firestore.googleapis.com/v1/projects/${cfg.projectId}/databases/(default)/documents`;
      const headers = { Authorization: `Bearer ${session.idToken}` };
      let res = await fetch(`${documents}/hopem_tasks?pageSize=200`, { headers });
      // Only the owner may list every task; the rules let a customer ask for their own.
      if (res.status === 403) {
        res = await fetch(`${documents}:runQuery`, {
          method: 'POST',
          headers,
          body: JSON.stringify({ structuredQuery: {
            from: [{ collectionId: 'hopem_tasks' }],
            where: { fieldFilter: { field: { fieldPath: 'clientEmail' }, op: 'EQUAL', value: { stringValue: session.email } } },
            limit: 200,
          } }),
        });
      }
      if (res.status === 401 || res.status === 403) {
        setMsg(boardStatus, 'Bu hesap için görev okuma yetkisi bulunamadı veya oturum süresi doldu.', 'err');
        return;
      }
      const data = await res.json();
      const docs = Array.isArray(data) ? data.flatMap((row) => row.document ?? []) : data.documents ?? [];
      tasksCache = docs.map((d) => {
        const f = d.fields || {};
        const docId = d.name.split('/').pop();
        return {
          id: parseFsValue(f.id) || docId,
          title: parseFsValue(f.title),
          description: parseFsValue(f.description),
          projectName: parseFsValue(f.projectName) || 'Genel',
          clientEmail: parseFsValue(f.clientEmail),
          type: parseFsValue(f.type) || 'BUG',
          priority: parseFsValue(f.priority) || 'NORMAL',
          status: parseFsValue(f.status) || 'BACKLOG',
          createdAt: parseFsValue(f.createdAt) || new Date().toISOString(),
        };
      });
      renderBoard();
      setMsg(boardStatus, `${tasksCache.length} görev yüklendi.`, 'ok');
    } catch (err) {
      setMsg(boardStatus, err.message || 'Görevler yüklenemedi.', 'err');
    }
  }

  async function moveTask(task, nextStatus) {
    if (!session) return;
    try {
      const cfg = await loadFirebaseConfig();
      const updated = {
        ...task,
        status: nextStatus,
        updatedAt: new Date().toISOString(),
      };
      const url = `https://firestore.googleapis.com/v1/projects/${cfg.projectId}/databases/(default)/documents/hopem_tasks/${encodeURIComponent(task.id)}`;
      const res = await fetch(url, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.idToken}`,
        },
        body: JSON.stringify({ fields: toFsFields(updated) }),
      });
      if (!res.ok) throw new Error('Durum güncellenemedi (yetki kontrolü).');
      task.status = nextStatus;
      renderBoard();
      setMsg(boardStatus, 'Görev durumu güncellendi.', 'ok');
    } catch (err) {
      setMsg(boardStatus, err.message || 'Güncelleme başarısız.', 'err');
    }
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
    const asked = session;
    verifyBtn.classList.add('hidden');
    setMsg(quoteMsg, 'Teklifler yükleniyor...');
    try {
      const res = await fetch('/api/quotes', { headers: { Authorization: `Bearer ${asked.idToken}` }, cache: 'no-store' });
      const quotes = res.ok ? await res.json() : [];
      if (session !== asked) return; // signed out, or someone else signed in, while waiting
      showQuotes(quotes);
      if (res.status === 403) {
        verifyBtn.classList.remove('hidden');
        setMsg(quoteMsg, 'Teklifinizi görmek için e-posta adresinizi bir kez doğrulayın.');
      } else if (res.status === 401) setMsg(quoteMsg, 'Oturum süreniz doldu. Çıkış yapıp yeniden girin.', 'err');
      else if (!res.ok) throw new Error();
      else setMsg(quoteMsg, quotes.length ? '' : 'Size verilmiş bir teklif henüz yok.');
    } catch {
      if (session === asked) setMsg(quoteMsg, 'Teklifler yüklenemedi, biraz sonra tekrar deneyin.', 'err');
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
      setMsg(quoteMsg, 'Bağlantı gönderildi. E-postanızdaki bağlantıya tıklayıp bu sayfayı yenileyin.', 'ok');
    } catch {
      setMsg(quoteMsg, 'E-posta gönderilemedi, biraz sonra tekrar deneyin.', 'err');
    }
    verifyBtn.disabled = false;
  });

  function enterWorkspace() {
    authGate.classList.add('hidden');
    workspace.classList.remove('hidden');
    const emailEl = document.getElementById('portalUserEmail');
    if (emailEl) emailEl.textContent = session.email;
    fetchTasks();
    fetchQuotes();
  }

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
      saveSession({ email: data.email, idToken: data.idToken, localId: data.localId });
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
  document.getElementById('btnRefreshTasks')?.addEventListener('click', fetchTasks);
  document.getElementById('filterProject')?.addEventListener('change', renderBoard);
  document.getElementById('searchTaskInput')?.addEventListener('input', renderBoard);

  const newTaskBox = document.getElementById('newTaskBox');
  const changePassBox = document.getElementById('changePassBox');
  document.getElementById('btnToggleNewTask')?.addEventListener('click', () => newTaskBox?.classList.toggle('hidden'));
  document.getElementById('btnCancelNewTask')?.addEventListener('click', () => newTaskBox?.classList.add('hidden'));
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
      saveSession({ ...session, idToken: data.idToken });
      document.getElementById('newPortalPass').value = '';
      setMsg(passMsg, 'Şifreniz başarıyla güncellendi.', 'ok');
    } catch (err) {
      setMsg(passMsg, err.message || 'Güncelleme hatası.', 'err');
    }
  });

  document.getElementById('portalNewTaskForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!session) return;
    setMsg(taskMsg, 'Görev kaydediliyor...');
    try {
      const cfg = await loadFirebaseConfig();
      const id = `task_${Date.now()}`;
      const now = new Date().toISOString();
      const record = {
        id,
        title: document.getElementById('taskTitle')?.value.trim() || '',
        description: document.getElementById('taskDesc')?.value.trim() || '',
        projectName: document.getElementById('taskProject')?.value || 'Genel',
        clientEmail: session.email,
        type: document.getElementById('taskType')?.value || 'BUG',
        priority: document.getElementById('taskPriority')?.value || 'NORMAL',
        status: 'BACKLOG',
        source: 'CLIENT_PORTAL',
        createdAt: now,
        updatedAt: now,
      };
      const url = `https://firestore.googleapis.com/v1/projects/${cfg.projectId}/databases/(default)/documents/hopem_tasks?documentId=${encodeURIComponent(id)}`;
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.idToken}`,
        },
        body: JSON.stringify({ fields: toFsFields(record) }),
      });
      if (!res.ok) throw new Error('Görev kaydedilemedi (yetki veya doğrulama hatası).');
      tasksCache.unshift(record);
      renderBoard();
      e.target.reset();
      newTaskBox?.classList.add('hidden');
      setMsg(taskMsg, '');
      setMsg(boardStatus, 'Yeni görev eklendi.', 'ok');
    } catch (err) {
      setMsg(taskMsg, err.message || 'Kayıt başarısız.', 'err');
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
