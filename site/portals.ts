// Created by 11Hopem
import { layout, SITE } from './pages.ts';
import { projects } from './projects.ts';

type Assets = { css: string; js: string; portalJs: string };

const EXTERNAL = 'target="_blank" rel="noopener noreferrer"';
const WHATSAPP = 'https://wa.me/905074902605';

export function renderTasksPage(assets: Assets) {
  const projectOptions = projects
    .map((p) => `<option value="${p.name}">${p.name}</option>`)
    .join('');

  const body = `<section class="head"><div class="wrap">
<h1>Müşteri görev portalı</h1>
<p>Projenizdeki hata bildirimlerini ve yeni talepleri buradan açın; geliştirme, test ve yayın aşamalarını canlı izleyin.</p>
</div></section>

<section class="section"><div class="wrap">
<div id="authGate" class="portal-auth-grid">
  <div>
    <h2>Hesabınızla giriş yapın</h2>
    <p class="lead">Portal davetiye ile çalışır. Projeniz açıldığında tanımlanan e-posta adresiniz ve şifrenizle sunucu doğrulamalı giriş yapabilirsiniz.</p>
    <div class="notice-box" style="margin-top: 24px;">
      <strong>Sunucu doğrulamalı güvenli oturum</strong>
      <p>Kimlik doğrulama doğrudan Firebase Authentication üzerinden yapılır. Tarayıcı kodunda şifre veya sabit anahtar tutulmaz. İlk girişten sonra şifrenizi değiştirebilir, unutursanız sıfırlama bağlantısı isteyebilirsiniz.</p>
    </div>
  </div>
  <div class="summary-box">
    <form id="portalLoginForm" class="portal-form" autocomplete="on">
      <label for="portalEmail">E-posta adresi
        <input id="portalEmail" type="email" autocomplete="email" required placeholder="adiniz@firma.com">
      </label>
      <label for="portalSecret">Şifre
        <input id="portalSecret" type="password" autocomplete="current-password" required minlength="6" placeholder="Şifreniz">
      </label>
      <div class="actions">
        <button type="submit" class="button solid">Giriş yap</button>
        <button type="button" id="btnResetPassword" class="button" style="border-color: var(--rule); color: var(--night);">Şifremi unuttum</button>
      </div>
      <p id="portalAuthMsg" class="portal-msg" role="status" aria-live="polite"></p>
    </form>
  </div>
</div>

<div id="portalWorkspace" class="hidden">
  <div class="portal-bar">
    <div class="portal-meta">
      <span id="portalUserEmail"></span>
      <span id="portalUserRole" class="portal-pill">Müşteri</span>
    </div>
    <div class="actions">
      <button type="button" id="btnToggleNewTask" class="button solid">Yeni görev / hata aç</button>
      <button type="button" id="btnToggleChangePass" class="button" style="border-color: var(--rule); color: var(--night);">Şifre değiştir</button>
      <button type="button" id="btnPortalLogout" class="button" style="border-color: var(--rule); color: var(--night);">Çıkış yap</button>
    </div>
  </div>

  <div id="changePassBox" class="summary-box hidden" style="margin-bottom: 28px; max-width: 520px;">
    <h3>Şifrenizi güncelleyin</h3>
    <form id="portalChangePassForm" class="portal-form">
      <label for="newPortalPass">Yeni şifre (en az 6 karakter)
        <input id="newPortalPass" type="password" autocomplete="new-password" minlength="6" required>
      </label>
      <div class="actions">
        <button type="submit" class="button solid">Şifreyi kaydet</button>
        <button type="button" id="btnCancelChangePass" class="button" style="border-color: var(--rule); color: var(--night);">Vazgeç</button>
      </div>
      <p id="portalPassMsg" class="portal-msg" role="status" aria-live="polite"></p>
    </form>
  </div>

  <div id="newTaskBox" class="summary-box hidden" style="margin-bottom: 28px;">
    <h3>Yeni görev veya hata bildirimi</h3>
    <form id="portalNewTaskForm" class="portal-form">
      <label for="taskProject">Proje
        <select id="taskProject" required>${projectOptions}<option value="Genel">11Hopem Genel</option></select>
      </label>
      <label for="taskTitle">Başlık
        <input id="taskTitle" type="text" maxlength="160" required placeholder="Örn: Sepet ekranında adres doğrulaması">
      </label>
      <label for="taskType">Tür
        <select id="taskType">
          <option value="BUG">Hata bildirimi</option>
          <option value="FEATURE">Yeni özellik</option>
          <option value="IMPROVEMENT">İyileştirme</option>
          <option value="HOTFIX">Acil düzeltme</option>
        </select>
      </label>
      <label for="taskPriority">Öncelik
        <select id="taskPriority">
          <option value="NORMAL">Normal</option>
          <option value="HIGH">Yüksek</option>
          <option value="CRITICAL">Kritik</option>
          <option value="LOW">Düşük</option>
        </select>
      </label>
      <label for="taskDesc">Açıklama
        <textarea id="taskDesc" rows="4" maxlength="3000" placeholder="Adım adım ne olduğunu ve beklenen davranışı yazın..."></textarea>
      </label>
      <div class="actions">
        <button type="submit" class="button solid">Görevi kaydet</button>
        <button type="button" id="btnCancelNewTask" class="button" style="border-color: var(--rule); color: var(--night);">Vazgeç</button>
      </div>
      <p id="portalTaskMsg" class="portal-msg" role="status" aria-live="polite"></p>
    </form>
  </div>

  <div class="portal-controls">
    <select id="filterProject" aria-label="Projeye göre filtrele">
      <option value="ALL">Tüm projeler</option>
      ${projectOptions}
      <option value="Genel">11Hopem Genel</option>
    </select>
    <input id="searchTaskInput" type="search" aria-label="Görevlerde ara" placeholder="Görevlerde ara...">
    <button type="button" id="btnRefreshTasks" class="button" style="border-color: var(--rule); color: var(--night);">Yenile</button>
    <p id="portalBoardStatus" class="portal-msg" role="status" aria-live="polite"></p>
  </div>

  <div class="kanban-board" id="kanbanBoard">
    <div class="kanban-col" data-status="BACKLOG">
      <div class="kanban-head"><h3>Gelen talepler</h3><span class="kanban-count" id="count-BACKLOG">0</span></div>
      <div class="kanban-list" id="col-BACKLOG"></div>
    </div>
    <div class="kanban-col" data-status="IN_PROGRESS">
      <div class="kanban-head"><h3>Geliştirmede</h3><span class="kanban-count" id="count-IN_PROGRESS">0</span></div>
      <div class="kanban-list" id="col-IN_PROGRESS"></div>
    </div>
    <div class="kanban-col" data-status="TESTING">
      <div class="kanban-head"><h3>Test ve onay</h3><span class="kanban-count" id="count-TESTING">0</span></div>
      <div class="kanban-list" id="col-TESTING"></div>
    </div>
    <div class="kanban-col" data-status="DONE">
      <div class="kanban-head"><h3>Tamamlandı</h3><span class="kanban-count" id="count-DONE">0</span></div>
      <div class="kanban-list" id="col-DONE"></div>
    </div>
  </div>
</div>
</div></section>
<script src="${assets.portalJs}" defer></script>`;

  return layout({
    lang: 'tr',
    title: 'Müşteri Görev Portalı | 11Hopem',
    desc: '11Hopem müşterileri için sunucu doğrulamalı görev, hata bildirimi ve sprint takip portalı.',
    canonical: `${SITE}/tasks.html`,
    assets,
    body,
  });
}

