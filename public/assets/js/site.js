// Created by 11Hopem
const drops = document.querySelectorAll('.drop');
const closeDrops = (except) => drops.forEach((d) => { if (d !== except) d.open = false; });
document.addEventListener('click', (e) => closeDrops(e.target.closest('.drop')));
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  const open = [...drops].find((d) => d.open);
  closeDrops();
  open?.querySelector('summary').focus();
});

document.querySelectorAll('.mark').forEach((mark) => {
  const image = mark.querySelector('img');
  const sound = new Audio();
  let runs = 0;
  const restart = () => {
    mark.querySelector('source')?.remove();
    image.src = `/assets/images/brand/logo-intro.svg?${++runs}`;
  };
  mark.addEventListener('click', () => {
    sound.src = '/assets/audio/logo-intro.mp3';
    sound.play().then(restart, restart);
  });
});

const form = document.getElementById('contactForm');
if (form) {
  const params = new URLSearchParams(location.search);
  const wanted = params.get('package');
  const scope = params.get('scope');
  const option = [...form.formNeed.options].find((o) => wanted && o.dataset.package === wanted);
  if (option) option.selected = true;
  if (scope && form.formMessage && !form.formMessage.value) form.formMessage.value = scope;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (form.formHoneypot.value) return;
    const company = form.formCompany.value.trim();
    const text = [
      form.dataset.greeting,
      form.formName.value.trim() + (company && `, ${company}`),
      form.formNeed.value,
      form.formMessage.value.trim(),
    ].join('\n\n');
    location.assign(`${form.action}?text=${encodeURIComponent(text)}`);
  });
}

const estRoot = document.querySelector?.('[data-estimator]');
if (estRoot) {
  const outEl = document.getElementById('estWeeksOut');
  const listEl = document.getElementById('estScopeList');
  const ctaEl = document.getElementById('estCtaLink');
  const contactUrl = estRoot.dataset.contactUrl || '/contact.html';

  const recalc = () => {
    const typeBtn = estRoot.querySelector('[data-est-type].active');
    const modeBtn = estRoot.querySelector('[data-est-mode].active');
    const modBtns = [...estRoot.querySelectorAll('[data-est-mod].active')];
    const minBase = Number(typeBtn?.dataset.min || 4);
    const maxBase = Number(typeBtn?.dataset.max || 6);
    const mult = Number(modeBtn?.dataset.mult || 1);
    const extra = modBtns.reduce((sum, b) => sum + Number(b.dataset.add || 1), 0);
    const minW = Math.max(2, Math.round((minBase + extra) * mult));
    const maxW = Math.max(minW + 1, Math.round((maxBase + extra) * mult));
    if (outEl) outEl.textContent = `${minW}–${maxW}`;

    const items = [
      typeBtn?.textContent.trim(),
      ...modBtns.map((b) => b.textContent.trim()),
      modeBtn?.textContent.trim(),
    ].filter(Boolean);

    if (listEl) {
      listEl.replaceChildren();
      items.forEach((txt) => {
        const li = document.createElement('li');
        const sp = document.createElement('span');
        sp.textContent = txt;
        li.appendChild(sp);
        listEl.appendChild(li);
      });
    }
    if (ctaEl) {
      const pkg = typeBtn?.dataset.estType || 'custom';
      const summary = `${items.join(' · ')} (${minW}–${maxW} ${estRoot.dataset.weeksUnit || 'hafta'})`;
      ctaEl.href = `${contactUrl}?package=${encodeURIComponent(pkg)}&scope=${encodeURIComponent(summary)}`;
    }
  };

  estRoot.querySelectorAll('[data-est-type]').forEach((btn) => {
    btn.addEventListener('click', () => {
      estRoot.querySelectorAll('[data-est-type]').forEach((b) => { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
      btn.classList.add('active'); btn.setAttribute('aria-pressed', 'true');
      recalc();
    });
  });

  estRoot.querySelectorAll('[data-est-mod]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const active = btn.classList.toggle('active');
      btn.setAttribute('aria-pressed', String(active));
      recalc();
    });
  });

  estRoot.querySelectorAll('[data-est-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      estRoot.querySelectorAll('[data-est-mode]').forEach((b) => { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
      btn.classList.add('active'); btn.setAttribute('aria-pressed', 'true');
      recalc();
    });
  });

  recalc();
}
