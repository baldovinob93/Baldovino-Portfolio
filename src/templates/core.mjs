// Utilidades compartidas por todas las plantillas: rutas, escape de HTML,
// íconos, botones e imágenes con dimensiones reales (evita saltos de layout).
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { site } from '../data/projects.mjs';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const rawBase = process.env.SITE_BASE_PATH || '/';
export const base = `/${rawBase.split('/').filter(Boolean).join('/')}${rawBase === '/' ? '' : '/'}`;
export const origin = (process.env.SITE_URL || site.url || '').replace(/\/$/, '');
export const assetVersion = process.env.GITHUB_SHA?.slice(0, 8) || Date.now().toString(36);

export const route = (url = '') => `${base}${url.replace(/^\//, '')}`;
export const asset = src => route(src);
export const absolute = url => (origin ? `${origin}${route(url)}` : '');

export const esc = (value = '') => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

export const safeUrl = value => {
  if (typeof value !== 'string' || !value.trim()) return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && url.hostname ? url.href : null;
  } catch {
    return null;
  }
};

export const mailto = value => (typeof value === 'string' && /^mailto:[^\s@]+@[^\s@]+$/i.test(value) ? value : null);

// Íconos de trazo (24×24, mismo grosor en todo el sitio).
const paths = {
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  'arrow-up-right': '<path d="M7 17 17 7M8 7h9v9"/>',
  down: '<path d="M12 4v15m-6-6 6 6 6-6"/>',
  up: '<path d="M12 20V5m-6 6 6-6 6 6"/>',
  github: '<path d="M9 19c-4 1.3-4-2-6-2m12 4v-3.2a2.8 2.8 0 0 0-.8-2.2c2.7-.3 5.6-1.3 5.6-6A4.7 4.7 0 0 0 18.5 6a4.3 4.3 0 0 0-.1-3s-1 0-3 1.6a10.3 10.3 0 0 0-5.6 0C7.8 3 6.8 3 6.8 3a4.3 4.3 0 0 0-.1 3A4.7 4.7 0 0 0 5.4 9.6c0 4.7 2.9 5.7 5.6 6a2.8 2.8 0 0 0-.8 2.2V21"/>',
  linkedin: '<path d="M4 9v11M4 4v.1M9 20v-11h4v1.5c.7-1.1 1.7-1.7 3.2-1.7 2.5 0 3.8 1.5 3.8 4.4V20h-4v-5.1c0-1.3-.3-2.2-1.5-2.2-1.1 0-1.5.8-1.5 2.2V20z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  whatsapp: '<path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.4-4.7A8.5 8.5 0 1 1 20.5 11.7Z"/><path d="M8.7 7.8c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.8 1.9c.1.3.1.5-.1.7l-.6.8c-.2.2-.2.4-.1.6.5 1 1.3 1.8 2.3 2.4.2.1.4.1.6-.1l.9-1c.2-.2.4-.2.7-.1l1.8.9c.3.1.4.3.4.5v.5c0 .3-.1.6-.4.8-.5.4-1.2.7-2 .7-1.6 0-3.7-1-5.3-2.6S7.1 10 7.3 8.8c.1-.4.3-.7.5-1Z"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M5 5l14 14M19 5 5 19"/>',
  check: '<path d="m5 12.5 4.2 4.2L19 7"/>',
  download: '<path d="M12 4v11m-5-5 5 5 5-5M5 20h14"/>',
  server: '<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01M11 7.5h6M11 16.5h6"/>',
  layout: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/>',
  database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
  shield: '<path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/>',
  cloud: '<path d="M7 18a4.5 4.5 0 1 1 .9-8.9A6 6 0 0 1 19.5 11 3.5 3.5 0 0 1 18 18H7Z"/>',
  expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'
};

