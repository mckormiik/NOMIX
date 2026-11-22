// ---------------------------------------------------------------------------
// Nomix landing. Everything you may need to change later is in CONFIG.
// ---------------------------------------------------------------------------
const CONFIG = {
  // Where form submissions go (a URL that accepts a JSON POST, e.g. a Formspree
  // or Supabase Edge Function endpoint). While these are empty the forms are
  // shown as "opening soon" and collect nothing.
  waitlistEndpoint: '',
  pilotEndpoint: '',

  // Contacts. Empty values are not shown on the page.
  email: '',
  instagram: '',
  telegram: '',
  linkedin: '',

  // Team cards. While the list is empty the Team section and its menu link
  // stay hidden. Example:
  // { name: { ru: 'Имя', en: 'Name' }, role: { ru: 'Роль', en: 'Role' }, does: { ru: '...', en: '...' } }
  team: [],
};

// --- English copy (Russian is the default text in index.html) ---------------
const EN = {
  'nav.how': 'How it works',
  'nav.business': 'For business',
  'nav.team': 'Team',
  'nav.cta': 'Waitlist',
  'hero.h1a': 'How much sugar',
  'hero.h1b': 'is in your',
  'hero.h1c': 'glass?',
  'hero.lead': 'Nomix is a pocket sugar test for drinks. One drop, three minutes, an answer in grams.',
  'hero.cta1': 'Join the waitlist',
  'hero.cta2': 'How it works',
  'hero.status1': 'Prototype in development.',
  'hero.status2': 'First kits: 2027.',
  'concept': 'Concept',
  'sugar': 'Sugar',
  'unit': 'g / 100 ml',
  'sample': 'Sample 01',
  'sample.note': 'Example result',
  'problem.eyebrow': 'Problem',
  'problem.h2': 'Nobody checks "sugar-free"<br>in a cafe',
  'problem.aside': 'There is no label, the recipe changes, and you have to trust a promise.',
  'problem.c1t': 'Syrup in a "sugar-free" latte',
  'problem.c1d': 'You cannot see which syrup went in, or how much.',
  'problem.c2t': 'Fresh juice and lemonade without a label',
  'problem.c2d': 'The ingredients do not fit on the cup.',
  'problem.c3t': 'Lab analysis: days and $50–150',
  'problem.c3d': 'Accurate, but out of reach for an everyday choice.',
  'stat.text': 'registered diabetes patients in Kazakhstan',
  'stat.src': 'Ministry of Health of Kazakhstan, as of 1 October 2026',
  'how.eyebrow': 'How it works',
  'how.h2': 'Three steps.<br>One clear answer.',
  'how.sub': 'Few actions for you; the measuring logic stays inside the device.',
  'how.s1': 'Put 1 ml of the drink on the cartridge.',
  'how.s2': 'An enzyme colors the sample and the reader measures the color.',
  'how.s3': 'The app shows grams and PASS / WARN / FAIL.',
  'phone.label': 'Sample · demo',
  'phone.unit': 'g of sugar / 100 ml',
  'phone.note': 'This is an example value, not a real measurement.',
  'progress.eyebrow': 'Progress',
  'progress.h2': 'What is done so far',
  'progress.aside': 'Not promises: the current status of development.',
  'progress.r1t': 'Optical reader built',
  'progress.r1d': 'Working prototype of the measuring part: 1182 mV at full light against a 142 mV background',
  'progress.r2t': 'Chemistry calibration on glucose standards',
  'progress.r2d': 'Tuning the reaction and its repeatability',
  'progress.r3t': 'Tests on real drinks against a reference method',
  'progress.r3d': 'Comparison across different types of drinks',
  'progress.r4t': 'App',
  'progress.r4d': 'User flows and the result screen',
  'badge.measured': 'Measured',
  'badge.work': 'In progress',
  'badge.concept': 'Concept',
  'progress.promise': 'We publish results, including the ones that fail',
  'who.eyebrow': 'Who it is for',
  'who.h2': 'Everyone needs clarity.<br>The use differs.',
  'who.c1t': 'For people who track sugar',
  'who.c1d': 'Check a drink before the first sip and make your own decision.',
  'who.c2t': 'For families living with diabetes',
  'who.c2d': 'More transparency about drinks away from home.',
  'who.c2w': 'informational, not for insulin dosing',
  'who.c3t': 'For cafes',
  'who.c3d': 'Check recipes and back up the promise you make to guests.',
  'who.c3l': 'About the pilot',
  'biz.eyebrow': 'Pilot · Astana',
  'biz.h2': 'Back your "sugar-free" claim with an <em>independent</em> check.',
  'biz.lead': 'A pilot for three cafes in Astana, with a QR badge on the menu.',
  'biz.qr1': 'Drink checked',
  'biz.qr2': 'Demo badge · no cafe named',
  'pilot.eyebrow': 'Pilot request',
  'pilot.title': 'Let us check your menu',
  'pilot.sub': 'Leave a contact and we will discuss the format.',
  'pilot.f1': 'Cafe name',
  'pilot.p1': 'Name',
  'pilot.f2': 'Contact person',
  'pilot.p2': 'Name',
  'pilot.f3': 'Phone or email',
  'pilot.p3': '+7 or email',
  'pilot.f5': 'Number of locations',
  'pilot.p5': 'For example, 2',
  'pilot.f6': 'Comment',
  'pilot.p6': 'What would you like to check?',
  'pilot.submit': 'Request a pilot',
  'pilot.done1': 'Request sent',
  'pilot.done2': 'We will get in touch.',
  'f.city': 'City',
  'f.cityph': 'Choose a city',
  'city.astana': 'Astana',
  'city.almaty': 'Almaty',
  'city.shymkent': 'Shymkent',
  'city.other': 'Other',
  'f.consent': 'I agree to the processing of my personal data',
  'f.soon': 'Pilot requests open in the next few days.',
  'team.eyebrow': 'Team',
  'team.h2': 'The people behind Nomix',
  'team.aside': 'A team that covers chemistry through product.',
  'faq.h2': 'The short<br>answers',
  'faq.contact': 'No answer here? Write to us. We reply ourselves.',
  'faq.q1': 'Is this a medical device?',
  'faq.a1': 'No. Nomix checks the drink, not the person.',
  'faq.q2': 'Which sugars does it see?',
  'faq.a2': 'Version 1: glucose and sucrose-based syrup. Fructose comes in version 2.',
  'faq.q3': 'When can I buy it?',
  'faq.a3': 'Beta kits in 2027. The waitlist hears first.',
  'faq.q4': 'How much will it cost?',
  'faq.a4': 'Rough guide: a starter kit at about $59 and about $1.50 per test.',
  'faq.q5': 'What happens to my data?',
  'faq.a5': 'We use it only to contact you about the launch. You can unsubscribe at any time.',
  'wl.eyebrow': 'The first 300',
  'wl.h2': 'Find out what is<br>in your <em>glass.</em>',
  'wl.lead': 'Join the waitlist. You will be the first to hear about tests and beta kits.',
  'wl.t1': 'No spam',
  'wl.t2': 'One-click unsubscribe',
  'wl.f1': 'Name',
  'wl.p1': 'What should we call you',
  'wl.f3': 'Telegram or phone',
  'wl.p3': '@username or +7',
  'wl.f5': 'Who are you',
  'wl.p5': 'Choose an option',
  'who.o1': 'I track sugar',
  'who.o2': 'Family with diabetes',
  'who.o3': 'Sport',
  'who.o4': 'Parent',
  'who.o5': 'Cafe or business',
  'who.o6': 'Other',
  'wl.submit': 'Join the waitlist',
  'wl.soon': 'The waitlist opens in the next few days.',
  'wl.done1': 'You are on the list',
  'wl.done2': 'We will write to you soon.',
  'footer.tag': 'A pocket sugar test for drinks.',
  'footer.nav': 'Navigation',
  'footer.contacts': 'Contacts',
  'footer.place': 'Astana · Kazakhstan',
  'footer.legal': 'Nomix is not a medical device.',
};

