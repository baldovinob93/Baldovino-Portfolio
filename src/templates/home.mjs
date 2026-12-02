// Página de inicio.
import { about, projects, services, site, stack, timeline } from '../data/projects.mjs';
import { button, buttonRow, esc, gmailIcon, heroMedia, icon, image, mailto, projectUrl, safeUrl, sectionHead, splitWords, tags } from './core.mjs';
import { page } from './layout.mjs';

const statusLabel = { completo: 'Proyecto completo', 'en-desarrollo': 'En desarrollo' };
const cvButton = (kind = 'ghost') => (site.links.cv ? button('Descargar CV', site.links.cv, kind, 'download', ' download') : '');

function hero() {
  const stackLine = ['C#', 'ASP.NET Core', 'Entity Framework Core', 'SQL Server', 'JavaScript'];
  return `<section class="hero" id="inicio" aria-labelledby="hero-title">
      ${heroMedia()}
      <div class="shell hero__inner">
        <div class="hero__copy">
          <p class="eyebrow hero__eyebrow">Desarrollador Full Stack</p>
          <h1 class="hero__title" id="hero-title">${splitWords('Construyendo soluciones web')} <em>${splitWords('reales.', 3)}</em></h1>
          <p class="lead hero__lead">Desarrollo aplicaciones web completas con C#, ASP.NET Core y SQL Server: tiendas online, paneles de gestión e integraciones de pago, desde la base de datos hasta la interfaz.</p>
          ${buttonRow(button('Ver proyectos', '#proyectos'), button('Contactame', '#contacto', 'outline'), cvButton())}
          <ul class="hero__stack" aria-label="Tecnologías principales">${stackLine.map(item => `<li>${esc(item)}</li>`).join('')}</ul>
        </div>
      </div>
      <a class="hero__scroll" href="#proyectos" aria-label="Bajar a proyectos"><span aria-hidden="true"></span></a>
    </section>`;
}

