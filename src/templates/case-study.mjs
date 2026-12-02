// Páginas de caso de estudio: producto (recorrido visual) + profundidad técnica.
import { site } from '../data/projects.mjs';
import { asset, button, buttonRow, esc, heroMedia, icon, image, route, safeUrl, tags } from './core.mjs';
import { page } from './layout.mjs';

// Capturas ampliables: el enlace abre la imagen sola; con JS se muestra en un visor.
const zoomable = (media, className) => `<a class="zoomable ${className}" href="${asset(media.src)}" data-caption="${esc(media.alt)}" aria-label="Ampliar imagen: ${esc(media.alt)}">${image(media.src, media.alt)}<span class="zoomable__hint" aria-hidden="true">${icon('expand', 16)}</span></a>`;

function caseMedia(section) {
  if (!section.media.length) return '';
  const desktop = section.media.find(media => media.type === 'desktop');
  const mobile = section.media.find(media => media.type === 'mobile');
  const layout = mobile && desktop ? 'case-media--duo' : mobile ? 'case-media--phone-only' : '';
  return `<div class="case-media ${layout}">${desktop ? `<div class="case-screen">${zoomable(desktop, 'case-screen__link')}</div>` : ''}${mobile ? `<div class="case-phone"><div class="case-phone__notch"></div>${zoomable(mobile, 'case-phone__link')}</div>` : ''}</div>`;
}

function finalCta() {
  return `<section class="section final-cta case-final-cta"><div class="shell final-cta__grid"><div class="final-cta__copy reveal"><p class="eyebrow">Hablemos de tu idea</p><h2>¿Querés construir algo así?</h2><p>Estoy disponible para conversar sobre proyectos, colaboraciones y oportunidades laborales.</p>${buttonRow(button('Contactame', `${route()}#contacto`), button('Ver mi LinkedIn', safeUrl(site.links.linkedin), 'outline', null))}</div></div></section>`;
}

// Bloque técnico con encabezado propio y ancla para el índice.
const techBlock = (id, kicker, title, lead, body) => `<section class="tech-block" id="${id}" aria-labelledby="${id}-title"><div class="shell">
      <header class="tech-block__head reveal"><p class="eyebrow">${kicker}</p><h2 id="${id}-title">${title}</h2>${lead ? `<p>${lead}</p>` : ''}</header>
      ${body}
    </div></section>`;

