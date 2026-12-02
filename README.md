# Portfolio

Hola, soy **Brian Baldovino**, desarrollador Full Stack .NET, enfocado en crear aplicaciones web modernas, funcionales y orientadas a resolver problemas reales.

El sitio presenta proyectos seleccionados, experiencia técnica y casos de estudio con foco tanto en desarrollo como en experiencia de usuario.

![Vista del portfolio](docs/portfolio-preview.webp)

## Portfolio online

**Ver portfolio:**
https://baldovinob93.github.io/Baldovino-Portfolio/

## Proyecto destacado

### N|B Indumentary

E-commerce de indumentaria desarrollado como una experiencia completa de compra y gestión.

Incluye:

* catálogo y variantes de productos
* carrito y checkout
* integración con Mercado Pago
* seguimiento de pedidos
* administración de productos, stock y ventas
* experiencia responsive para desktop y mobile

El portfolio incluye un case study completo del proyecto, desde la experiencia de compra hasta la administración.

## Tecnologías

* HTML
* CSS
* JavaScript
* Node.js
* GitHub Actions
* GitHub Pages

### Proyecto N|B

* ASP.NET Core MVC
* Razor
* Entity Framework Core
* SQL Server
* Bootstrap
* JavaScript
* Mercado Pago

## Desarrollo local

Requiere **Node.js 20 o superior**.

```bash
node scripts/dev.mjs
```

Abrir:

```text
http://127.0.0.1:4173/
```

Para generar y verificar el build:

```bash
node scripts/build.mjs
node scripts/check.mjs
```

## Estructura principal

```text
src/data/projects.mjs   Todo el contenido: datos personales, servicios, stack, trayectoria y proyectos
src/templates/          Generadores de HTML (core, layout, home, case-study, not-found)
src/styles/             CSS separado por tema; el build lo une en orden (prefijo numérico)
src/main.js             Interacciones (menú, navegación, pestañas, visor de imágenes, video)
src/tunnel.js           Marca de agua animada del fondo (canvas)
public/                 Imágenes, video y favicon
scripts/                Build, servidor de desarrollo y validaciones
.github/                Workflow de GitHub Pages
```

## Agregar contenido

Todo se edita en `src/data/projects.mjs`. Las secciones sin datos no se publican:

* **CV:** copiá el PDF a `public/cv/` y completá `site.links.cv` (por ejemplo `'/cv/brian-baldovino-cv.pdf'`). Aparece el botón "Descargar CV".
* **Experiencia y formación:** sumá entradas a `timeline` con `type: 'experiencia'` o `'formacion'`.
* **Tecnologías que estás aprendiendo:** completá `aprendiendo` en cada categoría de `stack`.
* **Nuevo proyecto:** agregá un objeto a `projects` (el primero se muestra como destacado; `status` puede ser `'completo'` o `'en-desarrollo'`).

## Contacto

**GitHub**
https://github.com/baldovinob93

**LinkedIn**
https://www.linkedin.com/in/brian-baldovino-791b993b9

**Email**
[baldovinob93@gmail.com](mailto:baldovinob93@gmail.com)

---

Diseñado y desarrollado por **Brian Baldovino**.