export function icon(name, size = 18) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths[name] || ''}</svg>`;
}

// Logo de Gmail a color (la "M" con los colores de Google).
export const gmailIcon = '<svg width="26" height="20" viewBox="52 42 88 66" aria-hidden="true" focusable="false"><path fill="#4285f4" d="M58 108h14V74L52 59v43c0 3.32 2.69 6 6 6"/><path fill="#34a853" d="M120 108h14c3.32 0 6-2.69 6-6V59l-20 15"/><path fill="#fbbc04" d="M120 48v26l20-15v-8c0-7.42-8.47-11.65-14.4-7.2"/><path fill="#ea4335" d="M72 74V48l24 18 24-18v26L96 92"/><path fill="#c5221f" d="M52 51v8l20 15V48l-5.6-4.2c-5.94-4.45-14.4-.22-14.4 7.2"/></svg>';

const isExternal = href => /^https?:\/\//.test(href);
const externalAttrs = href => (isExternal(href) ? ' target="_blank" rel="noopener noreferrer"' : '');

// Botón/enlace. iconName = null para un botón sin ícono. extra = atributos adicionales.
export const button = (label, href, kind = 'primary', iconName = 'arrow', extra = '') => href
  ? `<a class="button button--${kind}" href="${esc(href)}"${externalAttrs(href)}${extra}><span>${esc(label)}</span>${iconName ? icon(iconName, 16) : ''}</a>`
  : '';

export const buttonRow = (...buttons) => {
  const content = buttons.filter(Boolean).join('');
  return content ? `<div class="button-row">${content}</div>` : '';
};

export const tags = (items, label = 'Tecnologías') => `<ul class="tags" aria-label="${esc(label)}">${items.map(item => `<li>${esc(item)}</li>`).join('')}</ul>`;

export const projectUrl = project => route(`projects/${project.slug}/`);

// Video de fondo compartido por el hero de la home y el de los casos de estudio.
// El video se asigna desde main.js recién cuando terminó de cargar la página, para
// no competir con el texto y los estilos (mejor tiempo de carga).
export const heroMedia = () => `<div class="hero__media" aria-hidden="true"><video class="hero__video" data-src="${asset('/assets/hero/setup-animado.mp4')}" muted loop playsinline preload="none" disablepictureinpicture></video><div class="hero__shade"></div></div>`;

// Encabezado de sección: número, etiqueta, título y bajada.
export const sectionHead = ({ num, label, title, lead = '', id }) => `<header class="section-head reveal"><p class="eyebrow"><span class="eyebrow__num">${num}</span>${esc(label)}</p><h2${id ? ` id="${id}"` : ''}>${title}</h2>${lead ? `<p class="section-head__lead">${lead}</p>` : ''}</header>`;
export const splitWords = (text, start = 0) => text.split(' ').map((word, i) => `<span class="w" style="--i:${start + i}">${word}</span>`).join(' ');

// Lee ancho y alto desde el encabezado del archivo (PNG, JPEG, WebP) sin dependencias.
const sizeCache = new Map();
export function imageSize(src) {
  if (sizeCache.has(src)) return sizeCache.get(src);
  let size = null;
  try {
    const data = readFileSync(path.join(root, 'public', src));
    if (data.toString('ascii', 1, 4) === 'PNG') {
      size = [data.readUInt32BE(16), data.readUInt32BE(20)];
    } else if (data[0] === 0xff && data[1] === 0xd8) {
      let offset = 2;
      while (offset < data.length) {
        const marker = data[offset + 1];
        const length = data.readUInt16BE(offset + 2);
        if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
          size = [data.readUInt16BE(offset + 7), data.readUInt16BE(offset + 5)];
          break;
        }
        offset += 2 + length;
      }
    } else if (data.toString('ascii', 0, 4) === 'RIFF' && data.toString('ascii', 8, 12) === 'WEBP') {
      const chunk = data.toString('ascii', 12, 16);
      if (chunk === 'VP8X') size = [1 + data.readUIntLE(24, 3), 1 + data.readUIntLE(27, 3)];
      else if (chunk === 'VP8 ') size = [data.readUInt16LE(26) & 0x3fff, data.readUInt16LE(28) & 0x3fff];
      else if (chunk === 'VP8L') {
        const bits = data.readUInt32LE(21);
        size = [(bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1];
      }
    }
  } catch {
    size = null;
  }
  sizeCache.set(src, size);
  return size;
}

export function image(src, alt, { className = '', eager = false, sizes = '' } = {}) {
  const size = imageSize(src);
  const dims = size ? ` width="${size[0]}" height="${size[1]}"` : '';
  return `<img${className ? ` class="${className}"` : ''} src="${asset(src)}" alt="${esc(alt)}"${dims} loading="${eager ? 'eager' : 'lazy'}" decoding="async"${eager ? ' fetchpriority="high"' : ''}${sizes ? ` sizes="${sizes}"` : ''}>`;
}