// Proyecto principal: composición grande con métricas reales.
function featureProject(project) {
  const metrics = (project.metrics || []).map(([value, label]) => `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join('');
  const highlights = (project.highlights || []).map(item => `<li>${icon('check', 16)}${esc(item)}</li>`).join('');
  return `<article class="feature reveal" data-status="${project.status}">
        <a class="feature__stage tilt" href="${projectUrl(project)}" tabindex="-1" aria-hidden="true">
          <span class="feature__frame">${image(project.cardImage || project.hero.desktop, '')}<span class="tilt__shine"></span></span>
        </a>
        <div class="feature__body">
          <div class="feature__intro">
            <p class="feature__meta"><span class="status status--${project.status}">${statusLabel[project.status] || 'Proyecto'}</span><span>${esc(project.category)} · ${esc(project.year)}</span></p>
            <h3><a href="${projectUrl(project)}">${esc(project.name)}</a></h3>
            <p>${esc(project.cardSummary || project.summary)}</p>
            ${buttonRow(button('Ver caso de estudio', projectUrl(project)), button('Código fuente', safeUrl(project.githubUrl), 'outline', 'github'), button('Demo en vivo', safeUrl(project.demoUrl), 'outline', 'external'))}
          </div>
          <div class="feature__facts">
            ${metrics ? `<dl class="metrics">${metrics}</dl>` : ''}
            ${highlights ? `<ul class="checklist">${highlights}</ul>` : ''}
            ${tags(project.heroStack || project.stack)}
          </div>
        </div>
      </article>`;
}

// Proyectos secundarios: tarjeta compacta (estructura lista para sumar nuevos).
function compactProject(project) {
  return `<article class="project-card reveal" data-status="${project.status}">
        <a class="project-card__media" href="${projectUrl(project)}" tabindex="-1" aria-hidden="true">${image(project.cardImage || project.hero.desktop, '')}</a>
        <p class="feature__meta"><span class="status status--${project.status}">${statusLabel[project.status] || 'Proyecto'}</span><span>${esc(project.category)} · ${esc(project.year)}</span></p>
        <h3><a href="${projectUrl(project)}">${esc(project.name)}</a></h3>
        <p>${esc(project.cardSummary || project.summary)}</p>
        ${tags((project.heroStack || project.stack).slice(0, 4))}
      </article>`;
}

function projectsSection() {
  const [featured, ...rest] = projects;
  return `<section class="section" id="proyectos" aria-labelledby="proyectos-title"><div class="shell">
      ${sectionHead({ num: '01', label: 'Proyectos', id: 'proyectos-title', title: 'Aplicaciones reales,<br>con impacto <em>real.</em>', lead: 'Casos documentados de punta a punta: el producto, el código y las decisiones técnicas detrás.' })}
      ${featured ? featureProject(featured) : ''}
      ${rest.length ? `<div class="project-grid">${rest.map(compactProject).join('')}</div>` : ''}
    </div></section>`;
}

function servicesSection() {
  const rows = services.map((service, i) => `<li class="service reveal" style="--d:${i * 70}ms">
          <span class="service__num">0${i + 1}</span>
          <h3 class="service__title">${esc(service.title)}</h3>
          <div class="service__body">
            <p><span class="service__label">El problema</span>${esc(service.problem)}</p>
            <p><span class="service__label">La solución</span>${esc(service.solution)}</p>
          </div>
          <div class="service__aside">
            ${tags(service.includes, 'Incluye')}
            ${service.proof ? `<p class="service__proof">${icon('check', 15)}${esc(service.proof)}</p>` : ''}
          </div>
        </li>`).join('');
  return `<section class="section" id="servicios" aria-labelledby="servicios-title"><div class="shell">
      ${sectionHead({ num: '02', label: 'Servicios', id: 'servicios-title', title: 'Soluciones concretas<br>para tu <em>negocio.</em>', lead: 'Lo que puedo construir para vos, basado en proyectos que ya desarrollé y están documentados.' })}
      <ol class="services">${rows}</ol>
      <div class="services__cta reveal">
        <p>¿Tenés un proyecto o un proceso para mejorar?</p>
        ${buttonRow(button('Contame tu idea', '#contacto'))}
      </div>
    </div></section>`;
}

function stackSection() {
  const tabs = stack.map((group, i) => `<button class="stack__tab" type="button" role="tab" id="tab-${group.id}" aria-controls="panel-${group.id}" aria-selected="${i === 0}"${i === 0 ? '' : ' tabindex="-1"'}>${icon(group.icon, 20)}<span>${esc(group.title)}</span></button>`).join('');
  const panels = stack.map((group, i) => `<div class="stack__panel" role="tabpanel" id="panel-${group.id}" aria-labelledby="tab-${group.id}"${i === 0 ? '' : ' data-inactive'}>
          <div class="stack__panel-head"><span class="stack__icon" aria-hidden="true">${icon(group.icon, 26)}</span><div><h3>${esc(group.title)}</h3><p>${esc(group.summary)}</p></div></div>
          <p class="stack__label"><span class="dot dot--use"></span>En uso en proyectos publicados</p>
          <ul class="stack__list">${group.uso.map(item => `<li>${esc(item)}</li>`).join('')}</ul>
          ${group.aprendiendo.length ? `<p class="stack__label"><span class="dot dot--learn"></span>Aprendiendo</p><ul class="stack__list stack__list--learn">${group.aprendiendo.map(item => `<li>${esc(item)}</li>`).join('')}</ul>` : ''}
        </div>`).join('');
  return `<section class="section" id="stack" aria-labelledby="stack-title"><div class="shell">
      ${sectionHead({ num: '03', label: 'Stack', id: 'stack-title', title: 'Las herramientas<br>con las que <em>construyo.</em>', lead: 'Organizadas por área. Todas están aplicadas en proyectos publicados, sin porcentajes inventados.' })}
      <div class="stack reveal">
        <div class="stack__tabs" role="tablist" aria-label="Áreas del stack">${tabs}</div>
        <div class="stack__panels">${panels}</div>
      </div>
    </div></section>`;
}

function aboutSection() {
  const principles = about.principles.map(([title, text], i) => `<li><span>0${i + 1}</span><div><strong>${esc(title)}</strong><p>${esc(text)}</p></div></li>`).join('');
  const typeLabel = { experiencia: 'Experiencia', formacion: 'Formación', proyecto: 'Proyecto' };
  const items = timeline.map((entry, i) => `<li class="timeline__item reveal" style="--d:${i * 90}ms">
          <span class="timeline__dot" aria-hidden="true"></span>
          <p class="timeline__meta"><span class="timeline__type">${typeLabel[entry.type] || ''}</span><time>${esc(entry.period)}</time></p>
          <h3>${esc(entry.title)}</h3>
          <p class="timeline__place">${esc(entry.place)}</p>
          <p>${esc(entry.description)}</p>
        </li>`).join('');
  const initials = site.fullName.split(' ').map(part => part[0]).join('');
  return `<section class="section" id="sobre-mi" aria-labelledby="sobre-mi-title"><div class="shell">
      <div class="about">
        <div class="about__copy reveal">
          <p class="eyebrow"><span class="eyebrow__num">04</span>Sobre mí</p>
          <h2 id="sobre-mi-title">Desarrollo soluciones que generan <em>valor.</em></h2>
          <p class="about__lead">${esc(about.lead)}</p>
          ${about.paragraphs.map(text => `<p>${esc(text)}</p>`).join('')}
          ${buttonRow(button('LinkedIn', safeUrl(site.links.linkedin), 'outline', 'linkedin'), button('GitHub', safeUrl(site.links.github), 'outline', 'github'), cvButton('outline'))}
        </div>
        <aside class="profile-card reveal" style="--d:120ms" aria-label="Cómo trabajo">
          <div class="profile-card__head"><span class="avatar" aria-hidden="true">${esc(initials)}</span><div><strong>${esc(site.fullName)}</strong><small>${esc(site.role)}</small></div><span class="profile-card__status"><span class="status-dot"></span>Disponible</span></div>
          <p class="profile-card__label">Cómo trabajo</p>
          <ol class="steps">${principles}</ol>
        </aside>
      </div>
      ${items ? `<div class="journey">
        <h3 class="journey__title reveal">Trayectoria</h3>
        <ol class="timeline">${items}</ol>
      </div>` : ''}
    </div></section>`;
}

function contactSection() {
  const email = mailto(site.links.email);
  const address = email ? email.replace(/^mailto:/i, '') : '';
  // Gmail: en computadora abre la ventana de redactar con el destinatario cargado;
  // en celulares main.js lo cambia por mailto: para abrir la app de correo.
  const gmailCompose = email ? `https://mail.google.com/mail/?${new URLSearchParams({ view: 'cm', fs: '1', to: address, su: 'Contacto desde tu portfolio' })}` : null;
  const links = [
    ['Gmail', 'Escribime un correo', gmailCompose, 'gmail'],
    ['WhatsApp', 'Hablemos directo', safeUrl(site.links.whatsapp), 'whatsapp'],
    ['LinkedIn', 'Perfil profesional', safeUrl(site.links.linkedin), 'linkedin'],
    ['GitHub', 'Código y proyectos', safeUrl(site.links.github), 'github'],
    ['Instagram', 'Seguime', safeUrl(site.links.instagram), 'instagram']
  ].filter(([, , href]) => href).map(([title, description, href, glyph]) =>
    `<a class="contact-link contact-link--${glyph}" href="${esc(href)}" target="_blank" rel="noopener noreferrer"${glyph === 'gmail' ? ` data-mailto="${esc(email)}"` : ''} aria-label="${title}: ${esc(description)} (abre en otra pestaña)"><span class="contact-link__icon" aria-hidden="true">${glyph === 'gmail' ? gmailIcon : icon(glyph, 20)}</span><span class="contact-link__label"><strong>${esc(title)}</strong><small>${esc(description)}</small></span>${icon('arrow', 16)}</a>`
  ).join('');
  return `<section class="contact" id="contacto" aria-labelledby="contacto-title"><div class="contact__bg" aria-hidden="true"></div><div class="shell contact__inner reveal">
      <p class="eyebrow"><span class="eyebrow__num">05</span>Contacto</p>
      <h2 class="contact__title" id="contacto-title">Hablemos.</h2>
      <p class="contact__lead">¿Tenés una idea, un proyecto o una oportunidad laboral? Elegí el canal que te quede más cómodo.</p>
      <div class="contact__links">${links}</div>
    </div></section>`;
}

export function home() {
  const content = [hero(), projectsSection(), servicesSection(), stackSection(), aboutSection(), contactSection()].join('\n');
  return page({ title: `${site.fullName} | Desarrollador Full Stack .NET`, description: site.description, content, onHome: true });
}
