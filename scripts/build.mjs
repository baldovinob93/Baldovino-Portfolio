// Genera el sitio estático en dist/ a partir de src/ y public/.
// Las plantillas viven en src/templates/ y el contenido en src/data/projects.mjs.
import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { projects } from '../src/data/projects.mjs';
import { base, esc, origin, projectUrl, root, route } from '../src/templates/core.mjs';
import { caseStudy } from '../src/templates/case-study.mjs';
import { home } from '../src/templates/home.mjs';
import { notFound } from '../src/templates/not-found.mjs';

const dist = path.join(root, 'dist');

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
await cp(path.join(root, 'public'), dist, { recursive: true });

// El CSS vive en src/styles/ separado por tema; se une en orden alfabético
// (el prefijo numérico define el orden de la cascada).
const styleDir = path.join(root, 'src/styles');
const styleFiles = (await readdir(styleDir)).filter(name => name.endsWith('.css')).sort();
const css = (await Promise.all(styleFiles.map(name => readFile(path.join(styleDir, name), 'utf8')))).join('\n').replace(/\r\n/g, '\n');
await writeFile(path.join(dist, 'styles.css'), css);

for (const script of ['main.js', 'tunnel.js']) {
  await writeFile(path.join(dist, script), await readFile(path.join(root, 'src', script)));
}

await writeFile(path.join(dist, 'index.html'), home());
for (const project of projects) {
  const folder = path.join(dist, 'projects', project.slug);
  await mkdir(folder, { recursive: true });
  await writeFile(path.join(folder, 'index.html'), caseStudy(project));
}
// GitHub Pages sirve 404.html para cualquier ruta inexistente.
await writeFile(path.join(dist, '404.html'), notFound());

await writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n${origin ? `Sitemap: ${origin}${route('sitemap.xml')}\n` : ''}`);
if (origin) {
  const today = new Date().toISOString().slice(0, 10);
  const urls = [route(), ...projects.map(project => projectUrl(project))];
  await writeFile(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="utf-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(url => `<url><loc>${esc(`${origin}${url}`)}</loc><lastmod>${today}</lastmod></url>`).join('')}</urlset>`);
}
console.log(`Built ${projects.length + 2} pages in dist/ (base: ${base})`);
