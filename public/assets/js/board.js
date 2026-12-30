// Created by 11Hopem
// The work board, drawn the same way in the client portal and on the admin page.
// load() gives { cards, customers? }, send(change) makes one change; the server decides what is allowed.
window.hopemBoard = (root, { staff = false, load, send }) => {
  const COLUMNS = { new: 'Sırada', doing: 'Yapılıyor', review: 'Kontrol ve onay', done: 'Tamamlandı' };
  const KINDS = { bug: 'Hata', feature: 'Yeni özellik', change: 'Değişiklik', content: 'İçerik ve görsel' };
  const LEVELS = { normal: 'Normal', high: 'Öncelikli', urgent: 'Acil' };
  const FIRST = 15, EVERY = 30_000;

  let cards = [], customers = [], shown = '', who = '', find = '', allDone = false, drag = null, opened = null, timer = 0, lost = false;

  const make = (tag, more = {}, ...inside) => {
    const { on = {}, ...rest } = more, el = Object.assign(document.createElement(tag), rest);
    for (const [name, run] of Object.entries(on)) el.addEventListener(name, run);
    el.append(...inside.filter((part) => part != null));
    return el;
  };
  const button = (text, run, className = 'board-button') => make('button', { type: 'button', textContent: text, className, on: { click: run } });
  const select = (name, options, value) => {
    const el = make('select', { name }, ...Object.entries(options).map(([key, text]) => make('option', { value: key, textContent: text })));
    el.value = value;
    return el;
  };
  const field = (text, el) => make('label', {}, text, el);
  const when = (ms) => new Date(ms).toLocaleString('tr-TR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
  const low = (text) => text.toLocaleLowerCase('tr');
  const nameOf = (email) => customers.find((one) => one.email === email)?.name || email;
  const arrived = (card) => card.trail.findLast((event) => event.column)?.at ?? card.at;
  const said = (card) => card.trail.filter((event) => event.text);
  // The other side wrote last, so this side owes an answer.
  const waiting = (card) => card.column !== 'done' && (said(card).at(-1)?.by === 'client') === staff && said(card).length > 0;
  const inColumn = (list, column) => list.filter((card) => card.column === column)
    .sort((a, b) => column === 'done' ? arrived(b) - arrived(a) : a.rank - b.rank);

  const message = make('p', { className: 'board-message', role: 'status' });
  const tell = (text, bad = false) => { message.textContent = text; message.classList.toggle('bad', bad); };
  const people = make('div', { className: 'board-people', role: 'group', ariaLabel: 'Müşteri seçin' });
  const board = make('div', { className: 'board', tabIndex: 0, role: 'group', ariaLabel: 'İş panosu' });
  const search = make('input', { type: 'search', placeholder: 'Kartlarda ara', ariaLabel: 'Kartlarda ara', on: { input: () => { find = low(search.value.trim()); draw(); } } });
  const dialog = make('dialog', { className: 'board-dialog', on: {
    close: () => { opened = null; dialog.replaceChildren(); },
    click: (event) => { if (event.target === dialog && !dialog.querySelector('form[data-typing]')) dialog.close(); },
    input: (event) => event.target.form?.toggleAttribute('data-typing', true),
  } });
  root.classList.add('board-root');
  root.replaceChildren(make('div', { className: 'board-tools' }, button('Yeni kart', () => write(), 'board-button solid'), search, staff ? button('Müşteri ekle', addCustomer) : null, message), ...(staff ? [people] : []), board, dialog);

  function drawPeople() {
    const chip = (email, name) => {
      const own = cards.filter((card) => !email || card.email === email), left = own.filter((card) => card.column !== 'done').length;
      const el = button(name, () => { who = email; draw(); }, 'board-chip');
      el.setAttribute('aria-pressed', String(who === email));
      el.append(make('span', { textContent: String(left), title: `${left} açık iş` }));
      return el;
    };
    const chosen = customers.find((one) => one.email === who);
    people.replaceChildren(chip('', 'Bütün müşteriler'), ...customers.toSorted((a, b) => nameOf(a.email).localeCompare(nameOf(b.email), 'tr')).map((one) => chip(one.email, nameOf(one.email))));
    if (chosen) people.append(make('p', {}, chosen.name ? `${chosen.email} ` : '', button('Adı düzelt', () => addCustomer(null, chosen), 'board-link'), cards.some((card) => card.email === who) ? null : button('Listeden çıkar', async () => {
      const email = who;
      if (await change({ do: 'forget', email })) { who = ''; await refresh(); }
    }, 'board-link')));
  }

  function drawCard(card) {
    const el = make('article', { className: 'board-card', draggable: staff, on: {
      dragstart: (event) => { drag = card.id; event.dataTransfer.effectAllowed = 'move'; event.dataTransfer.setData('text/plain', card.title); el.classList.add('dragged'); },
      dragend: () => { drag = null; draw(); },
      click: () => show(card.id),
    } });
    el.dataset.id = card.id;
    const open = make('button', { type: 'button', textContent: card.title });
    const notes = said(card).length;
    el.append(make('h4', {}, open));
    if (staff && !who) el.append(make('p', { className: 'board-owner', textContent: nameOf(card.email) }));
    el.append(make('p', { className: 'board-facts' },
      card.level === 'normal' ? null : make('b', { className: card.level, textContent: LEVELS[card.level] }),
      make('span', { textContent: KINDS[card.kind] }),
      notes ? make('span', { textContent: `${notes} yorum` }) : null,
      waiting(card) ? make('b', { className: 'waiting', textContent: staff ? 'Müşteri yazdı' : 'Size yazıldı' }) : null));
    return el;
  }

  function draw() {
    if (staff) drawPeople();
    const list = cards.filter((card) => (!who || card.email === who) && (!find || low(`${card.title} ${card.text} ${staff ? nameOf(card.email) : ''}`).includes(find)));
    const focused = document.activeElement?.closest?.('.board-card')?.dataset.id;
    board.replaceChildren(...Object.entries(COLUMNS).map(([column, title]) => {
      const own = inColumn(list, column), few = column === 'done' && !allDone ? own.slice(0, FIRST) : own;
      const box = make('div', { className: 'board-list' }, ...few.map(drawCard));
      if (!own.length) box.append(make('p', { className: 'board-empty', textContent: find ? 'Aramaya uyan kart yok.' : column === 'new' && !staff && !list.length ? 'İlk kartınızı ekleyin, süreci buradan izleyin.' : 'Kart yok.' }));
      const section = make('section', {}, make('h3', {}, title, make('span', { textContent: String(own.length) })), box);
      section.setAttribute('aria-label', `${title}, ${own.length} kart`);
      if (few.length < own.length) section.append(button(`${own.length - few.length} kart daha göster`, () => { allDone = true; draw(); }, 'board-add'));
      if (staff || column === 'new') section.append(button('+ Kart ekle', () => write(null, column), 'board-add'));
      if (staff) dropInto(section, box, column);
      return section;
    }));
    if (focused) board.querySelector(`[data-id="${focused}"] button`)?.focus({ preventScroll: true });
  }

  function dropInto(section, box, column) {
    const place = (y) => [...box.querySelectorAll('.board-card:not(.dragged)')].find((el) => { const r = el.getBoundingClientRect(); return y < r.top + r.height / 2; });
    section.addEventListener('dragover', (event) => {
      if (!drag) return;
      event.preventDefault();
      const dragged = board.querySelector('.dragged');
      box.querySelector('.board-empty')?.remove();
      if (dragged) box.insertBefore(dragged, place(event.clientY) ?? null);
    });
    section.addEventListener('drop', (event) => {
      if (!drag) return;
      event.preventDefault();
      const id = drag, rank = (el) => cards.find((card) => card.id === el?.dataset.id)?.rank;
      const dragged = box.querySelector('.dragged'), before = rank(dragged?.previousElementSibling), after = rank(dragged?.nextElementSibling);
      move(id, column, before === undefined ? (after === undefined ? Date.now() : after - 1) : after === undefined ? Math.max(before + 1, Date.now()) : (before + after) / 2);
    });
  }

  async function change(body) {
    try {
      const answer = await send(body);
      if (answer.card) cards = [answer.card, ...cards.filter((card) => card.id !== answer.card.id)];
      if (answer.removed) cards = cards.filter((card) => card.id !== answer.removed);
      tell('');
      draw();
      return answer;
    } catch (error) {
      tell(error.message, true);
      dialog.querySelector('.board-error')?.replaceChildren(error.message);
      draw();
      return null;
    }
  }
  const move = (id, column, rank = Date.now()) => {
    const card = cards.find((one) => one.id === id);
    Object.assign(card, { column, rank });
    return change({ do: 'move', id, column, rank }).then((answer) => { if (!answer) { shown = ''; refresh(); } return answer; });
  };

  const present = (...inside) => {
    dialog.replaceChildren(make('div', { className: 'board-sheet' }, button('Kapat', () => dialog.close(), 'board-link board-close'), ...inside, make('p', { className: 'board-error', role: 'alert' })));
    if (!dialog.open) dialog.showModal();
  };
  const form = (label, run, ...inside) => make('form', { on: { submit: async (event) => {
    event.preventDefault();
    const el = event.currentTarget, go = el.querySelector('[type=submit]');
    go.disabled = true;
    await run(Object.fromEntries(new FormData(el)), el);
    go.disabled = false;
  } } }, ...inside, make('button', { type: 'submit', textContent: label, className: 'board-button solid' }));

  /** The form of a new card, or of one that is being corrected. */
  function write(card = null, column = 'new') {
    const mine = Object.fromEntries(customers.map((one) => [one.email, nameOf(one.email)]));
    if (staff && !card && !customers.length) { addCustomer(); return; }
    opened = null;
    present(make('h3', { textContent: card ? 'Kartı düzelt' : 'Yeni kart' }), form(card ? 'Kaydet' : 'Kartı ekle', async (data) => {
      const answer = await change(card ? { do: 'edit', id: card.id, ...data } : { do: 'create', column, ...data });
      if (!answer) return;
      if (card) show(card.id); else dialog.close();
    },
    staff && !card ? field('Müşteri', select('email', mine, who || customers[0].email)) : null,
    field('Başlık', make('input', { name: 'title', maxLength: 160, required: true, value: card?.title ?? '', placeholder: 'Örnek: İletişim formu telefonda açılmıyor' })),
    field('Açıklama', make('textarea', { name: 'text', rows: 6, maxLength: 5000, value: card?.text ?? '', placeholder: 'Ne istediğinizi ya da ne olduğunu yazın. Hata ise hangi sayfada ve hangi cihazda gördüğünüzü ekleyin.' })),
    make('div', { className: 'board-pair' }, field('Tür', select('kind', KINDS, card?.kind ?? 'change')), field('Öncelik', select('level', LEVELS, card?.level ?? 'normal')))));
    dialog.querySelector('[name=title]').focus();
  }

  function addCustomer(_, known) {
    opened = null;
    present(make('h3', { textContent: known ? 'Müşterinin adını düzelt' : 'Müşteri ekle' }),
      make('p', { textContent: 'E-posta, müşterinin portala girdiği hesapla aynı olmalı. Kartlarını o hesapla görür.' }),
      form('Kaydet', async (data) => {
        if (!(await change({ do: 'customer', ...data }))) return;
        who = data.email.trim().toLowerCase();
        dialog.close();
        await refresh();
      },
      field('Müşteri ya da firma adı', make('input', { name: 'name', maxLength: 120, required: true, value: known?.name ?? '' })),
      field('Portal e-postası', make('input', { name: 'email', type: 'email', required: true, value: known?.email ?? '', readOnly: Boolean(known) }))));
    dialog.querySelector('[name=name]').focus();
  }

  const byName = (event) => event.by === 'bot' ? 'Otomasyon' : event.by === 'client' ? (staff ? 'Müşteri' : 'Siz') : (staff ? 'Siz' : '11Hopem');
  const drawTrail = (card) => make('ol', { className: 'board-trail' }, ...card.trail.map((event) => event.text
    ? make('li', { className: (event.by === 'client') === staff ? 'said' : 'said own' }, make('b', { textContent: byName(event) }), make('time', { textContent: when(event.at) }), make('p', { textContent: event.text }))
    : make('li', {}, event.at === card.at ? `Kart açıldı, ${when(event.at)}` : `${COLUMNS[event.column]} aşamasına geçti, ${when(event.at)}`)));
  const drawStage = (card) => make('ol', { className: 'board-stage', ariaLabel: 'Aşama' }, ...Object.entries(COLUMNS).map(([key, title]) => {
    const el = make('li', { textContent: title });
    if (key === card.column) el.setAttribute('aria-current', 'step');
    return el;
  }));

  function show(id) {
    const card = cards.find((one) => one.id === id);
    if (!card) return;
    opened = id;
    const free = staff || card.column === 'new';
    const stage = staff ? field('Aşama', select('column', COLUMNS, card.column)) : drawStage(card);
    stage.classList.add('board-where');
    if (staff) stage.querySelector('select').addEventListener('change', async (event) => { await move(id, event.target.value); show(id); });
    present(make('h3', { textContent: card.title }),
      make('p', { className: 'board-facts' }, staff ? make('span', { textContent: nameOf(card.email) }) : null, make('span', { textContent: KINDS[card.kind] }), make('span', { textContent: LEVELS[card.level] }), make('span', { textContent: when(card.at) })),
      stage,
      card.text ? make('p', { className: 'board-text', textContent: card.text }) : null,
      free ? make('p', { className: 'board-acts' }, button('Düzelt', () => write(card), 'board-link'), button('Sil', async () => {
        if (confirm(`"${card.title}" kartı yorumlarıyla silinsin mi? Geri alınamaz.`) && await change({ do: 'remove', id })) dialog.close();
      }, 'board-link')) : null,
      make('h4', { textContent: 'Süreç ve yorumlar' }), drawTrail(card),
      form('Yorumu gönder', async (data, el) => {
        if (!(await change({ do: 'comment', id, text: data.text }))) return;
        el.reset();
        el.removeAttribute('data-typing');
        renew();
      }, field('Yorum yazın', make('textarea', { name: 'text', rows: 3, maxLength: 3000, required: true }))));
  }
  // Brings an open card up to date without touching what is being typed.
  const renew = () => {
    const card = opened && cards.find((one) => one.id === opened);
    if (!card) return;
    dialog.querySelector('.board-trail')?.replaceWith(drawTrail(card));
    if (staff) dialog.querySelector('.board-where select').value = card.column;
    else dialog.querySelector('.board-stage').replaceWith(Object.assign(drawStage(card), { className: 'board-stage board-where' }));
  };

  let asked = 0;
  async function refresh() {
    const mine = ++asked;
    try {
      const got = await load();
      if (mine !== asked || drag) return;
      const text = JSON.stringify(got);
      if (lost) { lost = false; tell(''); }
      if (text === shown) return;
      shown = text;
      cards = got.cards;
      customers = got.customers ?? [];
      draw();
      renew();
    } catch (error) {
      if (mine === asked) { lost = true; tell(error.message, true); }
    }
  }
  const again = () => { if (timer && !document.hidden) refresh(); };
  document.addEventListener('visibilitychange', again);

  return {
    start() { draw(); clearInterval(timer); timer = setInterval(again, EVERY); return refresh(); },
    stop() { clearInterval(timer); timer = 0; asked++; cards = []; customers = []; shown = ''; who = ''; if (dialog.open) dialog.close(); draw(); },
  };
};