function overview(project) {
  const t = project.technical;
  const metrics = (project.metrics || []).map(([value, label]) => `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join('');
  const index = [
    ['recorrido', 'Recorrido del producto'],
    ['arquitectura', 'Arquitectura'],
    ['datos', 'Modelo de datos'],
    ['logica', 'Lógica de negocio'],
    ['seguridad', 'Seguridad'],
    ['decisiones', 'Decisiones técnicas']
  ].map(([id, label], i) => `<li><a href="#${id}"><span>0${i + 1}</span>${label}</a></li>`).join('');
  return `<section class="case-overview" id="resumen" aria-labelledby="resumen-title"><div class="shell case-overview__grid">
      <div class="case-overview__main reveal">
        <p class="eyebrow">Resumen del proyecto</p>
        <h2 id="resumen-title">Del problema<br>a la <em>solución.</em></h2>
        <div class="problem-solution">
          <div><h3>El problema</h3><p>${esc(t.problem)}</p></div>
          <div><h3>La solución</h3><p>${esc(t.solution)}</p></div>
        </div>
        <dl class="case-facts">
          <div><dt>Rol</dt><dd>${esc(project.role)}</dd></div>
          <div><dt>Año</dt><dd>${esc(project.year)}</dd></div>
          <div><dt>Tipo</dt><dd>${esc(project.category)}</dd></div>
          <div><dt>Estado</dt><dd>${project.status === 'completo' ? 'Completo' : 'En desarrollo'}</dd></div>
        </dl>
        ${metrics ? `<dl class="metrics metrics--case">${metrics}</dl>` : ''}
        ${tags(project.heroStack || project.stack)}
      </div>
      <nav class="case-index reveal" aria-label="Contenido del caso de estudio">
        <p class="case-index__title">En esta página</p>
        <ol>${index}</ol>
      </nav>
    </div></section>`;
}

function architecture(project) {
  const { layers, integrations } = project.technical.architecture;
  const layerItems = layers.map(([name, text], i) => `<li class="arch__layer" style="--i:${i}"><span class="arch__name">${esc(name)}</span><p>${esc(text)}</p></li>`).join('');
  const integrationItems = integrations.map(([name, text]) => `<li class="arch__integration"><span class="arch__name">${esc(name)}</span><p>${esc(text)}</p></li>`).join('');
  return techBlock('arquitectura', 'Arquitectura', 'Cómo está <em>construido.</em>', 'Una aplicación ASP.NET Core MVC por capas. Las integraciones externas se conectan a la capa de servicios.', `<div class="arch reveal">
        <ol class="arch__stack" aria-label="Capas de la aplicación">${layerItems}</ol>
        <div class="arch__bridge" aria-hidden="true"><span></span></div>
        <ul class="arch__side" aria-label="Integraciones externas">${integrationItems}</ul>
      </div>`);
}

function dataModel(project) {
  const { dataModel: groups, constraints } = project.technical;
  const columns = groups.map(([name, entities]) => `<div class="er__group"><h3>${esc(name)}</h3><ul>${entities.map(entity => `<li>${esc(entity)}</li>`).join('')}</ul></div>`).join('');
  const total = groups.reduce((sum, [, entities]) => sum + entities.length, 0);
  return techBlock('datos', 'Modelo de datos', `${total} entidades, <em>una sola verdad.</em>`, 'SQL Server con Entity Framework Core. La integridad no depende de la interfaz: está garantizada por la base de datos.', `<div class="er reveal">${columns}</div>
      <div class="constraints reveal"><h3>Reglas de integridad</h3><ul class="checklist">${constraints.map(item => `<li>${icon('check', 16)}${esc(item)}</li>`).join('')}</ul></div>`);
}

const pairList = (items, className) => `<ul class="${className}">${items.map(([title, text], i) => `<li class="reveal" style="--d:${(i % 3) * 80}ms"><h3>${esc(title)}</h3><p>${esc(text)}</p></li>`).join('')}</ul>`;

function businessLogic(project) {
  return techBlock('logica', 'Lógica de negocio', 'Las reglas que <em>sostienen</em> la tienda.', 'Los casos difíciles de un e-commerce, resueltos del lado del servidor.', pairList(project.technical.businessLogic, 'logic-list'));
}

function security(project) {
  const items = project.technical.security.map(([title, text], i) => `<li class="reveal" style="--d:${(i % 3) * 80}ms"><span class="security__icon" aria-hidden="true">${icon('shield', 20)}</span><h3>${esc(title)}</h3><p>${esc(text)}</p></li>`).join('');
  return techBlock('seguridad', 'Seguridad', 'Pensado para <em>cobrar dinero real.</em>', 'Medidas aplicadas en el código publicado del proyecto.', `<ul class="security">${items}</ul>`);
}

function decisions(project) {
  const items = project.technical.decisions.map(([challenge, solution], i) => `<li class="decision reveal" style="--d:${(i % 2) * 90}ms"><p class="decision__label">Desafío</p><h3>${esc(challenge)}</h3><p class="decision__label decision__label--solution">Solución</p><p>${esc(solution)}</p></li>`).join('');
  return techBlock('decisiones', 'Decisiones técnicas', 'Desafíos y cómo <em>los resolví.</em>', '', `<ol class="decisions">${items}</ol>
      <div class="tech-cta reveal">${buttonRow(button('Ver el código en GitHub', safeUrl(project.githubUrl), 'primary', 'github'), button('Demo en vivo', safeUrl(project.demoUrl), 'outline', 'external'))}</div>`);
}

export function caseStudy(project) {
  const isNib = project.slug === 'nib-indumentary';
  const caseTitle = isNib ? '<span>N|B</span><span>Indumentary</span>' : esc(project.name);
  const heroActions = buttonRow(
    button('Explorar el caso', '#resumen', 'primary', 'down'),
    button('Ver código', safeUrl(project.githubUrl), 'outline', 'github')
  );

  const caseSection = (section, index, stagger = null) => `<section class="case-section ${index % 2 ? 'case-section--reverse' : ''} ${!section.media.length ? 'case-section--closing' : ''}" id="paso-${section.number}"${stagger === null ? '' : ` style="--i:${stagger}"`}><div class="shell case-grid"><div class="case-copy reveal"><span class="case-number">${section.number}</span><p class="eyebrow">${esc(section.label)}</p><h2>${esc(section.title)}</h2><p>${esc(section.description)}</p>${index === project.sections.length - 1 ? `${tags(project.stack)}${buttonRow(button('Ver demo', safeUrl(project.demoUrl)), button('Ver código en GitHub', safeUrl(project.githubUrl), 'outline', 'github'))}` : ''}</div>${caseMedia(section)}</div></section>`;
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

  const technical = project.technical ? [architecture(project), dataModel(project), businessLogic(project), security(project), decisions(project)].join('') : '';

  const content = `
    <section class="hero hero--case" aria-labelledby="case-title">
      ${heroMedia()}
      <div class="shell hero__inner"><div class="hero__copy"><a class="back-link" href="${route()}#proyectos">← Volver a proyectos</a><p class="eyebrow hero__eyebrow">${isNib ? 'E-commerce de indumentaria' : esc(project.category || 'Proyecto')}</p><h1 class="hero__title" id="case-title">${caseTitle}</h1><p class="lead hero__lead">${esc(project.heroDescription || project.summary)}</p>${heroActions}</div></div>
    </section>
    ${project.technical ? overview(project) : ''}
    <div class="case-journey" id="recorrido">
      <header class="shell case-journey__head reveal"><p class="eyebrow">Recorrido del producto</p><h2>Así se usa <em>N|B.</em></h2></header>
      ${firstSection ? caseSection(firstSection, 0) : ''}
      ${caseMore}
    </div>
    ${technical ? `<div class="case-tech"><header class="shell case-tech__intro reveal"><p class="eyebrow">Bajo el capó</p><h2>La parte que <em>no se ve.</em></h2><p>Arquitectura, datos, reglas de negocio y seguridad, tomados del código publicado del proyecto.</p></header>${technical}</div>` : ''}
    ${finalCta()}
    <dialog class="lightbox" aria-label="Imagen ampliada"><figure><img alt=""><figcaption></figcaption></figure><button class="lightbox__close" type="button" aria-label="Cerrar">${icon('close', 20)}</button><button class="lightbox__nav lightbox__nav--prev" type="button" aria-label="Imagen anterior">${icon('arrow', 20)}</button><button class="lightbox__nav lightbox__nav--next" type="button" aria-label="Imagen siguiente">${icon('arrow', 20)}</button></dialog>`;

  const schema = {
    '@type': 'SoftwareSourceCode',
    name: project.name,
    description: project.summary,
    codeRepository: safeUrl(project.githubUrl) || undefined,
    programmingLanguage: ['C#', 'JavaScript'],
    runtimePlatform: '.NET 10',
    author: { '@type': 'Person', name: site.fullName }
  };
  return page({
    title: `${project.name} | Caso de estudio · ${site.fullName}`,
    description: `${project.summary} Arquitectura, modelo de datos, seguridad y decisiones técnicas.`,
    content,
    currentPath: `projects/${project.slug}/`,
    ogImage: project.cardImage || project.hero.desktop,
    ogImageAlt: `${project.name}: vista del proyecto`,
    type: 'article',
    schema
  });
}
