/* main.js — navigation, hours, contact, gallery */
document.addEventListener('DOMContentLoaded', () => {
  const d = Store.load(), r = d.restaurant;
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

  // Mobile nav
  const nav = $('#nav'), burger = $('#burger');
  burger.addEventListener('click', () => { const o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
  $$('#nav a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); burger.setAttribute('aria-expanded', false); }));
  window.addEventListener('scroll', () => $('.header').classList.toggle('solid', scrollY > 40), { passive: true });

  // Contact data
  const tel = r.phone.replace(/[^\d+]/g, '');
  $$('[data-phone]').forEach(a => { a.href = 'tel:' + tel; if (a.dataset.phone === 'text') a.textContent = r.phone; });
  $$('[data-address]').forEach(e => e.textContent = r.address);
  $$('[data-maps]').forEach(a => a.href = r.mapsUrl);
  $$('[data-note]').forEach(e => e.textContent = r.note);
  $$('[data-email]').forEach(e => { if (r.email) { e.innerHTML = `<a href="mailto:${esc(r.email)}">${esc(r.email)}</a>`; } else e.closest('.row')?.remove(); });

  // Hours (today highlighted)
  const today = (new Date().getDay() + 6) % 7;
  const html = d.hours.map((h, i) => `<li class="${i === today ? 'today' : ''}"><span>${esc(h.day)}</span><span>${h.closed ? 'Geschlossen' : (h.open && h.close ? `${esc(h.open)} – ${esc(h.close)} Uhr` : 'Zeiten folgen')}</span></li>`).join('');
  $$('.hours-list').forEach(u => u.innerHTML = html);

  // Gallery with graceful fallback when image file is missing
  $('#gallery-grid').innerHTML = d.gallery.map(g => `<figure><img src="${esc(g.src)}" alt="${esc(g.label)}" loading="lazy" onerror="this.remove()"><figcaption>${esc(g.label)}</figcaption></figure>`).join('');
  $('#year').textContent = new Date().getFullYear();
  initMenu();
});