const META = {
  ru: { title: 'Nomix — карманный тест сахара для напитков', menu: 'Меню' },
  en: { title: 'Nomix: a pocket sugar test for drinks', menu: 'Menu' },
};
const ERRORS = {
  ru: { required: 'Заполните обязательные поля', email: 'Проверьте email', consent: 'Нужно согласие на обработку данных', send: 'Не получилось отправить. Попробуйте ещё раз.', sending: 'Отправляем...' },
  en: { required: 'Please fill in the required fields', email: 'Check the email address', consent: 'Consent to data processing is required', send: 'Could not send. Please try again.', sending: 'Sending...' },
};

// --- Language switch --------------------------------------------------------
const RU = {};
let lang = 'ru';

function applyLang(next) {
  lang = next === 'en' ? 'en' : 'ru';
  document.documentElement.lang = lang;
  document.title = META[lang].title;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (!(key in RU)) RU[key] = el.innerHTML;
    el.innerHTML = lang === 'en' && EN[key] ? EN[key] : RU[key];
  });
  document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
    const key = 'ph:' + el.dataset.i18nPh;
    if (!(key in RU)) RU[key] = el.placeholder;
    el.placeholder = lang === 'en' && EN[el.dataset.i18nPh] ? EN[el.dataset.i18nPh] : RU[key];
  });
  document.querySelectorAll('.lang [data-lang]').forEach((b) => b.classList.toggle('is-active', b.dataset.lang === lang));
  renderTeam();
  try { localStorage.setItem('nomix-lang', lang); } catch (e) { /* storage may be blocked */ }
}

