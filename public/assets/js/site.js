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
  const wanted = new URLSearchParams(location.search).get('package');
  const option = [...form.formNeed.options].find((o) => wanted && o.dataset.package === wanted);
  if (option) option.selected = true;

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
