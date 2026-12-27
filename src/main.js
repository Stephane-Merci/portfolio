import '@fontsource-variable/inter-tight';
import { config, ui, craft, projects, more, research, career, distinctions, certifications } from './content.js';

const $ = (s) => document.querySelector(s);
const root = document.documentElement;
let lang = root.lang === 'fr' ? 'fr' : 'en';
const t = (k) => ui[lang][k];
const L = (v) => (v && typeof v === 'object' ? v[lang] : v);
const save = (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } };
const still = matchMedia('(prefers-reduced-motion: reduce)');
const chips = (a) => `<ul class="chips">${a.map((s) => `<li>${L(s)}</li>`).join('')}</ul>`;
let stage = null;

/* ---------- theme ---------- */
function applyTheme() {
  const dark = root.dataset.theme === 'dark';
  $('#theme').setAttribute('aria-label', t(dark ? 'theme_light' : 'theme_dark'));
  $('#theme').title = t(dark ? 'theme_light' : 'theme_dark');
  $('meta[name=theme-color]').content = dark ? '#04140e' : '#eef3f0';
  stage?.theme();
}
$('#theme').onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  save('theme', root.dataset.theme);
  applyTheme();
};

/* ---------- the film's captions ---------- */
const film = () => { // same mapping as filmPosition() in watch.js
  const r = $('#craft').getBoundingClientRect();
  return Math.min(1, Math.max(0, (-r.top / (r.height - innerHeight) - 0.05) / 0.9)) * 4;
};
function renderCraft() {
  $('#chapters').innerHTML = craft.map((c) => `
    <article class="chapter"><h2>${L(c.name)}</h2><p>${L(c.text)}</p>${c.skills.length ? chips(c.skills) : ''}${c.cta ? `<a class="btn" href="#work">${t('hero_work')}</a>` : ''}</article>`).join('');
  $('#rail').setAttribute('aria-label', t('craft_steps'));
  $('#rail').innerHTML = craft.map((c, i) => `<button type="button" data-i="${i}">${L(c.step)}</button>`).join('');
}
$('#rail').onclick = (e) => {
  const i = e.target.dataset.i;
  if (i === undefined) return;
  const el = $('#craft');
  scrollTo({ top: el.offsetTop + (el.offsetHeight - innerHeight) * (0.05 + (i / 4) * 0.9), behavior: still.matches ? 'auto' : 'smooth' });
};
function moveCaptions() {
  const u = film();
  document.querySelectorAll('.chapter').forEach((e, i) => {
    const d = u - i;
    const o = Math.min(1, Math.max(0, (0.46 - Math.abs(d)) / 0.16));
    e.style.opacity = o;
    e.style.visibility = o ? 'visible' : 'hidden';
    e.style.transform = still.matches ? '' : `translateY(${-d * 190}px)`;
  });
  document.querySelectorAll('#rail button').forEach((b, i) => {
    b.toggleAttribute('data-done', i < Math.round(u));
    if (i === Math.round(u)) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
  });
}

