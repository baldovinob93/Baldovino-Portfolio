import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { projects, site } from '../src/data/projects.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const rawBase = process.env.SITE_BASE_PATH || '/';
const base = `/${rawBase.split('/').filter(Boolean).join('/')}${rawBase === '/' ? '' : '/'}`;
const origin = (process.env.SITE_URL || site.url || '').replace(/\/$/, '');
const assetVersion = process.env.GITHUB_SHA?.slice(0, 8) || Date.now().toString(36);
const route = (url = '') => `${base}${url.replace(/^\//, '')}`;
const asset = (src) => route(src);
const esc = (value = '') => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const safeUrl = (value) => {
  if (typeof value !== 'string' || !value.trim()) return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && url.hostname ? url.href : null;
  } catch {
    return null;
  }
};

function icon(name, size = 18) {
  const paths = {
    arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
    down: '<path d="M12 4v15m-6-6 6 6 6-6"/>',
    github: '<path d="M9 19c-4 1.3-4-2-6-2m12 4v-3.2a2.8 2.8 0 0 0-.8-2.2c2.7-.3 5.6-1.3 5.6-6A4.7 4.7 0 0 0 18.5 6a4.3 4.3 0 0 0-.1-3s-1 0-3 1.6a10.3 10.3 0 0 0-5.6 0C7.8 3 6.8 3 6.8 3a4.3 4.3 0 0 0-.1 3A4.7 4.7 0 0 0 5.4 9.6c0 4.7 2.9 5.7 5.6 6a2.8 2.8 0 0 0-.8 2.2V21"/>',
    linkedin: '<path d="M4 9v11M4 4v.1M9 20v-11h4v1.5c.7-1.1 1.7-1.7 3.2-1.7 2.5 0 3.8 1.5 3.8 4.4V20h-4v-5.1c0-1.3-.3-2.2-1.5-2.2-1.1 0-1.5.8-1.5 2.2V20z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    whatsapp: '<path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.4-4.7A8.5 8.5 0 1 1 20.5 11.7Z"/><path d="M8.7 7.8c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.8 1.9c.1.3.1.5-.1.7l-.6.8c-.2.2-.2.4-.1.6.5 1 1.3 1.8 2.3 2.4.2.1.4.1.6-.1l.9-1c.2-.2.4-.2.7-.1l1.8.9c.3.1.4.3.4.5v.5c0 .3-.1.6-.4.8-.5.4-1.2.7-2 .7-1.6 0-3.7-1-5.3-2.6S7.1 10 7.3 8.8c.1-.4.3-.7.5-1Z"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none"/>',
    code: '<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-14-2 18"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
    database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    spark: '<path d="m12 2 1.9 6.1L20 10l-6.1 1.9L12 18l-1.9-6.1L4 10l6.1-1.9L12 2Zm7 14 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    check: '<path d="m5 12.5 4.2 4.2L19 7"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"/>',
    server: '<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01M11 7.5h6M11 16.5h6"/>',
    monitor: '<rect x="2.5" y="4" width="19" height="12.5" rx="2"/><path d="M8 20.5h8M12 16.5v4"/>',
    card: '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6.5 15h4"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>',
    close: '<path d="M5 5l14 14M19 5 5 19"/>'
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
}

const button = (label, href, kind = 'primary', iconName = 'arrow') => href
  ? `<a class="button button--${kind}" href="${esc(href)}"${href.startsWith('https://') ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(label)} ${icon(iconName, 16)}</a>`
  : '';
const buttonRow = (...buttons) => {
  const content = buttons.filter(Boolean).join('');
  return content ? `<div class="button-row">${content}</div>` : '';
};
const projectActions = (project) => buttonRow(
  button('Ver demo', safeUrl(project.demoUrl)),
  button('Ver código en GitHub', safeUrl(project.githubUrl), 'outline', 'github')
);
const tags = (items) => `<ul class="tags" aria-label="Tecnologías">${items.map(item => `<li>${esc(item)}</li>`).join('')}</ul>`;
const image = (src, alt, className = '', eager = false) => `<img class="${className}" src="${asset(src)}" alt="${esc(alt)}" loading="${eager ? 'eager' : 'lazy'}" decoding="async"${eager ? ' fetchpriority="high"' : ''}>`;
const projectUrl = (project) => route(`projects/${project.slug}/`);

function header(onHome = false) {
  const anchors = ['Inicio', 'Proyectos', 'Servicios', 'Sobre mí', 'Contacto'];
  const ids = ['inicio', 'proyectos', 'servicios', 'sobre-mi', 'contacto'];
  const nav = anchors.map((label, i) => `<a href="${onHome ? '#' : `${route()}#`}${ids[i]}"${i === 0 && onHome ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  const social = [
    safeUrl(site.links.github) && `<a class="icon-link" href="${esc(site.links.github)}" target="_blank" rel="noopener noreferrer" aria-label="GitHub">${icon('github', 19)}</a>`,
    safeUrl(site.links.linkedin) && `<a class="icon-link" href="${esc(site.links.linkedin)}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">${icon('linkedin', 19)}</a>`
  ].filter(Boolean).join('');
  return `<header class="site-header" id="top"><div class="shell header-inner">
    <a class="brand" href="${route()}" aria-label="Baldovino, ir al inicio"><span>Baldovino</span></a>
    <nav class="desktop-nav" aria-label="Navegación principal">${nav}</nav>
    <div class="header-actions">${social}<a class="button button--header" href="${onHome ? '#contacto' : `${route()}#contacto`}">Hablemos ${icon('arrow', 15)}</a></div>
    <div class="header-mobile-actions"><div class="mobile-social">${social}</div><button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Abrir menú">${icon('menu', 23)}</button></div>
  </div><nav class="mobile-menu" id="mobile-menu" aria-label="Navegación móvil" hidden>${nav}<a class="mobile-menu__cta" href="${onHome ? '#contacto' : `${route()}#contacto`}">Hablemos ${icon('arrow', 16)}</a></nav></header>`;
}

function footer() {
  const footerLinks = [
    ['GitHub', safeUrl(site.links.github)], ['LinkedIn', safeUrl(site.links.linkedin)]
  ].filter(([, href]) => href).map(([label, href]) => `<a href="${esc(href)}"${href.startsWith('https://') ? ' target="_blank" rel="noopener noreferrer"' : ''}>${label}</a>`).join('');
  return `<footer class="footer"><div class="shell footer-grid${footerLinks ? '' : ' footer-grid--no-social'}"><div><a class="brand" href="${route()}"><span>Baldovino</span></a><p>${esc(site.role)}</p></div><nav aria-label="Navegación del pie"><a href="${route()}#inicio">Inicio</a><a href="${route()}#proyectos">Proyectos</a><a href="${route()}#servicios">Servicios</a><a href="${route()}#sobre-mi">Sobre mí</a><a href="${route()}#contacto">Contacto</a></nav>${footerLinks ? `<div class="footer-social">${footerLinks}</div>` : ''}</div><div class="shell footer-bottom"><span>© <span id="year">${new Date().getFullYear()}</span> Baldovino</span></div></footer>`;
}

const fonts = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&amp;family=Space+Grotesk:wght@500;600;700&amp;family=Instrument+Serif:ital@0;1&amp;display=swap">';

function page({ title, description, content, currentPath = '', onHome = false, ogImage }) {
  const canonical = origin ? `${origin}${route(currentPath)}` : '';
  const metaUrl = canonical ? `<link rel="canonical" href="${esc(canonical)}"><meta property="og:url" content="${esc(canonical)}">` : '';
  const socialImage = `${origin}${asset(ogImage || projects[0].hero.desktop)}`;
  return `<!doctype html><html lang="es-AR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#050b19"><meta name="color-scheme" content="dark"><title>${esc(title)}</title><meta name="description" content="${esc(description)}">${metaUrl}<meta property="og:type" content="website"><meta property="og:locale" content="es_AR"><meta property="og:site_name" content="Baldovino"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:image" content="${esc(socialImage)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(description)}"><meta name="twitter:image" content="${esc(socialImage)}"><link rel="icon" type="image/svg+xml" href="${route('favicon.svg')}">${fonts}<link rel="stylesheet" href="${route('styles.css')}?v=${assetVersion}"><script>document.documentElement.classList.add('js')</script><script src="${route('main.js')}?v=${assetVersion}" defer></script></head><body><a class="skip-link" href="#main">Saltar al contenido</a>${header(onHome)}<main id="main">${content}</main>${footer()}</body></html>`;
}

function finalCta(forCase = false) {
  const contactHref = forCase ? `${route()}#contacto` : '#contacto';
  return `<section class="section final-cta${forCase ? ' case-final-cta' : ''}"><div class="shell final-cta__grid"><div class="final-cta__copy reveal"><p class="eyebrow">${forCase ? 'HABLEMOS DE TU IDEA' : 'DISPONIBLE PARA NUEVOS DESAFÍOS'}</p><h2>${forCase ? '¿Querés construir algo así?' : '¿Tenés una idea en mente?'}</h2><p>${forCase ? 'Estoy disponible para conversar sobre proyectos, colaboraciones y oportunidades laborales.' : 'Ya sea un proyecto, una colaboración o una oportunidad laboral, estoy listo para conversar.'}</p>${buttonRow(button('Contactame', contactHref), button('Ver mi LinkedIn', safeUrl(site.links.linkedin), 'outline'))}</div><div class="final-cta__art" aria-hidden="true"><div class="final-cta__orbit"></div><div class="final-cta__planet"><span>&lt;/&gt;</span></div></div></div></section>`;
}

const eyebrow = (num, label) => `<p class="eyebrow"><span class="eyebrow__num">${num}</span>${esc(label)}</p>`;
const splitWords = (text, start = 0) => text.split(' ').map((word, i) => `<span class="w" style="--i:${start + i}">${word}</span>`).join(' ');

function workCard(project) {
  const image = project.cardImage || project.hero.desktop;
  const highlights = (project.highlights || []).map(item => `<li>${icon('check', 16)}${esc(item)}</li>`).join('');
  return `<article class="work-card reveal">
    <div class="work-card__copy">
      <div class="work-card__top"><span class="pill">${esc(project.category || 'Proyecto')}</span><span class="work-card__kind">Caso de estudio · ${project.sections.length} etapas</span></div>
      <h3><a href="${projectUrl(project)}">${esc(project.name)}</a></h3>
      <p>${esc(project.cardSummary || project.summary)}</p>
      ${highlights ? `<ul class="work-card__highlights">${highlights}</ul>` : ''}
      ${buttonRow(button('Ver caso de estudio', projectUrl(project)), button('Código', safeUrl(project.githubUrl), 'outline', 'github'))}
    </div>
    <a class="work-card__media tilt" href="${projectUrl(project)}" tabindex="-1" aria-hidden="true"><span class="tilt__inner"><img src="${asset(image)}" alt="" loading="lazy" decoding="async"><span class="tilt__shine"></span></span></a>
  </article>`;
}

function services() {
  const code = `<div class="code-window" aria-hidden="true"><div class="code-window__bar"><span></span><span></span><span></span><small>CheckoutController.cs</small></div><pre><code><span class="c">// Crea el pedido y redirige al pago</span>
<span class="a">[HttpPost]</span>
<span class="k">public async</span> <span class="t">Task</span>&lt;<span class="t">IActionResult</span>&gt; <span class="m">Checkout</span>(<span class="t">OrderDto</span> order)
{
    <span class="k">var</span> pedido = <span class="k">await</span> _orders.<span class="m">CreateAsync</span>(order);
    <span class="k">var</span> pago = <span class="k">await</span> _mercadoPago.<span class="m">PreferenceAsync</span>(pedido);
    <span class="k">return</span> <span class="m">Redirect</span>(pago.InitPoint);
}</code></pre></div>`;
  const flow = ['Descubrir', 'Comprar', 'Pagar', 'Seguir', 'Administrar']
    .map(step => `<li>${esc(step)}</li>`).join('');
  const card = (cls, glyph, title, text, extra = '') => `<article class="bento-card ${cls} spotlight reveal"><span class="bento-card__icon" aria-hidden="true">${icon(glyph, 22)}</span><h3>${title}</h3><p>${text}</p>${extra}</article>`;
  return `<section class="section" id="servicios" aria-labelledby="servicios-title"><div class="shell">
    <header class="section-head reveal">${eyebrow('02', 'Qué hago')}<h2 id="servicios-title">De la base de datos<br>a la <em>experiencia.</em></h2><p class="section-head__lead">Construyo aplicaciones completas: lógica de negocio sólida, datos bien modelados e interfaces que se sienten simples.</p></header>
    <div class="bento">
      ${card('bento-card--code', 'server', 'Backend con .NET', 'ASP.NET Core MVC, C# y arquitectura en capas para lógica de negocio clara, segura y fácil de mantener.', code)}
      ${card('bento-card--db', 'database', 'Datos y persistencia', 'Modelado en SQL Server y acceso con Entity Framework Core, pensado para crecer.', tags(['SQL Server', 'EF Core', 'LINQ']))}
      ${card('bento-card--front', 'monitor', 'Frontend responsive', 'Interfaces con Razor, JavaScript y Bootstrap que funcionan igual de bien en desktop y mobile.', tags(['Razor', 'JavaScript', 'Bootstrap 5']))}
      ${card('bento-card--pay', 'card', 'Pagos e integraciones', 'Integración con Mercado Pago y servicios externos, con flujos de compra confiables.')}
      ${card('bento-card--product', 'compass', 'Enfoque en producto', 'Pienso el recorrido completo del usuario, no solo pantallas sueltas.', `<ol class="flow" aria-label="Flujo de un e-commerce">${flow}</ol>`)}
    </div>
  </div></section>`;
}

function about() {
  const steps = [
    ['01', 'Entender', 'Escucho el problema real antes de escribir una línea de código.'],
    ['02', 'Construir', 'Arquitectura clara y código mantenible, preparado para crecer.'],
    ['03', 'Entregar', 'Un producto usable, responsive y listo para usarse en el mundo real.']
  ].map(([n, title, text]) => `<li><span class="steps__num">${n}</span><div><strong>${title}</strong><p>${text}</p></div></li>`).join('');
  const initials = site.fullName.split(' ').map(part => part[0]).join('');
  return `<section class="section" id="sobre-mi" aria-labelledby="sobre-mi-title"><div class="shell about">
    <div class="about__copy reveal">${eyebrow('03', 'Sobre mí')}<h2 id="sobre-mi-title">Desarrollo soluciones que generan <em>valor.</em></h2><p>Soy ${esc(site.fullName)}, desarrollador Full Stack .NET, con foco en crear soluciones web modernas, funcionales y bien diseñadas.</p><p>Me interesa transformar ideas en productos reales que las personas puedan usar y que realmente funcionen.</p>${buttonRow(button('Ver LinkedIn', safeUrl(site.links.linkedin), 'outline', 'linkedin'), button('Ver GitHub', safeUrl(site.links.github), 'outline', 'github'))}</div>
    <aside class="profile-card tilt-soft spotlight reveal" style="--d:120ms" aria-label="Cómo trabajo">
      <div class="profile-card__head"><span class="avatar" aria-hidden="true">${esc(initials)}</span><div><strong>${esc(site.fullName)}</strong><small>${esc(site.role)}</small></div><span class="profile-card__status"><span class="status-dot"></span>Disponible</span></div>
      <p class="profile-card__label">Cómo trabajo</p>
      <ol class="steps">${steps}</ol>
    </aside>
  </div></section>`;
}

function homeContact() {
  const email = site.links.email && /^mailto:[^\s]+$/i.test(site.links.email) ? site.links.email : null;
  const address = email ? email.replace(/^mailto:/i, '') : '';
  const links = [
    ['WhatsApp', 'Hablemos directo', safeUrl(site.links.whatsapp), 'whatsapp'],
    ['LinkedIn', 'Perfil profesional', safeUrl(site.links.linkedin), 'linkedin'],
    ['GitHub', 'Código y proyectos', safeUrl(site.links.github), 'github'],
    ['Instagram', 'Seguime', safeUrl(site.links.instagram), 'instagram']
  ].filter(([, , href]) => href).map(([title, description, href, glyph]) =>
    `<a class="contact-link contact-link--${glyph}" href="${esc(href)}" target="_blank" rel="noopener noreferrer"><span class="contact-link__icon" aria-hidden="true">${icon(glyph, 20)}</span><span class="contact-link__label"><strong>${esc(title)}</strong><small>${esc(description)}</small></span>${icon('arrow', 16)}</a>`
  ).join('');
  const emailBox = email ? `<div class="contact__email"><a href="${esc(email)}">${esc(address)}</a><button class="copy-btn" type="button" data-copy="${esc(address)}">${icon('copy', 16)}<span>Copiar</span></button></div>` : '';
  return `<section class="contact" id="contacto" aria-labelledby="contacto-title"><div class="contact__bg" aria-hidden="true"></div><div class="shell contact__inner reveal">
    ${eyebrow('04', 'Contacto')}
    <h2 class="contact__title" id="contacto-title">Hablemos.</h2>
    <p class="contact__lead">¿Tenés una idea, un proyecto o una oportunidad laboral? Estoy listo para conversar.</p>
    ${emailBox}
    <div class="contact__links">${links}</div>
  </div></section>`;
}

function home() {
  const content = `
    <section class="hero" id="inicio">
      ${heroMedia()}
      <div class="shell hero__inner">
        <div class="hero__copy">
          <p class="eyebrow hero__eyebrow">Desarrollador Full Stack</p>
          <h1 class="hero__title">${splitWords('Construyendo soluciones web')} <em>${splitWords('reales.', 3)}</em></h1>
          <p class="lead hero__lead">Aplicaciones modernas, escalables y enfocadas en resolver problemas del mundo real.</p>
          ${buttonRow(button('Contactame', '#contacto', 'outline'))}
        </div>
      </div>
    </section>
    <section class="section" id="proyectos" aria-labelledby="proyectos-title"><div class="shell">
      <header class="section-head reveal">${eyebrow('01', 'Proyectos destacados')}<h2 id="proyectos-title">Aplicaciones reales,<br>con impacto <em>real.</em></h2><p class="section-head__lead">Casos completos, desde la experiencia de compra hasta la gestión del negocio.</p></header>
      <div class="work-list">${projects.map(workCard).join('')}</div>
    </div></section>
    ${services()}
    ${about()}
    ${homeContact()}`;
  return page({ title: `${site.name} | Full Stack .NET Developer`, description: site.description, content, onHome: true });
}

function caseMedia(section) {
  if (!section.media.length) return '';
  const desktop = section.media.find(media => media.type === 'desktop');
  const mobile = section.media.find(media => media.type === 'mobile');
  return `<div class="case-media ${mobile && desktop ? 'case-media--duo' : mobile ? 'case-media--phone-only' : ''}">${desktop ? `<div class="case-screen">${image(desktop.src, desktop.alt)}</div>` : ''}${mobile ? `<div class="case-phone"><div class="case-phone__notch"></div>${image(mobile.src, mobile.alt)}</div>` : ''}</div>`;
}

// Video de fondo compartido por el hero de la home y el de los casos de estudio.
const heroMedia = () => `<div class="hero__media" aria-hidden="true"><video class="hero__video" src="${asset('/assets/hero/setup-animado.mp4')}" autoplay muted loop playsinline preload="auto" disablepictureinpicture></video><div class="hero__shade"></div></div>`;

function caseStudy(project) {
  const isNib = project.slug === 'nib-indumentary';
  const caseTitle = isNib ? '<span>N|B</span><span>Indumentary</span>' : esc(project.name);
  const heroDescription = isNib
    ? 'E-commerce de indumentaria desarrollado con ASP.NET Core MVC, con una experiencia completa de compra y gestión.'
    : project.summary;
  const heroActions = buttonRow(
    !isNib && button('Ver proyecto', '#paso-01'),
    button('Ver código', safeUrl(project.githubUrl), 'outline', 'github')
  );
  const caseSection = (section, index, stagger = null) => `<section class="case-section ${index % 2 ? 'case-section--reverse' : ''} ${!section.media.length ? 'case-section--closing' : ''}" id="paso-${section.number}"${stagger === null ? '' : ` style="--i:${stagger}"`}><div class="shell case-grid"><div class="case-copy reveal"><span class="case-number">${section.number}</span><p class="eyebrow">${esc(section.label)}</p><h2>${esc(section.title)}</h2><p>${esc(section.description)}</p>${index === project.sections.length - 1 ? `${tags(project.stack)}${projectActions(project)}` : ''}</div>${caseMedia(section)}</div></section>`;
  // La primera etapa queda siempre visible; el resto asoma difuminado y se despliega con un botón.
  const [firstSection, ...moreSections] = project.sections;
  const preview = moreSections.slice(0, 3);
  const extra = moreSections.length - preview.length;
  const stack = `<span class="case-toggle__stack" aria-hidden="true">${preview.map(section => `<span>${esc(section.number)}</span>`).join('')}${extra > 0 ? `<span>+${extra}</span>` : ''}</span>`;
  const caseMore = moreSections.length ? `
    <div class="case-more" id="case-more"><div class="case-more__inner">
      ${moreSections.map((section, i) => caseSection(section, i + 1, Math.min(i, 3))).join('')}
      <div class="case-toggle-row case-toggle-row--end shell"><button class="case-toggle case-toggle--collapse" type="button" aria-controls="case-more" aria-expanded="true"><span class="case-toggle__text"><strong>Ocultar el recorrido</strong></span><span class="case-toggle__icon" aria-hidden="true">${icon('down', 18)}</span></button></div>
    </div></div>
    <div class="case-toggle-row case-toggle-row--start shell"><button class="case-toggle case-toggle--expand" type="button" aria-expanded="false" aria-controls="case-more">${stack}<span class="case-toggle__text"><strong>Ver el recorrido completo</strong><small>${esc(preview.map(section => section.label).join(' · '))}${extra > 0 ? ` y ${extra} más` : ''}</small></span><span class="case-toggle__icon" aria-hidden="true">${icon('down', 18)}</span></button></div>` : '';
  const content = `
    <section class="hero hero--case">
      ${heroMedia()}
      <div class="shell hero__inner"><div class="hero__copy"><a class="back-link" href="${route()}#proyectos">← Volver a proyectos</a><p class="eyebrow hero__eyebrow">${isNib ? 'E-COMMERCE DE INDUMENTARIA' : esc(project.eyebrow || 'PROYECTO')}</p><h1 class="hero__title">${caseTitle}</h1><p class="lead hero__lead">${esc(heroDescription)}</p>${heroActions}</div></div>
    </section>
    ${firstSection ? caseSection(firstSection, 0) : ''}
    ${caseMore}
    ${finalCta(true)}`;
  return page({ title: `${project.name} | Caso de estudio · Baldovino`, description: project.summary, content, currentPath: `projects/${project.slug}/`, ogImage: project.hero.desktop });
}

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
await cp(path.join(root, 'public'), dist, { recursive: true });
await writeFile(path.join(dist, 'styles.css'), await readFile(path.join(root, 'src/styles.css')));
await writeFile(path.join(dist, 'main.js'), await readFile(path.join(root, 'src/main.js')));
await writeFile(path.join(dist, 'index.html'), home());
for (const project of projects) {
  const folder = path.join(dist, 'projects', project.slug);
  await mkdir(folder, { recursive: true });
  await writeFile(path.join(folder, 'index.html'), caseStudy(project));
}
await writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n${origin ? `Sitemap: ${origin}${route('sitemap.xml')}\n` : ''}`);
if (origin) {
  const urls = [route(), ...projects.map(project => projectUrl(project))];
  await writeFile(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="utf-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(url => `<url><loc>${esc(`${origin}${url}`)}</loc></url>`).join('')}</urlset>`);
}
console.log(`Built ${projects.length + 1} pages in dist/ (base: ${base})`);
