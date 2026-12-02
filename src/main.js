// Interacciones del sitio. Cada bloque es independiente y solo actúa si su
// elemento existe en la página. Sin dependencias externas.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const header = document.querySelector('.site-header');

/* ---------- Menú móvil ---------- */
const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.mobile-menu');
if (toggle && menu) {
  const setMenu = open => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    menu.hidden = !open;
    header?.classList.toggle('menu-active', open);
    document.body.classList.toggle('menu-open', open);
    if (open) menu.querySelector('a')?.focus({ preventScroll: true });
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !menu.hidden) {
      setMenu(false);
      toggle.focus({ preventScroll: true });
    }
  });
  matchMedia('(min-width: 961px)').addEventListener('change', event => {
    if (event.matches && !menu.hidden) setMenu(false);
  });
}

/* ---------- Header: fondo al bajar y barra de progreso de lectura ---------- */
let ticking = false;
const onScroll = () => {
  ticking = false;
  const max = document.documentElement.scrollHeight - innerHeight;
  header?.classList.toggle('is-scrolled', scrollY > 20);
  header?.style.setProperty('--progress', max > 0 ? Math.min(1, scrollY / max).toFixed(4) : 0);
  parallax();
};
addEventListener('scroll', () => {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(onScroll);
  }
}, { passive: true });

/* ---------- Paralaje moderado del texto del hero ---------- */
const heroCopy = document.querySelector('.hero__copy');
const hero = document.querySelector('.hero');
function parallax() {
  if (calm || !heroCopy || !hero) return;
  const progress = Math.min(1, scrollY / hero.offsetHeight);
  heroCopy.style.transform = `translate3d(0, ${(progress * 60).toFixed(1)}px, 0)`;
  heroCopy.style.opacity = String(1 - progress * 0.9);
}
onScroll();

/* ---------- Aparición progresiva al hacer scroll ---------- */
const revealed = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -40px 0px', threshold: 0.06 });
  revealed.forEach(element => observer.observe(element));
} else revealed.forEach(element => element.classList.add('is-visible'));

/* ---------- Sección activa: navegación principal e índice del caso ---------- */
const indicator = document.querySelector('.nav-indicator');
const desktopNav = document.querySelector('.desktop-nav');
function moveIndicator() {
  if (!indicator || !desktopNav) return;
  const current = desktopNav.querySelector('a[aria-current]');
  if (!current) {
    indicator.style.setProperty('--o', 0);
    return;
  }
  indicator.style.setProperty('--x', `${current.offsetLeft}px`);
  indicator.style.setProperty('--w', `${current.offsetWidth}px`);
  indicator.style.setProperty('--o', 1);
}
addEventListener('resize', moveIndicator);
document.fonts?.ready.then(moveIndicator);

function scrollSpy(links, margin) {
  const sections = [...new Set(links.map(link => link.hash))].map(hash => document.querySelector(hash)).filter(Boolean);
  if (!sections.length || !('IntersectionObserver' in window)) return;
  const setCurrent = id => {
    links.forEach(link => (link.hash === `#${id}` ? link.setAttribute('aria-current', 'true') : link.removeAttribute('aria-current')));
    moveIndicator();
  };
  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) setCurrent(entry.target.id); });
  }, { rootMargin: margin });
  sections.forEach(section => spy.observe(section));
}
scrollSpy([...document.querySelectorAll('.desktop-nav a[href^="#"], .mobile-menu a[href^="#"]')], '-45% 0px -50% 0px');
scrollSpy([...document.querySelectorAll('.case-index a')], '-30% 0px -60% 0px');
moveIndicator();

/* ---------- Luz que sigue al cursor (filas de servicios) ---------- */
if (finePointer) {
  document.querySelectorAll('.service').forEach(row => row.addEventListener('pointermove', event => {
    const box = row.getBoundingClientRect();
    row.style.setProperty('--mx', `${event.clientX - box.left}px`);
    row.style.setProperty('--my', `${event.clientY - box.top}px`);
  }));
}