export function renderPaymentPage(assets: Assets) {
  const body = `<section class="head"><div class="wrap">
<h1>Ödeme ve tahsilat</h1>
<p>Paket seçiminizi ve ödeme planınızı hazırlayın. Online kartlı ödeme sağlayıcısı entegrasyonu tamamlanana kadar fatura ve tahsilat talebinizi doğrudan buradan başlatabilirsiniz.</p>
</div></section>

<section class="section"><div class="wrap">
<div class="pay-grid">
  <div>
    <div class="est-group">
      <span class="est-label">1. Kapsam veya paket seçin</span>
      <div class="choice-grid" id="payPackageChoices">
        <button type="button" class="choice-btn active" aria-pressed="true" data-pkg="Butik mağaza" data-weeks="3–4 hafta">
          <strong>Butik mağaza</strong>
          <span>3–4 hafta · E-ticaret</span>
        </button>
        <button type="button" class="choice-btn" aria-pressed="false" data-pkg="Saha satış ve sipariş" data-weeks="6–8 hafta">
          <strong>Saha satış ve sipariş</strong>
          <span>6–8 hafta · B2B</span>
        </button>
        <button type="button" class="choice-btn" aria-pressed="false" data-pkg="WhatsApp ile müşteri takibi" data-weeks="3–5 hafta">
          <strong>WhatsApp müşteri takibi</strong>
          <span>3–5 hafta · CRM</span>
        </button>
        <button type="button" class="choice-btn" aria-pressed="false" data-pkg="Özel ürün ve yapay zekâ" data-weeks="4–6 hafta">
          <strong>Özel ürün ve yapay zekâ</strong>
          <span>4–6 hafta · SaaS / AI</span>
        </button>
      </div>
    </div>

    <div class="est-group">
      <span class="est-label">2. Ödeme yöntemi ve sağlayıcı</span>
      <div class="notice-box">
        <strong>Online kartlı ödeme ve ödeme kuruluşu — Yakında</strong>
        <p>Lisanslı ödeme kuruluşu (iyzico / PayTR) 3D Secure ve taksitli tahsilat entegrasyonu hazırlanıyor. Ödeme sağlayıcısı ve kurum bilgileri resmi entegrasyon tamamlandığında burada aktif olacaktır.</p>
      </div>
    </div>

    <div class="est-group">
      <span class="est-label">3. Fatura ve tahsilat talebi</span>
      <form id="payRequestForm" class="portal-form">
        <label for="payClientName">Ad Soyad / Firma
          <input id="payClientName" type="text" maxlength="100" required placeholder="Adınız veya firma adınız">
        </label>
        <label for="payProjectRef">Proje adı veya açıklama
          <input id="payProjectRef" type="text" maxlength="120" placeholder="Örn: Başlangıç avansı veya faz 1 teslimi">
        </label>
        <label for="payStage">Ödeme türü
          <select id="payStage">
            <option value="Proje başlangıç ödemesi">Proje başlangıç ödemesi</option>
            <option value="Ara teslim / Sprint ödemesi">Ara teslim / Sprint ödemesi</option>
            <option value="Final teslim ödemesi">Final teslim ödemesi</option>
            <option value="Aylık bakım ve destek">Aylık bakım ve destek</option>
          </select>
        </label>
        <div class="actions">
          <button type="submit" class="button solid">WhatsApp ile ödeme &amp; fatura talep et</button>
        </div>
      </form>
    </div>
  </div>

  <div class="summary-box">
    <div>
      <h3>Seçili işlem özeti</h3>
      <p class="lead" style="font-size: 1rem; margin-top: 8px;">Kapsam ve tutar, yazılı teklifinizdeki şartlara göre kesinleştirilir.</p>
    </div>
    <ul class="summary-list">
      <li><span>Paket: <strong id="paySummaryPkg">Butik mağaza</strong></span></li>
      <li><span>Ortalama süre: <strong id="paySummaryWeeks">3–4 hafta</strong></span></li>
      <li><span>Online kart (iyzico / PayTR): <strong>Yakında</strong></span></li>
      <li><span>Sözleşme &amp; fatura: <strong>Teslim öncesi yazılı onay</strong></span></li>
    </ul>
    <a class="button" style="border-color: var(--rule); color: var(--night);" href="${WHATSAPP}?text=${encodeURIComponent('Merhaba, 11Hopem ödeme ve fatura süreci hakkında bilgi almak istiyorum.')}" ${EXTERNAL}>WhatsApp’tan doğrudan sor</a>
  </div>
</div>
</div></section>
<script src="${assets.portalJs}" defer></script>`;

  return layout({
    lang: 'tr',
    title: 'Ödeme ve Tahsilat | 11Hopem',
    desc: '11Hopem proje ödeme talebi, paket seçimi ve yakında aktif olacak online ödeme kuruluşu entegrasyonu.',
    canonical: `${SITE}/payment.html`,
    assets,
    body,
  });
}

