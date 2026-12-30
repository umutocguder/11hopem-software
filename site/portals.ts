// Created by 11Hopem
import { layout, SITE } from './pages.ts';

type Assets = { css: string; js: string; portalJs: string; boardJs: string; boardCss: string };

export function renderTasksPage(assets: Assets) {
  const body = `<link rel="stylesheet" href="${assets.boardCss}">
<section class="head"><div class="wrap">
<h1>Müşteri portalı</h1>
<p>İsteğinizi kart olarak açın, hangi aşamada olduğunu panodan izleyin. Fiyat teklifiniz de burada.</p>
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

  <div id="portalVerify" class="summary-box hidden">
    <h2>E-posta adresinizi doğrulayın</h2>
    <p>Panonuzu ve teklifinizi yalnız siz görün diye adresinizi bir kez doğruluyoruz.</p>
    <div class="actions"><button type="button" id="btnVerifyEmail" class="button solid">Doğrulama e-postası gönder</button></div>
    <p id="portalVerifyMsg" class="portal-msg" role="status" aria-live="polite"></p>
  </div>

  <div id="portalData">
    <h2>İşleriniz</h2>
    <div id="portalBoard"></div>
    <section class="portal-quotes" aria-labelledby="quotesTitle">
      <h2 id="quotesTitle">Fiyat teklifleriniz</h2>
      <p id="portalQuoteMsg" class="portal-msg" role="status" aria-live="polite"></p>
      <div id="portalQuotes"></div>
    </section>
  </div>
</div>
</div></section>
<script src="${assets.boardJs}" defer></script>
<script src="${assets.portalJs}" defer></script>`;

  return layout({
    lang: 'tr',
    title: 'Müşteri portalı | 11Hopem',
    desc: '11Hopem müşterileri isteklerini kart olarak açar, işin hangi aşamada olduğunu panodan izler ve fiyat tekliflerini görür.',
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