/* ---------- project vitrine ---------- */
const drawings = {
  nova: () => `<svg viewBox="0 0 1600 900" aria-hidden="true">
    <defs><linearGradient id="n1" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#0d5b3d"/><stop offset="1" stop-color="#03140d"/></linearGradient></defs>
    <rect width="1600" height="900" fill="url(#n1)"/>
    <g fill="none" stroke="#d9b873" stroke-width="2" opacity=".5">${[220, 330, 440, 550, 660, 770].map((r) => `<circle cx="800" cy="450" r="${r}"/>`).join('')}</g>
    <rect x="590" y="60" width="420" height="780" rx="56" fill="#020b07" stroke="#e8ecea" stroke-width="6"/>
    <path d="M610 640 L760 380 H840 L990 640 V784 a36 36 0 0 1 -36 36 H646 a36 36 0 0 1 -36 -36Z" fill="#14432f"/>
    <path d="M800 400V800" stroke="#d9b873" stroke-width="6" stroke-dasharray="34 26"/>
    <g fill="none" stroke="#f4f6ea" stroke-width="6" stroke-linecap="round">
      <path d="M660 470v-40h40M800 430h40v40M840 610v40h-40M700 650h-40v-40"/></g>
    <circle cx="750" cy="490" r="26" fill="#e8ecea"/><path d="M710 640v-70a40 40 0 0 1 80 0v70z" fill="#e8ecea"/>
    <g transform="translate(800 200)" stroke="#d9b873" stroke-width="10" stroke-linecap="round">
      ${[24, 60, 100, 52, 120, 70, 100, 44, 24].map((h, i) => `<path d="M${(i - 4) * 32} ${-h / 2}v${h}"/>`).join('')}</g></svg>`,
  sales: () => `<svg viewBox="0 0 1600 900" aria-hidden="true">
    <defs><linearGradient id="s1" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f3f6f4"/><stop offset="1" stop-color="#cfdcd5"/></linearGradient></defs>
    <rect width="1600" height="900" fill="url(#s1)"/>
    <g stroke="#0b5d3b" opacity=".16" stroke-width="2">${[180, 320, 460, 600, 740].map((y) => `<path d="M0 ${y}H1600"/>`).join('')}</g>
    <path d="M1000 400C1140 330 1200 380 1300 280S1500 180 1600 90V470C1500 480 1420 440 1300 470S1120 450 1000 400Z" fill="#d9b873" opacity=".45"/>
    <path d="M0 690C90 640 130 720 220 650S360 520 450 580 600 640 690 510 830 420 890 460 960 430 1000 400" fill="none" stroke="#0b5d3b" stroke-width="12" stroke-linecap="round"/>
    <path d="M1000 400C1140 380 1200 420 1300 370S1500 320 1600 260" fill="none" stroke="#8c6520" stroke-width="12" stroke-dasharray="6 28" stroke-linecap="round"/>
    <circle cx="1000" cy="400" r="22" fill="#fff" stroke="#0b5d3b" stroke-width="10"/></svg>`,
  kabiri: () => {
    const node = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0-92 80-46V46L0 92-80 46V-46Z" fill="#0f4a34" stroke="#dfbf7f" stroke-width="5"/><path d="M-80-46 0 0 80-46M0 0V92" fill="none" stroke="#dfbf7f" stroke-width="3" opacity=".6"/></g>`;
    return `<svg viewBox="0 0 1600 900" role="img" aria-label="Kubernetes">
    <rect width="1600" height="900" fill="#071f17"/><g stroke="#2f7d5b" stroke-width="4" fill="none"><path d="M800 250 480 470M800 250 1120 470M480 470H1120"/><path d="M800 0V160" stroke="#dfbf7f" stroke-dasharray="4 16" stroke-linecap="round"/></g>
    ${node(800, 250)}${node(480, 470)}${node(1120, 470)}
    <g font-family="Inter Tight Variable, Helvetica, Arial" font-weight="600" text-anchor="middle"><text x="800" y="750" font-size="112" fill="#f4f6ea">${(84322).toLocaleString(lang)}</text><text x="800" y="815" font-size="36" fill="#8fb3a3">${lang === 'fr' ? 'requêtes, aucun échec' : 'requests, none failed'}</text></g></svg>`;
  },
  faces: () => {
    const f = (n) => n.toLocaleString(lang, { minimumFractionDigits: 2 });
    return `<svg viewBox="0 0 1600 900" role="img" aria-label="AUC ${f(0.61)} → ${f(0.93)}">
    <rect width="1600" height="900" fill="#0a1f18"/>
    <g fill="none" stroke="#2f7d5b" stroke-width="3">
      ${[430, 1170].map((x) => `<ellipse cx="${x}" cy="400" rx="200" ry="260"/><path d="M${x - 200} 400H${x + 200}M${x} 140V660M${x - 170} 270Q${x} 330 ${x + 170} 270M${x - 170} 530Q${x} 610 ${x + 170} 530M${x - 110} 185Q${x - 150} 400 ${x - 100} 625M${x + 110} 185Q${x + 150} 400 ${x + 100} 625"/>`).join('')}
      <path d="M630 400H970" stroke="#d9b873" stroke-width="5" stroke-dasharray="4 18" stroke-linecap="round"/></g>
    <g fill="#d9b873">${[430, 1170].map((x) => [[-85, -55], [85, -55], [0, 40], [-65, 130], [65, 130]].map(([a, b]) => `<circle cx="${x + a}" cy="${400 + b}" r="10"/>`).join('')).join('')}</g>
    <g font-family="Inter Tight Variable, Helvetica, Arial" font-weight="600" text-anchor="middle"><text x="800" y="800" font-size="104" fill="#f4f6ea"><tspan fill="#8fb3a3">${f(0.61)}</tspan> → ${f(0.93)}</text><text x="800" y="855" font-size="34" fill="#8fb3a3">AUC</text></g></svg>`;
  },
};
let cur = 0;
function renderWork() {
  $('#vitrine').innerHTML = projects.map((p, i) => `
    <figure class="card" data-i="${i}">${p.image ? `<img src="${p.image}" alt="${p.name}: ${L(p.kind)}" width="1600" height="900" draggable="false" loading="lazy" />` : drawings[p.id]()}
    <figcaption class="glass">${p.id === 'faces' ? p.name : t(p.badge || (p.image ? 'shot' : 'illus'))}</figcaption></figure>`).join('');
  $('#tabs').innerHTML = projects.map((p, i) => `<button type="button" data-i="${i}">${p.name}</button>`).join('');
  $('#prev').setAttribute('aria-label', t('prev'));
  $('#next').setAttribute('aria-label', t('next'));
  select(cur);
}
function select(i, drag = 0) {
  const n = projects.length;
  const moved = i !== cur;
  cur = (i + n) % n;
  document.querySelectorAll('.card').forEach((c, j) => {
    let d = j - cur;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    d += drag;
    const a = Math.abs(d);
    c.style.transform = `translate(-50%,-50%) translateX(${d * 58}%) translateZ(${-a * 300}px) rotateY(${Math.max(-1, Math.min(1, d)) * -38}deg)`;
    c.style.zIndex = 10 - Math.round(a * 2);
    c.style.opacity = a > 1.6 ? 0 : 1;
    c.classList.toggle('on', j === cur);
  });
  if (drag) return;
  document.querySelectorAll('#tabs button').forEach((b, j) => b.setAttribute('aria-pressed', j === cur));
  const tab = $(`#tabs [data-i="${cur}"]`);
  if (moved) $('#tabs').scrollTo({ left: tab.offsetLeft - $('#tabs').clientWidth / 2 + tab.offsetWidth / 2, behavior: still.matches ? 'auto' : 'smooth' });
  const p = projects[cur];
  $('#detail').innerHTML = `<div><h3>${p.name}</h3><p class="muted">${L(p.kind)}</p></div>
    <div><p>${L(p.text)}</p>${chips(p.stack)}${p.url ? `<a class="link" href="${p.url}" target="_blank" rel="noopener">${t(p.link || 'code')}<span class="sr"> (${p.name})</span></a>` : ''}</div>`;
}
$('#prev').onclick = () => select(cur - 1);
$('#next').onclick = () => select(cur + 1);
$('#tabs').onclick = (e) => e.target.dataset.i && select(+e.target.dataset.i);
{
  const v = $('#vitrine');
  let x0 = null, dx = 0;
  v.addEventListener('pointerdown', (e) => { x0 = e.clientX; dx = 0; });
  addEventListener('pointermove', (e) => {
    if (x0 === null) return;
    dx = e.clientX - x0;
    if (Math.abs(dx) > 6) { v.classList.add('drag'); select(cur, dx / (v.clientWidth * 0.5)); }
  });
  const end = (e) => {
    if (x0 === null) return;
    v.classList.remove('drag');
    const card = e.type === 'pointerup' && e.target.closest?.('.card');
    if (Math.abs(dx) > 60) select(cur - Math.sign(dx));
    else if (card && Math.abs(dx) < 6) select(+card.dataset.i);
    else select(cur);
    x0 = null;
  };
  addEventListener('pointerup', end);
  addEventListener('pointercancel', end);
}