export function renderStatusPage(assets: Assets) {
  const rows = projects
    .map((p) => {
      const group = p.own ? '11Hopem ürünü' : 'Müşteri işi';
      const link = p.url
        ? `<a href="${p.url}" ${EXTERNAL}>${p.url.replace(/^https?:\/\//, '')}</a>`
        : 'App Store (iOS / iPad)';
      const badge = p.url
        ? '<span class="status-badge ok">Yayında</span>'
        : '<span class="status-badge">Mağazada</span>';
      return `<tr><td><strong>${p.name}</strong></td><td>${group}</td><td>${link}</td><td>${badge}</td></tr>`;
    })
    .join('');

  const body = `<section class="head"><div class="wrap">
<h1>Sistem durumu</h1>
<p>11Hopem tarafından geliştirilen ve bugün yayında olan tüm web ve uygulama adreslerinin şeffaf listesi.</p>
</div></section>

<section class="section"><div class="wrap">
<div class="notice-box" style="margin-bottom: 32px;">
  <strong>Doğrulanabilir canlı bağlantılar</strong>
  <p>Bu sayfada yapay veya rastgele üretilmiş çalışma yüzdeleri gösterilmez. Her projenin gerçek adresini doğrudan açıp kontrol edebilirsiniz.</p>
</div>
<table class="status-table">
  <thead>
    <tr><th>Proje</th><th>Kategori</th><th>Adres</th><th>Durum</th></tr>
  </thead>
  <tbody>${rows}</tbody>
</table>
</div></section>`;

  return layout({
    lang: 'tr',
    title: 'Sistem Durumu | 11Hopem',
    desc: '11Hopem tarafından geliştirilen ve yayında olan projelerin şeffaf adres ve yayın durumu listesi.',
    canonical: `${SITE}/status.html`,
    assets,
    body,
  });
}
