/* Mohamed Fawzy: portfolio behavior (vanilla JS, no dependencies). */
(function () {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- Header: scrolled state + mobile menu ---------- */
  const header = $('.site-header');
  const toggle = $('.nav-toggle');
  const menu = $('#nav-menu');

  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const setMenu = (open) => {
    header.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    $('.sr-only', toggle).textContent = open ? 'Close menu' : 'Open menu';
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && header.classList.contains('nav-open')) { setMenu(false); toggle.focus(); } });
  window.matchMedia('(min-width: 921px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

  /* ---------- Active section in nav ---------- */
  const navLinks = $$('.nav-links a');
  const sections = navLinks.map((a) => $(a.getAttribute('href'))).filter(Boolean);
  const setActive = (id) => navLinks.forEach((a) => {
    const on = a.getAttribute('href') === '#' + id;
    a.classList.toggle('is-active', on);
    if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
  });
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) setActive(en.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => spy.observe(s));
  }

  /* ---------- Card illustrations (decorative, not screenshots) ---------- */
  const grid = '<g class="viz-grid">' + [40, 80, 120, 160].map((y) => `<line x1="0" x2="400" y1="${y}" y2="${y}"/>`).join('') + '</g>';
  const B = '#5b93ff', C = '#38c6e8', W = 'rgba(255,255,255,.85)', F = 'rgba(255,255,255,.10)';
  const VIS = {
    model: `${grid}<g class="viz-anim" stroke="${B}" stroke-width="2" fill="none">
      <path d="M200 100 L95 55 M200 100 L305 55 M200 100 L95 150 M200 100 L305 150 M95 55 L95 150 M305 55 L305 150" stroke-opacity=".6"/>
      <rect x="160" y="78" width="80" height="44" rx="8" fill="${B}" fill-opacity=".9" stroke="none"/>
      <rect x="62" y="38" width="66" height="34" rx="7" fill="${F}"/><rect x="272" y="38" width="66" height="34" rx="7" fill="${F}"/>
      <rect x="62" y="133" width="66" height="34" rx="7" fill="${F}"/><rect x="272" y="133" width="66" height="34" rx="7" fill="${F}" stroke="${C}"/>
      <path d="M176 92h48M176 100h36M176 108h42" stroke="${W}" stroke-width="3" stroke-linecap="round"/></g>`,
    lines: `${grid}<g class="viz-anim" fill="none" stroke-width="3" stroke-linecap="round">
      <path d="M20 150 C80 140 110 90 160 100 S250 60 300 70 360 40 380 36" stroke="${B}"/>
      <path d="M20 165 C90 160 120 130 170 125 S260 120 300 100 350 95 380 80" stroke="${C}"/>
      <path d="M20 120 C70 125 120 140 170 135 S250 150 300 140 350 128 380 130" stroke="${W}" stroke-opacity=".6"/></g>
      <g fill="${F}" stroke="rgba(255,255,255,.25)"><rect x="280" y="150" width="96" height="30" rx="6"/></g>
      <g fill="${W}"><rect x="290" y="161" width="8" height="8" rx="2"/><rect x="304" y="162" width="56" height="6" rx="3" fill-opacity=".5"/></g>`,
    prototype: `<g class="viz-anim"><rect x="60" y="24" width="280" height="154" rx="10" fill="${F}" stroke="rgba(255,255,255,.25)"/>
      <rect x="60" y="24" width="280" height="22" rx="10" fill="${B}" fill-opacity=".85"/>
      <rect x="72" y="58" width="58" height="34" rx="6" fill="${F}"/><rect x="138" y="58" width="58" height="34" rx="6" fill="${F}"/><rect x="204" y="58" width="58" height="34" rx="6" fill="${F}"/>
      <rect x="270" y="58" width="58" height="108" rx="6" fill="rgba(255,255,255,.16)" stroke="${C}" stroke-dasharray="4 4"/>
      <path d="M78 160 V130 M98 160 V118 M118 160 V138 M138 160 V108 M158 160 V124 M178 160 V112 M198 160 V128 M218 160 V100 M238 160 V116" stroke="${C}" stroke-width="10" stroke-linecap="round" stroke-opacity=".8"/>
      <circle cx="300" cy="140" r="10" fill="${W}"/><path d="M296 130 l14 16 -6 0 3 8" stroke="${W}" stroke-width="2" fill="none"/></g>`,
    bars: `${grid}<g class="viz-anim">${[50, 90, 70, 120, 100, 140, 110, 150].map((h, i) => `<rect x="${40 + i * 42}" y="${180 - h}" width="24" height="${h}" rx="4" fill="${i === 5 ? C : B}" fill-opacity="${i === 5 ? 1 : .75}"/>`).join('')}</g>`,
    kpi: `<g class="viz-anim">${[0, 1, 2].map((i) => `<rect x="${30 + i * 118}" y="30" width="104" height="58" rx="8" fill="${F}" stroke="rgba(255,255,255,.18)"/><rect x="${42 + i * 118}" y="44" width="40" height="6" rx="3" fill="${W}" fill-opacity=".5"/><rect x="${42 + i * 118}" y="60" width="64" height="14" rx="4" fill="${i === 1 ? C : B}"/>`).join('')}
      <rect x="30" y="104" width="340" height="72" rx="8" fill="${F}" stroke="rgba(255,255,255,.18)"/>
      <path d="M44 160 L90 140 L136 148 L182 122 L228 130 L274 112 L320 118 L356 100" stroke="${C}" stroke-width="3" fill="none" stroke-linecap="round"/></g>`,
    area: `${grid}<g class="viz-anim"><path d="M0 170 C60 150 90 120 140 128 S230 90 280 96 350 60 400 54 L400 200 L0 200Z" fill="${B}" fill-opacity=".35"/>
      <path d="M0 170 C60 150 90 120 140 128 S230 90 280 96 350 60 400 54" stroke="${B}" stroke-width="3" fill="none"/>
      <path d="M0 184 C70 178 110 160 160 162 S250 140 300 142 360 124 400 120" stroke="${C}" stroke-width="2.5" fill="none" stroke-dasharray="6 6"/></g>`,
    flow: `<g class="viz-anim" stroke-linecap="round">
      <path d="M92 100 H150 M222 100 H280" stroke="${C}" stroke-width="3" stroke-dasharray="2 8"/>
      <rect x="30" y="72" width="62" height="56" rx="10" fill="${F}" stroke="rgba(255,255,255,.25)"/><rect x="150" y="66" width="72" height="68" rx="12" fill="${B}"/><rect x="280" y="72" width="90" height="56" rx="10" fill="${F}" stroke="rgba(255,255,255,.25)"/>
      <path d="M48 92h26M48 100h20M48 108h24" stroke="${W}" stroke-width="3" stroke-opacity=".6"/>
      <path d="M176 100 l10 10 l18 -22" stroke="${W}" stroke-width="5" fill="none" stroke-linejoin="round"/>
      <rect x="294" y="86" width="62" height="10" rx="4" fill="${W}" fill-opacity=".55"/><rect x="294" y="104" width="40" height="10" rx="4" fill="${C}"/></g>`,
    combo: `${grid}<g class="viz-anim">${[90, 110, 80, 130, 120, 150].map((h, i) => `<rect x="${46 + i * 56}" y="${180 - h}" width="30" height="${h}" rx="4" fill="${i === 2 ? '#e2687a' : B}" fill-opacity=".8"/>`).join('')}
      <path d="M61 70 L117 58 L173 104 L229 48 L285 56 L341 34" stroke="${C}" stroke-width="3" fill="none"/>${[[61, 70], [117, 58], [173, 104], [229, 48], [285, 56], [341, 34]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="${C}"/>`).join('')}</g>`,
    donut: `<g class="viz-anim"><circle cx="130" cy="100" r="58" fill="none" stroke="${F}" stroke-width="22"/>
      <circle cx="130" cy="100" r="58" fill="none" stroke="${B}" stroke-width="22" stroke-dasharray="270 365" transform="rotate(-90 130 100)"/>
      <circle cx="130" cy="100" r="58" fill="none" stroke="${C}" stroke-width="22" stroke-dasharray="58 365" stroke-dashoffset="-275" transform="rotate(-90 130 100)"/>
      ${[0, 1, 2, 3].map((i) => `<rect x="230" y="${52 + i * 26}" width="${130 - i * 22}" height="12" rx="6" fill="${i === 0 ? C : B}" fill-opacity="${i === 0 ? 1 : .7 - i * .12}"/>`).join('')}</g>`,
  };
  const visual = (key) => `<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${VIS[key] || VIS.bars}</svg>`;

  /* ---------- Projects ---------- */
  const projects = window.PORTFOLIO_PROJECTS || [];
  const repos = window.PORTFOLIO_REPOS || [];
  const icon = (id) => `<svg class="icon" aria-hidden="true"><use href="#${id}"/></svg>`;

  const linkHTML = (l, cls = 'p-link') => `<a class="${cls}" href="${esc(l.url)}" target="_blank" rel="noopener">${icon(l.type === 'video' ? 'i-play' : 'i-external')} ${esc(l.label)}<span class="sr-only"> (opens in a new tab)</span></a>`;

  const cardHTML = (p) => `
    <article class="p-card${p.featured ? ' p-card-featured' : ''} reveal" data-cats="${esc(p.categories.join(' '))}" id="project-${esc(p.id)}">
      <div class="p-visual${p.cover ? ' p-visual-img' : ''}">${p.cover ? `<img src="${esc(p.cover)}" alt="" loading="lazy" decoding="async">` : visual(p.visual)}${p.featured ? '<span class="p-flag">Featured</span>' : ''}${(p.images || []).length ? `<span class="p-shots">${p.images.length} screenshots</span>` : ''}</div>
      <div class="p-body">
        <p class="p-context"><span>${esc(p.context)}</span><span>${esc(p.year)}</span></p>
        <h3>${esc(p.title)}</h3>
        <p class="p-summary">${esc(p.summary)}</p>
        <ul class="p-tech" aria-label="Technologies">${p.tech.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        <div class="p-actions">
          ${p.detail ? `<button type="button" class="btn btn-outline" data-open="${esc(p.id)}">View details ${icon('i-arrow')}</button>` : ''}
          ${(p.links || []).map((l) => linkHTML(l)).join('')}
        </div>
      </div>
    </article>`;

  const featuredEl = $('#projects-featured');
  const gridEl = $('#projects-grid');
  featuredEl.innerHTML = projects.filter((p) => p.featured).map(cardHTML).join('');
  gridEl.innerHTML = projects.filter((p) => !p.featured).map(cardHTML).join('');

  $('#repo-list').innerHTML = repos.map((r) => `
    <li><a href="${esc(r.url)}" target="_blank" rel="noopener" title="${esc(r.text)}">
      <svg class="icon icon-brand" aria-hidden="true"><use href="#i-github"/></svg>
      <span class="repo-name">${esc(r.name)}</span>
      <span class="repo-type">${esc(r.type)} · ${esc(r.text)}</span>
      ${icon('i-external')}<span class="sr-only"> (GitHub, opens in a new tab)</span>
    </a></li>`).join('');

  /* Filters */
  const filterBtns = $$('.filter');
  const emptyEl = $('#projects-empty');
  filterBtns.forEach((btn) => btn.addEventListener('click', () => {
    const f = btn.dataset.filter;
    filterBtns.forEach((b) => { const on = b === btn; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', String(on)); });
    let shown = 0;
    $$('.p-card').forEach((card) => {
      const match = f === 'all' || card.dataset.cats.split(' ').includes(f);
      card.classList.toggle('is-hidden', !match);
      if (match) { shown++; card.classList.add('is-visible'); }
    });
    featuredEl.hidden = !$$('.p-card:not(.is-hidden)', featuredEl).length;
    gridEl.hidden = !$$('.p-card:not(.is-hidden)', gridEl).length;
    emptyEl.hidden = shown > 0;
  }));

  /* ---------- Project dialog ---------- */
  const dialog = $('#project-dialog');
  const content = $('#pd-content');
  let lastFocus = null;

  const list = (items) => `<ul class="pd-list">${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;
  const block = (title, html) => html ? `<section><h3>${title}</h3>${html}</section>` : '';

  function openProject(id, push = true) {
    const p = projects.find((x) => x.id === id);
    if (!p || !p.detail) return;
    const d = p.detail;
    const gallery = (p.images || []).length
      ? block('Screenshots', `<div class="pd-gallery">${p.images.map((im) => `<figure><a href="${esc(im.src)}" target="_blank" rel="noopener" title="Open full size"><img src="${esc(im.src)}" alt="${esc(im.alt)}" loading="lazy" decoding="async"></a><figcaption>${esc(im.caption || '')}</figcaption></figure>`).join('')}</div>`)
      : '';
    content.innerHTML = `
      <header class="pd-hero">
        <p class="p-context"><span>${esc(p.context)}</span><span>${esc(p.year)}</span></p>
        <h2 id="pd-title">${esc(p.title)}</h2>
        <p>${esc(p.summary)}</p>
      </header>
      <div class="pd-body">
        <div class="pd-two">
          ${block('Business problem', `<p>${esc(d.problem)}</p>`)}
          ${block('My contribution', `<p>${esc(d.role)}</p>`)}
        </div>
        ${gallery}
        ${block('Approach', d.approach && d.approach.length ? list(d.approach) : '')}
        ${block('Key features', d.features && d.features.length ? list(d.features) : '')}
        ${block('Outcome', d.outcomes && d.outcomes.length ? list(d.outcomes) : '')}
        ${block('Technologies', `<ul class="p-tech">${p.tech.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`)}
        ${d.note ? `<p class="pd-note">${esc(d.note)}</p>` : ''}
        ${(p.links || []).length ? `<div class="pd-footer">${p.links.map((l) => linkHTML(l, 'btn btn-primary')).join('')}</div>` : ''}
      </div>`;
    lastFocus = document.activeElement;
    dialog.showModal();
    document.body.classList.add('dialog-open');
    $('.pd-inner', dialog).scrollTop = 0;
    $('.pd-close', dialog).focus();
    if (push && history.replaceState) history.replaceState(null, '', '#project-' + id);
  }

  function closeProject() { if (dialog.open) dialog.close(); }
  dialog.addEventListener('close', () => {
    document.body.classList.remove('dialog-open');
    if (location.hash.startsWith('#project-') && history.replaceState) history.replaceState(null, '', '#projects');
    if (lastFocus) lastFocus.focus();
  });
  $('.pd-close', dialog).addEventListener('click', closeProject);
  dialog.addEventListener('click', (e) => { if (e.target === dialog) closeProject(); });
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-open]');
    if (btn) openProject(btn.dataset.open);
  });
  // Deep link: #project-<id>
  const deep = location.hash.match(/^#project-(.+)$/);
  if (deep) window.addEventListener('load', () => openProject(deep[1], false));

  /* ---------- Reveal on scroll ---------- */
  const reveals = $$('.reveal');
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach((el, i) => { el.style.transitionDelay = `${Math.min((i % 4) * 60, 180)}ms`; io.observe(el); });
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Contact form (mailto, validated) ---------- */
  const form = $('#contact-form');
  const status = $('#cf-status');
  const TO = 'Eng.MohammedHmalawy@gmail.com';
  const rules = {
    name: (v) => v.trim().length >= 2 || 'Please enter your name.',
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Please enter a valid email address.',
    message: (v) => v.trim().length >= 10 || 'Please write at least 10 characters.',
  };
  const check = (name) => {
    const input = form.elements[name];
    const res = rules[name](input.value);
    const field = input.closest('.field');
    const err = $('#cf-' + name + '-error');
    const ok = res === true;
    field.classList.toggle('has-error', !ok);
    input.setAttribute('aria-invalid', String(!ok));
    if (!ok) input.setAttribute('aria-describedby', err.id); else input.removeAttribute('aria-describedby');
    err.textContent = ok ? '' : res;
    return ok;
  };
  Object.keys(rules).forEach((n) => form.elements[n].addEventListener('blur', () => { if (form.elements[n].value) check(n); }));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    status.className = 'form-status';
    const results = Object.keys(rules).map(check);
    if (results.includes(false)) {
      status.textContent = 'Please fix the highlighted fields.';
      status.classList.add('is-error');
      form.querySelector('[aria-invalid="true"]').focus();
      return;
    }
    const name = form.elements.name.value.trim();
    const from = form.elements.email.value.trim();
    const msg = form.elements.message.value.trim();
    const subject = `Portfolio enquiry from ${name}`;
    const body = `${msg}\n\n${name}\n${from}`;
    window.location.href = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    status.textContent = `Your email app should now open with the message ready to send. If nothing opened, please email ${TO} directly.`;
    status.classList.add('is-success');
  });

  /* ---------- Misc ---------- */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