document.querySelectorAll('.lang [data-lang]').forEach((b) => b.addEventListener('click', () => applyLang(b.dataset.lang)));

// --- Team and contacts (rendered only when CONFIG has data) -----------------
function renderTeam() {
  const has = CONFIG.team.length > 0;
  document.getElementById('team').hidden = !has;
  document.querySelectorAll('[data-team-link]').forEach((a) => { a.hidden = !has; });
  if (!has) return;
  document.getElementById('team-list').innerHTML = CONFIG.team.map((m) => {
    const esc = (s) => String(s || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    return '<article class="member"><strong>' + esc(m.name[lang] || m.name.ru) + '</strong><em>' + esc(m.role[lang] || m.role.ru) + '</em><p>' + esc(m.does[lang] || m.does.ru) + '</p></article>';
  }).join('');
}

function renderContacts() {
  const links = [
    CONFIG.email && ['Email', 'mailto:' + CONFIG.email],
    CONFIG.instagram && ['Instagram', CONFIG.instagram],
    CONFIG.telegram && ['Telegram', CONFIG.telegram],
    CONFIG.linkedin && ['LinkedIn', CONFIG.linkedin],
  ].filter(Boolean);
  const box = document.getElementById('footer-contacts');
  box.hidden = links.length === 0;
  links.forEach(([label, href]) => {
    const a = document.createElement('a');
    a.textContent = label; a.href = href;
    if (!href.startsWith('mailto:')) { a.target = '_blank'; a.rel = 'noopener'; }
    box.appendChild(a);
  });
  if (CONFIG.email) {
    const block = document.getElementById('faq-contact');
    const a = block.querySelector('.mail');
    a.textContent = CONFIG.email; a.href = 'mailto:' + CONFIG.email;
    block.hidden = false;
  }
}

// --- Forms ------------------------------------------------------------------
function setupForm(form, endpoint, kind) {
  const button = form.querySelector('button[type=submit]');
  const error = form.querySelector('.form__error');
  const fields = [...form.querySelectorAll('input, select, textarea')];

  if (!endpoint) {
    // No backend yet: collect nothing and say so.
    form.classList.add('is-closed');
    fields.forEach((f) => { f.disabled = true; });
    button.disabled = true;
    form.querySelector('.form__soon').hidden = false;
    return;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const msg = ERRORS[lang];
    fields.forEach((f) => f.classList.remove('is-invalid'));
    error.hidden = true;

    let problem = '';
    fields.forEach((f) => {
      if (f.type === 'checkbox') return;
      if (f.required && !f.value.trim()) { f.classList.add('is-invalid'); problem = problem || msg.required; }
    });
    const email = form.querySelector('input[type=email]');
    if (email && email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) { email.classList.add('is-invalid'); problem = msg.email; }
    const consent = form.querySelector('input[name=consent]');
    if (!problem && !consent.checked) problem = msg.consent;
    if (problem) { error.textContent = problem; error.hidden = false; return; }

    const label = button.textContent;
    button.disabled = true; button.textContent = msg.sending;
    try {
      const data = Object.fromEntries(new FormData(form).entries());
      data.kind = kind; data.lang = lang; data.sentAt = new Date().toISOString();
      const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      [...form.children].forEach((el) => { el.hidden = !el.classList.contains('form__done'); });
    } catch (err) {
      error.textContent = msg.send; error.hidden = false;
      button.disabled = false; button.textContent = label;
    }
  });
}

// --- Header: mobile menu and border on scroll --------------------------------
const nav = document.getElementById('nav');
const burger = document.querySelector('.burger');
burger.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', String(open));
});
nav.addEventListener('click', (e) => { if (e.target.tagName === 'A') { nav.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); } });
const header = document.querySelector('.header');
const onScroll = () => header.classList.toggle('is-stuck', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// --- Start ------------------------------------------------------------------
renderContacts();
setupForm(document.getElementById('waitlist-form'), CONFIG.waitlistEndpoint, 'waitlist');
setupForm(document.getElementById('pilot-form'), CONFIG.pilotEndpoint, 'pilot');

let saved = null;
try { saved = localStorage.getItem('nomix-lang'); } catch (e) { /* ignore */ }
const fromUrl = new URLSearchParams(location.search).get('lang');
applyLang(fromUrl || saved || 'ru');
