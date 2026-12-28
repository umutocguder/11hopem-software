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

const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (form.ariaBusy === 'true') return;
    form.ariaBusy = 'true';
    const note = form.querySelector('[role="status"]');
    note.textContent = form.dataset.sending;
    const sent = await fetch(form.action, { method: 'POST', body: new FormData(form) }).then((r) => r.ok, () => false);
    form.ariaBusy = 'false';
    note.textContent = sent ? form.dataset.sent : form.dataset.failed;
    if (sent) form.reset();
  });
}
