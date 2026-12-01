const header = document.querySelector('.site-header');
const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.mobile-menu');

function closeMenu() {
  if (!toggle || !menu) return;
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Abrir menú');
  menu.hidden = true;
  header?.classList.remove('menu-active');
  document.body.classList.remove('menu-open');
  toggle.focus({ preventScroll: true });
}

if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    menu.hidden = !open;
    header?.classList.toggle('menu-active', open);
    document.body.classList.toggle('menu-open', open);
  });
  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    closeMenu();
  }));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !menu.hidden) closeMenu();
  });
  document.addEventListener('click', event => {
    if (!menu.hidden && !header.contains(event.target)) closeMenu();
  });
  matchMedia('(min-width: 801px)').addEventListener('change', event => {
    if (event.matches && !menu.hidden) closeMenu();
  });
}

const updateHeader = () => header?.classList.toggle('is-scrolled', scrollY > 20);
updateHeader();
addEventListener('scroll', updateHeader, { passive: true });

document.getElementById('year')?.replaceChildren(String(new Date().getFullYear()));

const revealed = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -20px 0px', threshold: 0.06 });
  revealed.forEach(element => observer.observe(element));
} else revealed.forEach(element => element.classList.add('is-visible'));

// Sección activa en la navegación principal (solo en la home).
const navLinks = [...document.querySelectorAll('.desktop-nav a[href^="#"], .mobile-menu a[href^="#"]')];
const spySections = [...new Set(navLinks.map(link => link.hash))].map(hash => document.querySelector(hash)).filter(Boolean);
if (spySections.length && 'IntersectionObserver' in window) {
  const setCurrent = id => navLinks.forEach(link => {
    if (link.hash === `#${id}`) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) setCurrent(entry.target.id); });
  }, { rootMargin: '-45% 0px -50% 0px' });
  spySections.forEach(section => spy.observe(section));
}

const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Luz que sigue al cursor dentro de las tarjetas.
if (finePointer) {
  document.querySelectorAll('.spotlight').forEach(card => card.addEventListener('pointermove', event => {
    const box = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${event.clientX - box.left}px`);
    card.style.setProperty('--my', `${event.clientY - box.top}px`);
  }));
}

// Inclinación 3D de las capturas siguiendo al cursor.
if (finePointer && !calm) {
  document.querySelectorAll('.tilt, .tilt-soft').forEach(element => {
    const strength = element.classList.contains('tilt-soft') ? 4 : 10;
    element.addEventListener('pointermove', event => {
      const box = element.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width;
      const y = (event.clientY - box.top) / box.height;
      element.style.setProperty('--rx', `${(0.5 - y) * strength}deg`);
      element.style.setProperty('--ry', `${(x - 0.5) * strength * 1.4}deg`);
      element.style.setProperty('--sx', `${x * 100}%`);
      element.style.setProperty('--sy', `${y * 100}%`);
      element.classList.add('is-tilting');
    });
    element.addEventListener('pointerleave', () => {
      ['--rx', '--ry'].forEach(prop => element.style.removeProperty(prop));
      element.classList.remove('is-tilting');
    });
  });
}

// Video del hero: se reproduce siempre en loop. Si el navegador lo frena
// (autoplay bloqueado, pestaña en segundo plano), se reanuda solo.
const heroVideo = document.querySelector('.hero__video');
if (heroVideo) {
  const keepPlaying = () => { if (heroVideo.paused) heroVideo.play().catch(() => {}); };
  keepPlaying();
  heroVideo.addEventListener('pause', keepPlaying);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) keepPlaying(); });
  ['pointerdown', 'touchstart', 'scroll'].forEach(type => addEventListener(type, keepPlaying, { once: true, passive: true }));
}

// Copiar el email al portapapeles.
document.querySelectorAll('.copy-btn').forEach(buttonEl => buttonEl.addEventListener('click', async () => {
  const label = buttonEl.querySelector('span');
  try {
    await navigator.clipboard.writeText(buttonEl.dataset.copy);
    label.textContent = '¡Copiado!';
  } catch {
    label.textContent = 'Copialo a mano';
  }
  buttonEl.classList.add('is-done');
  setTimeout(() => {
    label.textContent = 'Copiar';
    buttonEl.classList.remove('is-done');
  }, 2000);
}));

const caseLinks =[...document.querySelectorAll('.case-nav a')];
if (caseLinks.length && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    caseLinks.forEach(link => link.classList.toggle('is-active', link.hash === `#${visible.target.id}`));
  }, { rootMargin: '-25% 0px -50% 0px', threshold: [0, .2, .5] });
  document.querySelectorAll('.case-section').forEach(section => observer.observe(section));
}