/* ---------- more work and research ---------- */
const phone = `<svg class="phone" viewBox="0 0 300 560" aria-hidden="true"><rect x="8" y="8" width="284" height="544" rx="46" fill="#08160f" stroke="#e8ecea" stroke-width="5"/>
  <rect x="34" y="50" width="232" height="222" rx="12" fill="#cfe6cf"/><rect x="50" y="68" width="150" height="62" rx="14" fill="#fff"/><path d="M66 90h112M66 108h74" stroke="#0b5d3b" stroke-width="7" stroke-linecap="round"/>
  <rect x="90" y="146" width="160" height="106" rx="14" fill="#0b5d3b"/><path d="M108 170h122M108 190h104M108 210h122M108 230h60" stroke="#e8f5ea" stroke-width="7" stroke-linecap="round"/>
  <g fill="#1d3a2c">${[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => `<rect x="${42 + c * 76}" y="${312 + r * 54}" width="64" height="38" rx="14"/>`).join('')).join('')}</g><circle cx="150" cy="291" r="7" fill="#dfbf7f"/></svg>`;
function renderResearch() {
  $('#more').innerHTML = more.map((m) => `<li><a href="${m.url}" target="_blank" rel="noopener"><strong>${m.name}</strong><span>${L(m.text)}</span><span class="muted">${m.tech}</span></a></li>`).join('');
  $('#papers').innerHTML = research.map((r) => `<article class="paper glass ${r.id}">
    <div><p class="muted">${L(r.kind)}, ${r.year}</p><h3>${L(r.name)}</h3>${r.title ? `<p class="cite" lang="en">${r.title}</p>` : ''}<p>${L(r.text)}</p>
    <dl>${r.facts.map((f) => `<div><dt>${f[lang]}</dt><dd>${L(f.n)}</dd></div>`).join('')}</dl>
    ${r.stack ? chips(r.stack) : ''}${r.team ? `<p class="muted team">${t('research_with')} ${r.team}</p>` : ''}
    ${r.url ? `<a class="btn" href="${r.url}" target="_blank" rel="noopener">${t('research_read')}</a>` : ''}</div>${r.id === 'umurima' ? phone : ''}</article>`).join('');
}

