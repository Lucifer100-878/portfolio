'use strict';

/* ===== TEMA ===== */
const html     = document.documentElement;
const themeBtn = document.getElementById('themeBtn');

const MOON_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
const SUN_SVG  = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;

function applyTheme(dark) {
  if (dark) {
    html.setAttribute('data-theme', 'dark');
    themeBtn.innerHTML = SUN_SVG;
    themeBtn.setAttribute('title', 'Açıq rejimə keç');
  } else {
    html.setAttribute('data-theme', 'light');
    themeBtn.innerHTML = MOON_SVG;
    themeBtn.setAttribute('title', 'Tünd rejimə keç');
  }
}

const savedTheme = localStorage.getItem('theme');
applyTheme(savedTheme === 'dark');

themeBtn.addEventListener('click', () => {
  const dark = html.getAttribute('data-theme') !== 'dark';
  applyTheme(dark);
  localStorage.setItem('theme', dark ? 'dark' : 'light');
});

/* ===== NAVBAR SCROLL ===== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

/* ===== MOBİL MENYU ===== */
const burger  = document.getElementById('burger');
const navMenu = document.getElementById('navMenu');

burger.addEventListener('click', () => {
  const open = navMenu.classList.toggle('open');
  burger.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
});

navMenu.querySelectorAll('.nav-link').forEach(l => {
  l.addEventListener('click', () => {
    navMenu.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  });
});

/* ===== TYPEWRITER ===== */
const roles  = ['Penetration Tester', 'Red Team Analyst', 'Web Security Researcher', 'Cloud Security Analyst'];
const roleEl = document.getElementById('roleText');
let ri = 0, ci = 0, del = false;

function type() {
  const w = roles[ri];
  roleEl.textContent = del ? w.slice(0, --ci) : w.slice(0, ++ci);

  let d = del ? 55 : 95;
  if (!del && ci === w.length)       { d = 2200; del = true; }
  else if (del && ci === 0)          { del = false; ri = (ri + 1) % roles.length; d = 380; }

  setTimeout(type, d);
}
type();

/* ===== SCROLL ANİMASİYASI ===== */
const animEls = document.querySelectorAll('[data-animate]');

const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('is-vis');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

animEls.forEach(el => io.observe(el));

/* ===== LAYİHƏ FİLTRİ ===== */
const fBtns = document.querySelectorAll('.f-btn');
const cards = document.querySelectorAll('.proj-card');

fBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    fBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    cards.forEach(c => c.classList.toggle('hidden', f !== 'all' && c.dataset.cat !== f));
  });
});

/* ===== FORM VALİDASİYA ===== */
const form     = document.getElementById('cForm');
const fName    = document.getElementById('cfName');
const fEmail   = document.getElementById('cfEmail');
const fMsg     = document.getElementById('cfMsg');
const cnt      = document.getElementById('cfCnt');
const submitB  = document.getElementById('cfBtn');
const okBox    = document.getElementById('cfOk');
const errName  = document.getElementById('errName');
const errEmail = document.getElementById('errEmail');
const errMsg   = document.getElementById('errMsg');

fMsg.addEventListener('input', () => {
  cnt.textContent = `${fMsg.value.length} / 2000`;
});

function clean(s) { return s.trim().replace(/[<>"'`]/g, ''); }

function emailOk(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }

function setErr(el, inp, msg) {
  el.textContent = msg;
  inp.classList.add('err');
}
function clrErr(el, inp) {
  el.textContent = '';
  inp.classList.remove('err');
}

function validate() {
  let ok = true;
  const n = clean(fName.value);
  const e = clean(fEmail.value);
  const m = clean(fMsg.value);

  if (n.length < 2) { setErr(errName,  fName,  'Ad ən az 2 simvol olmalıdır.'); ok = false; }
  else               { clrErr(errName,  fName); }

  if (!emailOk(e))  { setErr(errEmail, fEmail, 'Düzgün email daxil edin.'); ok = false; }
  else               { clrErr(errEmail, fEmail); }

  if (m.length < 10){ setErr(errMsg,   fMsg,   'Mesaj ən az 10 simvol olmalıdır.'); ok = false; }
  else               { clrErr(errMsg,   fMsg); }

  return ok;
}

form.addEventListener('submit', e => {
  e.preventDefault();
  if (!validate()) return;

  const icon = submitB.querySelector('svg');
  submitB.disabled = true;
  submitB.textContent = 'Göndərilir...';

  /* Deployment üçün buraya fetch() ilə real endpoint əlavə edin */
  setTimeout(() => {
    okBox.hidden = false;
    form.reset();
    cnt.textContent = '0 / 2000';
    submitB.disabled = false;
    submitB.textContent = 'Göndər ';
    if (icon) submitB.appendChild(icon);
    setTimeout(() => { okBox.hidden = true; }, 5000);
  }, 900);
});

[fName, fEmail, fMsg].forEach(i => i.addEventListener('blur', validate));

/* ===== FOOTER İLİ ===== */
document.getElementById('fyear').textContent = new Date().getFullYear();

/* ===== SMOOTH SCROLL ===== */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});
