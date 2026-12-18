/* menu.js — public menu rendering */
function initMenu() {
  const data = Store.load();
  const tabs = document.getElementById('menu-tabs'), grid = document.getElementById('menu-grid');
  if (!tabs || !grid) return;
  const cats = data.categories.filter(c => data.products.some(p => p.cat === c.id && p.active));
  let current = cats[0]?.id;

  const card = p => {
    const img = p.image ? `<img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy">` : `<span class="ph">${esc((p.nr || '').toString().replace(/^[a-z]/, ''))}</span>`;
    const price = (l, v) => v == null || v === '' ? '' : `<span class="pr">${l ? `<small>${esc(l)}</small>` : ''}${euro(v)}</span>`;
    return `<article class="item"><div class="thumb ${p.image ? '' : 'noimg'}">${img}</div>
      <div class="info"><h3>${esc(p.name)}</h3>${p.desc ? `<p>${esc(p.desc)}</p>` : ''}</div>
      <div class="prices">${price(p.label, p.price)}${price(p.label2, p.price2)}</div></article>`;
  };
  const render = () => {
    tabs.innerHTML = cats.map(c => `<button role="tab" class="${c.id === current ? 'on' : ''}" data-id="${esc(c.id)}">${esc(c.name)}</button>`).join('');
    grid.innerHTML = data.products.filter(p => p.cat === current && p.active).map(card).join('') || '<p class="muted">Keine Produkte verfügbar.</p>';
  };
  tabs.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { current = b.dataset.id; render(); } });
  render();
}
