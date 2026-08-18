// Builds the page from js/data.js — edit that file, not this one.

if (typeof SITE === 'undefined') {
  document.body.innerHTML =
    '<p style="padding:40px;font:16px system-ui">js/data.js did not load. ' +
    'Check that the file exists and has no typo in it (a missing comma or bracket).</p>';
  throw new Error('SITE data missing');
}


// Helpers

const el = id => document.getElementById(id);

function fill(id, value) {
  const node = el(id);
  if (node) node.innerHTML = value || '';
}

function hide(node) {
  if (node) node.hidden = true;
}

function attr(value) {
  return String(value || '').replace(/"/g, '&quot;');
}

function tagsHtml(tags) {
  const list = (tags || []).map(tag => `<li>${tag}</li>`).join('');
  return `<ul class="tags">${list}</ul>`;
}


// Colours

const THEME_VARS = {
  main: '--navy',
  mainHover: '--navy-soft',
  accent: '--accent',
  icon: '--icon',
  background: '--grey',
};

if (typeof THEME !== 'undefined') {
  Object.entries(THEME_VARS).forEach(([key, cssVar]) => {
    if (THEME[key]) document.documentElement.style.setProperty(cssVar, THEME[key]);
  });
}


// Basics

fill('brandName', SITE.name);
fill('footerName', SITE.name);
fill('footerNote', SITE.footerNote);

document.title = [SITE.name, SITE.role].filter(Boolean).join(' — ') || 'Portfolio';
document.querySelector('meta[name="description"]').content = SITE.pageDescription || '';
el('year').textContent = new Date().getFullYear();


// Hero

const hero = SITE.hero || {};

if (hero.badge) {
  el('heroBadge').hidden = false;
  fill('heroBadgeText', hero.badge);
}

fill('heroHeadline', hero.headline);
fill('heroIntro', hero.intro);

[['heroBtnPrimary', hero.buttons?.primary], ['heroBtnSecondary', hero.buttons?.secondary]]
  .forEach(([id, button]) => {
    const node = el(id);

    if (!button || !button.url) return hide(node);

    node.textContent = button.label || '';
    node.href = button.url;
    if (button.download) node.setAttribute('download', '');
  });

if (hero.photo) {
  el('avatar').innerHTML =
    `<img class="avatar-photo" src="${attr(hero.photo)}" alt="${attr(hero.photoAlt)}">`;
}

el('heroStats').innerHTML = (hero.stats || []).map(stat => `
  <div class="stat">
    <strong>${stat.value}</strong>
    <span>${stat.label}</span>
  </div>`).join('');


// One card, three shapes

function projectCard(project, i) {
  return `
    <article class="card project reveal" data-delay="${i % 3}">
      ${project.image ? `<img class="card-thumb" src="${attr(project.image)}" alt="${attr(project.imageAlt)}" loading="lazy">` : ''}
      ${project.kicker ? `<p class="card-kicker">${project.kicker}</p>` : ''}
      <h3>${project.title || ''}</h3>
      ${project.description ? `<p class="card-body">${project.description}</p>` : ''}
      ${tagsHtml(project.tags)}
      ${project.link && project.link.url ? `
        <a class="card-link" href="${attr(project.link.url)}">
          ${project.link.label || 'View project'} <span aria-hidden="true">&rarr;</span>
        </a>` : ''}
    </article>`;
}

function skillCard(skill, i) {
  const icon = (typeof ICONS !== 'undefined' && ICONS[skill.icon]) || skill.icon || '';

  return `
    <article class="card skill reveal" data-delay="${i % 4}">
      ${icon ? `<span class="icon"><svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg></span>` : ''}
      <h3>${skill.title || ''}</h3>
      ${skill.description ? `<p class="card-body">${skill.description}</p>` : ''}
      ${tagsHtml(skill.tags)}
    </article>`;
}

function jobCard(job) {
  return `
    <li class="tl-item">
      ${job.date ? `<p class="tl-date">${job.date}</p>` : ''}
      <h3>${job.title || ''}</h3>
      ${job.meta ? `<p class="tl-meta">${job.meta}</p>` : ''}
      ${job.description ? `<p class="card-body">${job.description}</p>` : ''}
    </li>`;
}


// Projects, skills, experience — same steps for all three

const SECTIONS = [
  { key: 'work', block: SITE.work, listName: 'projects', card: projectCard, box: 'work' },
  { key: 'skills', block: SITE.skills, listName: 'list', card: skillCard, box: 'skills' },
  { key: 'exp', block: SITE.experience, listName: 'jobs', card: jobCard, box: 'expGrid' },
];

SECTIONS.forEach(({ key, block = {}, listName, card, box }) => {
  const items = block[listName] || [];

  fill(`${key}Eyebrow`, block.eyebrow);
  fill(`${key}Title`, block.title);
  fill(`${key}Subtitle`, block.subtitle);
  fill(`${key}Nav`, block.navLabel);
  fill(`${key}List`, items.map(card).join(''));

  if (!items.length) {
    hide(el(box));
    hide(el(`${key}NavItem`));
  }
});


// Contact

const contact = SITE.contact || {};

fill('contactEyebrow', contact.eyebrow);
fill('contactTitle', contact.title);
fill('contactSubtitle', contact.subtitle);
fill('navContact', contact.navLabel);

const emailBtn = el('emailBtn');

if (contact.email) {
  emailBtn.textContent = contact.email;
  emailBtn.href = `mailto:${contact.email}`;
  emailBtn.dataset.email = contact.email;
} else {
  hide(emailBtn);
}

el('contactLinks').innerHTML = (contact.links || [])
  .filter(link => link.url)
  .map(link => `<a href="${attr(link.url)}">${link.label}</a>`)
  .join('');


// Page behaviour


// Mobile menu

const navWrap = document.getElementById('navWrap');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

function closeMenu() {
  navMenu.classList.remove('is-open');
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.setAttribute('aria-label', 'Open menu');
}

navToggle.addEventListener('click', () => {
  const open = navMenu.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', open);
  navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});

navMenu.addEventListener('click', e => {
  if (e.target.closest('a')) closeMenu();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeMenu();
});

let pending = false;

window.addEventListener('scroll', () => {
  if (pending) return;
  pending = true;

  requestAnimationFrame(() => {
    navWrap.classList.toggle('is-stuck', window.scrollY > 10);
    pending = false;
  });
}, { passive: true });


// Scroll animation

const revealItems = document.querySelectorAll('.reveal');

if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
  revealItems.forEach(item => item.classList.add('is-in'));
} else {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add('is-in');
      observer.unobserve(entry.target);
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -60px 0px'
  });

  revealItems.forEach(item => observer.observe(item));
}


// Active nav link

const navLinks = [...document.querySelectorAll('.nav-link')];
const sections = navLinks
  .map(link => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

const onScreen = new Map();

const spy = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    onScreen.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
  });

  let current = null;
  let most = 0;

  onScreen.forEach((ratio, id) => {
    if (ratio > most) {
      most = ratio;
      current = id;
    }
  });

  navLinks.forEach(link => {
    link.classList.toggle('is-active', link.getAttribute('href') === `#${current}`);
  });
}, {
  threshold: [0, 0.25, 0.5, 0.75],
  rootMargin: '-20% 0px -50% 0px'
});

sections.forEach(section => spy.observe(section));


// Email button

const toastEl = document.getElementById('toast');
let toastTimer;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('is-visible');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2200);
}

emailBtn.addEventListener('click', e => {
  if (!e.metaKey && !e.ctrlKey) return;

  e.preventDefault();
  navigator.clipboard.writeText(emailBtn.dataset.email)
    .then(() => showToast('Email copied to clipboard'))
    .catch(() => showToast('Could not copy — the address is ' + emailBtn.dataset.email));
});