/* ---------- career bezel ---------- */
const YEARS = [2021, 2022, 2023, 2024, 2025, 2026, 2027, 2028];
const STEP = 24;
function renderCareer() {
  let s = '<circle r="478"/><circle r="330"/>';
  for (let a = 0; a < 360; a += 4) s += `<path d="M${a % 24 ? 448 : 432} 0H466" transform="rotate(${a})"/>`;
  s += YEARS.map((y, i) => `<text x="385" transform="rotate(${-i * STEP})" data-y="${y}">${y}</text>`).join('');
  $('#bezel').innerHTML = s;
  $('#roles').innerHTML = career.map((c) => `<li data-y="${c.year}">
    <p class="when">${L(c.dates)}</p>
    <div><h3>${L(c.role)}</h3><p class="muted">${c.org}, ${L(c.place)}</p>${c.points.length ? `<ul>${c.points.map((p) => `<li>${L(p)}</li>`).join('')}</ul>` : ''}</div></li>`).join('');
  const list = (a) => a.map((d) => `<li><span>${L(d.name)}</span>${d.year ? `<span class="muted">${d.year}</span>` : ''}</li>`).join('');
  $('#dist').innerHTML = list(distinctions);
  $('#cert').innerHTML = list(certifications);
}

/* ---------- booking (Kigali is UTC+2 all year) ---------- */
const KGL = 2 * 36e5;
const B = config.booking;
const kNow = new Date(Date.now() + KGL);
let view = { y: kNow.getUTCFullYear(), m: kNow.getUTCMonth() };
let day = null;   // {y,m,d} in Kigali
let time = null;  // 'HH:MM' in Kigali
const at = (d, hm) => { const [h, m] = hm.split(':').map(Number); return new Date(Date.UTC(d.y, d.m, d.d, h, m) - KGL); };
const open = (d) => {
  if (!B.weekdays.includes(new Date(Date.UTC(d.y, d.m, d.d)).getUTCDay())) return [];
  const from = Date.now() + B.noticeHours * 36e5, to = Date.now() + B.daysAhead * 864e5;
  return B.times.filter((x) => at(d, x) >= from && at(d, x) <= to);
};
const fmt = (d, o) => new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', o).format(d);
const hm = (d, tz) => fmt(d, { hour: '2-digit', minute: '2-digit', timeZone: tz });

