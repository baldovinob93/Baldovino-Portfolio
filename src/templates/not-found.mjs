// Página 404 (GitHub Pages la usa para rutas inexistentes).
import { site } from '../data/projects.mjs';
import { button, buttonRow, route } from './core.mjs';
import { page } from './layout.mjs';

export function notFound() {
  const content = `<section class="not-found" aria-labelledby="nf-title"><div class="shell">
      <p class="eyebrow">Error 404</p>
      <h1 id="nf-title">Esta página <em>no existe.</em></h1>
      <p class="lead">Puede que el enlace esté desactualizado. Volvé al inicio o mirá los proyectos.</p>
      ${buttonRow(button('Ir al inicio', route()), button('Ver proyectos', `${route()}#proyectos`, 'outline'))}
    </div></section>`;
  const html = page({ title: `Página no encontrada | ${site.fullName}`, description: 'La página que buscás no existe.', content, currentPath: '404.html' });
  return html.replace('<meta name="robots" content="index, follow">', '<meta name="robots" content="noindex">');
}
