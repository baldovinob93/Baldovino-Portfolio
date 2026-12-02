// Estructura común de todas las páginas: <head> con SEO, header, footer.
import { site } from '../data/projects.mjs';
import { absolute, asset, assetVersion, esc, icon, imageSize, route, safeUrl } from './core.mjs';

// Secciones de la home (el orden define la navegación).
export const navItems = [
  ['inicio', 'Inicio'],
  ['proyectos', 'Proyectos'],
  ['servicios', 'Servicios'],
  ['stack', 'Stack'],
  ['sobre-mi', 'Sobre mí'],
  ['contacto', 'Contacto']
];

const socials = () => [
  ['GitHub', safeUrl(site.links.github), 'github'],
  ['LinkedIn', safeUrl(site.links.linkedin), 'linkedin'],
  ['Instagram', safeUrl(site.links.instagram), 'instagram']
].filter(([, href]) => href);

// Fuentes sin bloquear el render: se cargan como "print" y se activan al terminar.
const fontsHref = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&family=Instrument+Serif:ital@0;1&display=swap';
const fonts = `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="${esc(fontsHref)}" media="print" onload="this.media='all'"><noscript><link rel="stylesheet" href="${esc(fontsHref)}"></noscript>`;

export function header(onHome = false) {
  const link = id => (onHome ? `#${id}` : `${route()}#${id}`);
  const nav = navItems.map(([id, label], i) => `<a href="${link(id)}" data-nav="${id}"${i === 0 && onHome ? ' aria-current="true"' : ''}>${label}</a>`).join('');
  const mobileNav = navItems.map(([id, label], i) => `<a href="${link(id)}" data-nav="${id}"><span>0${i + 1}</span>${label}</a>`).join('');
  const socialIcons = socials().filter(([label]) => label !== 'Instagram')
    .map(([label, href, glyph]) => `<a class="icon-link" href="${esc(href)}" target="_blank" rel="noopener noreferrer" aria-label="${label} (abre en otra pestaña)">${icon(glyph, 19)}</a>`).join('');
  const mobileSocial = socials().map(([label, href, glyph]) => `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${icon(glyph, 18)}${label}</a>`).join('');
  return `<header class="site-header" id="top">
    <span class="scroll-progress" aria-hidden="true"></span>
    <div class="shell header-inner">
      <a class="brand" href="${route()}" aria-label="Baldovino, ir al inicio"><span class="brand__mark" aria-hidden="true"></span><span>Baldovino</span></a>
      <nav class="desktop-nav" aria-label="Navegación principal">${nav}<span class="nav-indicator" aria-hidden="true"></span></nav>
      <div class="header-actions">${socialIcons}<a class="button button--header" href="${link('contacto')}"><span>Hablemos</span>${icon('arrow', 15)}</a></div>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Abrir menú"><span class="menu-toggle__bars" aria-hidden="true"></span></button>
    </div>
    <div class="mobile-menu" id="mobile-menu" hidden>
      <nav aria-label="Navegación móvil">${mobileNav}</nav>
      <div class="mobile-menu__footer">
        <a class="button button--primary" href="${link('contacto')}"><span>Hablemos</span>${icon('arrow', 16)}</a>
        <div class="mobile-menu__social">${mobileSocial}</div>
      </div>
    </div>
  </header>`;
}

export function footer() {
  const sections = navItems.map(([id, label]) => `<a href="${route()}#${id}">${label}</a>`).join('');
  const social = socials().map(([label, href, glyph]) => `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${icon(glyph, 17)}<span>${label}</span></a>`).join('');
  const year = new Date().getFullYear();
  return `<footer class="footer">
    <div class="shell footer__grid">
      <div class="footer__brand">
        <a class="brand" href="${route()}"><span class="brand__mark" aria-hidden="true"></span><span>Baldovino</span></a>
        <p>${esc(site.fullName)} · ${esc(site.role)}.<br>Aplicaciones web con C#, ASP.NET Core y SQL Server.</p>
      </div>
      <nav class="footer__col" aria-label="Secciones del sitio"><p class="footer__title">Secciones</p>${sections}</nav>
      <div class="footer__col footer__social"><p class="footer__title">Redes</p>${social}</div>
    </div>
    <div class="shell footer__bottom">
      <span>© ${year} ${esc(site.fullName)}</span>
      <span class="footer__built">Sitio estático generado con Node.js y publicado en GitHub Pages</span>
      <a class="footer__top" href="#top">Volver arriba ${icon('up', 15)}</a>
    </div>
  </footer>`;
}

// Datos estructurados (schema.org) para buscadores.
function structuredData(extra) {
  const sameAs = [site.links.github, site.links.linkedin, site.links.instagram].map(safeUrl).filter(Boolean);
  const person = {
    '@type': 'Person',
    name: site.fullName,
    jobTitle: site.role,
    url: absolute('') || undefined,
    sameAs,
    knowsAbout: ['C#', '.NET', 'ASP.NET Core', 'Entity Framework Core', 'SQL Server', 'JavaScript', 'Mercado Pago']
  };
  const graph = [person, { '@type': 'WebSite', name: `${site.fullName} | Portfolio`, url: absolute('') || undefined, inLanguage: 'es-AR' }];
  if (extra) graph.push(extra);
  return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`;
}

export function page({ title, description, content, currentPath = '', onHome = false, ogImage, ogImageAlt, type = 'website', schema }) {
  const canonical = absolute(currentPath);
  const image = ogImage || '/assets/nib/nib-showcase.jpg';
  const imageUrl = absolute(image);
  const size = imageSize(image);
  const meta = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}">`,
    `<meta name="author" content="${esc(site.fullName)}">`,
    '<meta name="robots" content="index, follow">',
    canonical && `<link rel="canonical" href="${esc(canonical)}">`,
    `<meta property="og:type" content="${type}">`,
    '<meta property="og:locale" content="es_AR">',
    `<meta property="og:site_name" content="${esc(site.fullName)}">`,
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(description)}">`,
    canonical && `<meta property="og:url" content="${esc(canonical)}">`,
    imageUrl && `<meta property="og:image" content="${esc(imageUrl)}">`,
    imageUrl && size && `<meta property="og:image:width" content="${size[0]}"><meta property="og:image:height" content="${size[1]}">`,
    imageUrl && `<meta property="og:image:alt" content="${esc(ogImageAlt || 'N|B Indumentary en notebook y celular')}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${esc(title)}">`,
    `<meta name="twitter:description" content="${esc(description)}">`,
    imageUrl && `<meta name="twitter:image" content="${esc(imageUrl)}">`
  ].filter(Boolean).join('');
  return `<!doctype html><html lang="es-AR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#050b19"><meta name="color-scheme" content="dark">${meta}<link rel="icon" type="image/svg+xml" href="${route('favicon.svg')}">${fonts}<link rel="stylesheet" href="${route('styles.css')}?v=${assetVersion}"><script>document.documentElement.classList.add('js')</script><script src="${route('main.js')}?v=${assetVersion}" defer></script><script src="${route('tunnel.js')}?v=${assetVersion}" defer></script>${structuredData(schema)}</head><body><div class="ambient" aria-hidden="true"><span></span><span></span></div><a class="skip-link" href="#main">Saltar al contenido</a>${header(onHome)}<main id="main">${content}</main>${footer()}</body></html>`;
}

export { asset };
