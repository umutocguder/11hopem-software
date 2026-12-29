// Created by 11Hopem
import { layout, SITE } from './pages.ts';
import { projects } from './projects.ts';

type Assets = { css: string; js: string; portalJs: string };

export function renderTasksPage(assets: Assets) {
  const projectOptions = projects
    .map((p) => `<option value="${p.name}">${p.name}</option>`)
    .join('');

  const body = `<section class="head"><div class="wrap">
<h1>Müşteri portalı</h1>
<p>Size verilen fiyat teklifini görün, hata ve taleplerinizi açın, işin hangi aşamada olduğunu izleyin.</p>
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

  <section class="portal-quotes" aria-labelledby="quotesTitle">
    <h2 id="quotesTitle">Fiyat teklifleriniz</h2>
    <p id="portalQuoteMsg" class="portal-msg" role="status" aria-live="polite"></p>
    <button type="button" id="btnVerifyEmail" class="button solid hidden">Doğrulama e-postası gönder</button>
    <div id="portalQuotes"></div>
  </section>

  <h2>İşleriniz</h2>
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
<h1>Ödeme: çok yakında</h1>
<p>Online ödeme ekranımız çok yakında burada açılacak.</p>
</div></section>`;

  return layout({
    lang: 'tr',
    title: 'Ödeme: çok yakında | 11Hopem',
    desc: '11Hopem online ödeme ekranı çok yakında burada açılacak.',
    canonical: `${SITE}/payment.html`,
    assets,
    body,
  });
}