/* ---------- Inclinación 3D del proyecto destacado ---------- */
if (finePointer && !calm) {
  document.querySelectorAll('.tilt').forEach(element => {
    element.addEventListener('pointermove', event => {
      const box = element.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width;
      const y = (event.clientY - box.top) / box.height;
      element.style.setProperty('--rx', `${(0.5 - y) * 8}deg`);
      element.style.setProperty('--ry', `${(x - 0.5) * 10}deg`);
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

/* ---------- Video del hero: siempre en loop ---------- */
const heroVideo = document.querySelector('.hero__video');
if (heroVideo) {
  const keepPlaying = () => { if (heroVideo.src && heroVideo.paused) heroVideo.play().catch(() => {}); };
  // Se carga después del resto de la página para no demorar el primer render.
  const startVideo = () => {
    if (heroVideo.src) return;
    heroVideo.src = heroVideo.dataset.src;
    heroVideo.preload = 'auto';
    heroVideo.addEventListener('canplay', () => heroVideo.classList.add('is-ready'), { once: true });
    keepPlaying();
  };
  if (document.readyState === 'complete') startVideo();
  else addEventListener('load', startVideo, { once: true });
  heroVideo.addEventListener('pause', keepPlaying);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) keepPlaying(); });
  ['pointerdown', 'touchstart', 'scroll'].forEach(type => addEventListener(type, keepPlaying, { once: true, passive: true }));
}

/* ---------- Gmail: en celulares abre la app de correo ---------- */
const emailLink = document.querySelector('.contact-link[data-mailto]');
if (emailLink && matchMedia('(pointer: coarse)').matches) {
  emailLink.href = emailLink.dataset.mailto;
  emailLink.removeAttribute('target');
}

/* ---------- Stack: pestañas accesibles (flechas, Inicio y Fin) ---------- */
const tabs = [...document.querySelectorAll('.stack__tab')];
if (tabs.length) {
  const select = (tab, focus = false) => {
    tabs.forEach(item => {
      const active = item === tab;
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
      document.getElementById(item.getAttribute('aria-controls'))?.toggleAttribute('data-inactive', !active);
    });
    if (focus) tab.focus();
    tab.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: calm ? 'auto' : 'smooth' });
  };
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', event => {
      const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
      let next = null;
      if (event.key in keys) next = tabs[(index + keys[event.key] + tabs.length) % tabs.length];
      if (event.key === 'Home') next = tabs[0];
      if (event.key === 'End') next = tabs[tabs.length - 1];
      if (next) {
        event.preventDefault();
        select(next, true);
      }
    });
  });
}

/* ---------- Caso de estudio: recorrido desplegable ---------- */
// El resto de las etapas asoma difuminado debajo de la primera. "Ver el recorrido
// completo" lo despliega y desaparece; al final queda "Ocultar el recorrido".
const caseMore = document.getElementById('case-more');
const expandBtn = document.querySelector('.case-toggle--expand');
const collapseBtn = document.querySelector('.case-toggle--collapse');
if (caseMore && expandBtn && collapseBtn) {
  const startRow = expandBtn.closest('.case-toggle-row');
  // Animación disparada por el usuario: se mantiene aunque el sistema pida menos movimiento.
  const duration = 900;
  const peek = () => parseFloat(getComputedStyle(caseMore).getPropertyValue('--peek')) || 220;
  let timer;
  const animateHeight = (from, to, done) => {
    clearTimeout(timer);
    caseMore.style.height = `${from}px`;
    caseMore.getBoundingClientRect();
    caseMore.style.height = `${to}px`;
    timer = setTimeout(done, duration);
  };
  const open = () => {
    caseMore.inert = false;
    caseMore.classList.add('is-open', 'is-opening');
    expandBtn.setAttribute('aria-expanded', 'true');
    startRow.classList.add('is-gone');
    setTimeout(() => { startRow.hidden = true; }, 350);
    animateHeight(caseMore.offsetHeight, caseMore.scrollHeight, () => {
      caseMore.style.height = 'auto';
      caseMore.classList.remove('is-opening');
    });
    caseMore.focus({ preventScroll: true });
  };
  const close = () => {
    const top = caseMore.getBoundingClientRect().top + scrollY - 140;
    caseMore.classList.remove('is-open', 'is-opening');
    expandBtn.setAttribute('aria-expanded', 'false');
    animateHeight(caseMore.offsetHeight, peek(), () => { caseMore.inert = true; });
    startRow.hidden = false;
    startRow.getBoundingClientRect();
    startRow.classList.remove('is-gone');
    scrollTo({ top, behavior: calm ? 'auto' : 'smooth' });
    expandBtn.focus({ preventScroll: true });
  };
  caseMore.tabIndex = -1;
  caseMore.inert = true;
  caseMore.style.height = `${peek()}px`;
  expandBtn.addEventListener('click', open);
  collapseBtn.addEventListener('click', close);
  // Si alguien llega con un enlace a una etapa oculta (#paso-05), se despliega.
  const target = location.hash && caseMore.querySelector(location.hash);
  if (target) {
    open();
    setTimeout(() => target.scrollIntoView(), duration);
  }
}

/* ---------- Visor de imágenes del caso de estudio ---------- */
const lightbox = document.querySelector('.lightbox');
const zoomables = [...document.querySelectorAll('.zoomable')];
if (lightbox && zoomables.length && typeof lightbox.showModal === 'function') {
  const img = lightbox.querySelector('img');
  const caption = lightbox.querySelector('figcaption');
  let current = 0;
  let opener = null;
  const show = index => {
    current = (index + zoomables.length) % zoomables.length;
    const link = zoomables[current];
    img.src = link.href;
    img.alt = link.dataset.caption || '';
    caption.textContent = `${link.dataset.caption || ''} · ${current + 1} de ${zoomables.length}`;
  };
  zoomables.forEach((link, index) => link.addEventListener('click', event => {
    event.preventDefault();
    opener = link;
    show(index);
    lightbox.showModal();
  }));
  lightbox.querySelector('.lightbox__close').addEventListener('click', () => lightbox.close());
  lightbox.querySelector('.lightbox__nav--prev').addEventListener('click', () => show(current - 1));
  lightbox.querySelector('.lightbox__nav--next').addEventListener('click', () => show(current + 1));
  lightbox.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
  // Clic fuera de la imagen (en el fondo) cierra el visor.
  lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });
  lightbox.addEventListener('close', () => opener?.focus({ preventScroll: true }));
}