function renderCal() {
  const { y, m } = view;
  $('#month').textContent = fmt(new Date(Date.UTC(y, m, 1)), { month: 'long', year: 'numeric', timeZone: 'UTC' });
  $('#mprev').setAttribute('aria-label', t('book_month_prev'));
  $('#mnext').setAttribute('aria-label', t('book_month_next'));
  const end = new Date(Date.now() + B.daysAhead * 864e5 + KGL);
  $('#mprev').disabled = y === kNow.getUTCFullYear() && m === kNow.getUTCMonth();
  $('#mnext').disabled = y === end.getUTCFullYear() && m === end.getUTCMonth();
  let h = '';
  for (let i = 0; i < 7; i++) h += `<span class="wd">${fmt(new Date(Date.UTC(2024, 0, 1 + i)), { weekday: 'short', timeZone: 'UTC' }).slice(0, 3)}</span>`;
  const lead = (new Date(Date.UTC(y, m, 1)).getUTCDay() + 6) % 7;
  h += '<span></span>'.repeat(lead);
  const n = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  for (let d = 1; d <= n; d++) {
    const on = day && day.y === y && day.m === m && day.d === d;
    const label = fmt(new Date(Date.UTC(y, m, d)), { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
    h += `<button type="button" data-d="${d}" aria-label="${label}" aria-pressed="${!!on}" ${open({ y, m, d }).length ? '' : 'disabled'}>${d}</button>`;
  }
  $('#cal').innerHTML = h;
  renderSlots();
}
function renderSlots() {
  const el = $('#slots');
  if (!day) { el.innerHTML = `<p class="muted">${t('book_pick')}</p>`; return; }
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const key = `${day.y}-${day.m}-${day.d}`;
  el.innerHTML = `<div class="slot-row">${open(day).map((x) => {
    const s = at(day, x);
    const local = new Date(s);
    const shift = `${local.getFullYear()}-${local.getMonth()}-${local.getDate()}` === key ? '' : ` <small>${fmt(s, { weekday: 'short' })}</small>`;
    return `<button type="button" data-x="${x}" aria-pressed="${x === time}">${hm(s)}${shift}</button>`;
  }).join('')}</div><p class="muted">${t('book_tz')} (${zone.replace(/_/g, ' ')})${time ? `. ${time} ${t('book_kgl')}` : ''}</p>`;
}
function renderActions() {
  $('#actions').innerHTML = config.bookingUrl
    ? `<button class="btn" data-go="url">${t('book_confirm')}</button>`
    : `<button class="btn" data-go="google">${t('book_google')}</button><button type="button" class="btn ghost" data-go="mail">${t('book_mail')}</button>`;
}
const step = (n) => { const d = new Date(Date.UTC(view.y, view.m + n, 1)); view = { y: d.getUTCFullYear(), m: d.getUTCMonth() }; renderCal(); };
$('#mprev').onclick = () => step(-1);
$('#mnext').onclick = () => step(1);
$('#cal').onclick = (e) => {
  const d = +e.target.dataset.d;
  if (!d) return;
  day = { ...view, d };
  if (!open(day).includes(time)) { time = null; stage?.setSlot(null); }
  renderCal();
  $(`#cal [data-d="${d}"]`).focus({ preventScroll: true });
};
$('#slots').onclick = (e) => {
  const b = e.target.closest('[data-x]');
  if (!b) return;
  time = b.dataset.x;
  const [h, m] = time.split(':').map(Number);
  stage?.setSlot(h * 60 + m);
  renderSlots();
  $(`#slots [data-x="${time}"]`).focus({ preventScroll: true });
};
function book(kind) {
  const msg = $('#bmsg');
  const name = $('#bname').value.trim(), topic = $('#btopic').value.trim();
  if (!day || !time) { msg.textContent = t('book_need'); return; }
  if (kind === 'url') { window.open(config.bookingUrl, '_blank', 'noopener'); return; }
  if (!name) { msg.textContent = t('book_need_name'); $('#bname').focus(); return; }
  const s = at(day, time), e = new Date(+s + B.minutes * 6e4);
  const when = `${fmt(s, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}, ${hm(s)}`;
  if (kind === 'google') {
    const z = (d) => d.toISOString().replace(/[-:]|\.\d{3}/g, '');
    const q = new URLSearchParams({ action: 'TEMPLATE', text: `${t('book_event')} / ${name}`, dates: `${z(s)}/${z(e)}`, details: topic, add: config.email });
    window.open(`https://calendar.google.com/calendar/render?${q}`, '_blank', 'noopener');
  } else {
    const kgl = `${fmt(s, { weekday: 'short', timeZone: 'Africa/Kigali' })} ${time}`;
    const body = t('book_mail_body').replace('{when}', () => when).replace('{kgl}', () => kgl).replace('{topic}', () => topic || '-').replace('{name}', () => name);
    location.href = `mailto:${config.email}?subject=${encodeURIComponent(`${t('book_event')}, ${when}`)}&body=${encodeURIComponent(body)}`;
  }
  msg.textContent = t('book_ready');
}
$('#book').onsubmit = (e) => { e.preventDefault(); book(e.submitter?.dataset.go || (config.bookingUrl ? 'url' : 'google')); };
$('#actions').onclick = (e) => { if (e.target.dataset.go === 'mail') book('mail'); };

/* ---------- language ---------- */
function applyLang() {
  root.lang = lang;
  document.title = t('title');
  document.querySelectorAll('[data-t]').forEach((e) => { e.textContent = t(e.dataset.t); });
  document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  $('#bmsg').textContent = '';
  renderCraft(); renderWork(); renderResearch(); renderCareer(); renderCal(); renderActions(); applyTheme(); onScroll();
}
document.querySelectorAll('[data-lang]').forEach((b) => { b.onclick = () => { lang = b.dataset.lang; save('lang', lang); applyLang(); }; });
document.querySelectorAll('[data-cv]').forEach((a) => { a.href = config.cv; });
document.querySelectorAll('[data-github]').forEach((a) => { a.href = config.github; a.target = '_blank'; a.rel = 'noopener'; });
document.querySelectorAll('[data-linkedin]').forEach((a) => { a.href = config.linkedin; a.target = '_blank'; a.rel = 'noopener'; });
document.querySelectorAll('[data-mail]').forEach((a) => { a.href = `mailto:${config.email}`; a.textContent = config.email; });

/* ---------- scroll-driven states ---------- */
let queued = false;
function onScroll() {
  queued = false;
  const vh = innerHeight;
  moveCaptions();
  let y = career[0].year, best = Infinity;
  document.querySelectorAll('#roles > li').forEach((e) => {
    const r = e.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - vh / 2);
    if (d < best) { best = d; y = +e.dataset.y; }
  });
  $('#bezel').style.transform = `rotate(${YEARS.indexOf(y) * STEP}deg)`;
  document.querySelectorAll('#bezel text').forEach((e) => e.classList.toggle('on', +e.dataset.y === y));
  const a = $('.about').getBoundingClientRect();
  const q = Math.max(-1, Math.min(1, (a.top + a.height / 2 - vh / 2) / vh));
  if (!still.matches) $('.about-photo img').style.transform = `perspective(1400px) rotateY(${14 + q * 14}deg) rotateX(${q * -8}deg)`;
}
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener('resize', onScroll);

const tick = () => { $('#kigali').textContent = new Date(Date.now() + KGL).toISOString().slice(11, 16); };
tick();
setInterval(tick, 5000);
applyLang();

import('./watch.js')
  .then((m) => m.createStage($('#stage')))
  .then((s) => { stage = s; if (time) { const [h, m] = time.split(':').map(Number); s.setSlot(h * 60 + m); } })
  .catch((e) => { console.warn('3D view unavailable', e); root.classList.add('no3d'); });
