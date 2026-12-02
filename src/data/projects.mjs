// Contenido del portfolio. Todo lo que se publica sale de este archivo.
// Regla: solo información verificable. Lo que todavía no existe queda en null o []
// y la sección correspondiente no se muestra hasta completarlo.

export const site = {
  name: 'Baldovino',
  fullName: 'Brian Baldovino',
  role: 'Desarrollador Full Stack .NET',
  description: 'Brian Baldovino, desarrollador Full Stack .NET. Aplicaciones web con C#, ASP.NET Core y SQL Server: e-commerce, paneles de gestión e integraciones de pago.',
  url: null, // En GitHub Pages la URL la define el workflow (SITE_URL).
  links: {
    github: 'https://github.com/baldovinob93',
    linkedin: 'https://www.linkedin.com/in/brian-baldovino-791b993b9',
    email: 'mailto:baldovinob93@gmail.com',
    whatsapp: 'https://wa.me/5491172703555',
    instagram: 'https://www.instagram.com/brian_baldovino/',
    // PENDIENTE: ruta al CV en PDF (por ejemplo '/cv/brian-baldovino-cv.pdf' dentro de public/).
    // Mientras sea null, el botón "Descargar CV" no se muestra.
    cv: null
  }
};

// Presentación personal.
export const about = {
  lead: 'Soy Brian, desarrollador Full Stack especializado en el ecosistema .NET.',
  paragraphs: [
    'Me gusta trabajar el producto completo: modelar los datos en SQL Server, escribir la lógica en C# y cuidar que la interfaz sea simple de usar, tanto en una computadora como en un celular.',
    'En N|B Indumentary resolví de punta a punta una tienda online real: catálogo con variantes, control de stock, cobros con Mercado Pago, emails automáticos y un panel para administrar el negocio. Ese proyecto refleja cómo trabajo: entender la operación, resolver los casos difíciles y dejar código que se pueda mantener.'
  ],
  principles: [
    ['Entender antes de programar', 'Empiezo por el problema y la operación real; recién después elijo la solución técnica.'],
    ['Datos consistentes', 'Restricciones en la base, operaciones atómicas y validaciones en el servidor: la regla de negocio no depende de la interfaz.'],
    ['Seguridad desde el diseño', 'Credenciales fuera del repositorio, contraseñas con hash, protección CSRF y webhooks firmados.']
  ]
};

// Trayectoria. Solo hitos verificables.
// PENDIENTE: completar experiencia laboral y formación académica con datos reales.
// Formato: { period: '2024 — 2025', title: 'Puesto o título', place: 'Empresa o institución', description: '...', type: 'experiencia' | 'formacion' | 'proyecto' }
export const timeline = [
  {
    period: '2026',
    title: 'N|B Indumentary',
    place: 'Proyecto propio · Diseño y desarrollo full stack',
    description: 'E-commerce completo en ASP.NET Core MVC y SQL Server: catálogo con variantes, checkout, Mercado Pago con webhooks firmados, emails transaccionales y panel administrativo.',
    type: 'proyecto'
  },
  {
    period: '2026',
    title: 'Portfolio profesional',
    place: 'Proyecto propio',
    description: 'Sitio estático generado con Node.js, sin dependencias externas, con integración y despliegue continuos mediante GitHub Actions en GitHub Pages.',
    type: 'proyecto'
  }
];

// Stack por categorías. "uso" = lo que aparece en proyectos publicados.
// PENDIENTE: completar "aprendiendo" solo con tecnologías que realmente estés estudiando.
export const stack = [
  {
    id: 'backend', title: 'Backend', icon: 'server',
    summary: 'Lógica de negocio y aplicaciones web del lado del servidor.',
    uso: ['C#', '.NET 10', 'ASP.NET Core MVC', 'Razor', 'LINQ', 'Inyección de dependencias'],
    aprendiendo: []
  },
  {
    id: 'frontend', title: 'Frontend', icon: 'layout',
    summary: 'Interfaces responsive, livianas y accesibles.',
    uso: ['JavaScript', 'HTML5', 'CSS3', 'Bootstrap 5', 'Diseño responsive'],
    aprendiendo: []
  },
  {
    id: 'datos', title: 'Bases de datos', icon: 'database',
    summary: 'Modelado relacional con integridad garantizada por la base.',
    uso: ['SQL Server', 'Entity Framework Core', 'Migraciones', 'Índices únicos', 'Check constraints', 'Transacciones'],
    aprendiendo: []
  },
  {
    id: 'arquitectura', title: 'Arquitectura', icon: 'layers',
    summary: 'Código organizado para crecer sin volverse frágil.',
    uso: ['MVC', 'Capa de servicios', 'Integración de APIs REST', 'Webhooks', 'Idempotencia'],
    aprendiendo: []
  },
  {
    id: 'seguridad', title: 'Seguridad', icon: 'shield',
    summary: 'Buenas prácticas aplicadas en un proyecto que cobra dinero real.',
    uso: ['Autenticación por cookies', 'Hash de contraseñas', 'Rate limiting', 'Protección CSRF', 'Firmas HMAC', 'User Secrets'],
    aprendiendo: []
  },
  {
    id: 'devops', title: 'DevOps', icon: 'cloud',
    summary: 'Versionado, automatización y despliegue.',
    uso: ['Git', 'GitHub', 'GitHub Actions', 'GitHub Pages', 'Docker'],
    aprendiendo: []
  }
  // PENDIENTE: categoría "Testing" cuando haya pruebas automatizadas publicadas en algún proyecto.
];

// Servicios: soluciones concretas, basadas en lo que ya está construido y demostrado.
export const services = [
  {
    title: 'Tiendas online a medida',
    problem: 'Las plataformas genéricas se quedan cortas cuando el negocio tiene variantes, stock por talle y color o reglas propias de venta.',
    solution: 'Un e-commerce propio con catálogo, carrito, checkout y cobros con Mercado Pago, pensado para tu operación.',
    includes: ['Catálogo con variantes', 'Checkout', 'Mercado Pago', 'Seguimiento de pedidos'],
    proof: 'Como en N|B Indumentary'
  },
  {
    title: 'Sistemas de gestión y paneles administrativos',
    problem: 'Planillas y procesos manuales que generan errores de stock y no muestran cómo va el negocio.',
    solution: 'Un panel web para administrar productos, stock, ventas, compras y pedidos, con reportes en un solo lugar.',
    includes: ['Stock por variante', 'Ventas y compras', 'Pedidos', 'Reportes'],
    proof: 'Panel administrativo de N|B'
  },
  {
    title: 'Integraciones de pagos y servicios',
    problem: 'Cobros que no se reflejan en el sistema, pagos duplicados o notificaciones que nadie verifica.',
    solution: 'Integraciones con APIs externas resueltas con idempotencia, webhooks firmados y emails automáticos al cliente.',
    includes: ['Mercado Pago', 'Webhooks seguros', 'Emails transaccionales', 'APIs REST'],
    proof: 'Pagos de N|B'
  },
  {
    title: 'Aplicaciones web con .NET',
    problem: 'Una idea o un proceso interno que necesita convertirse en una aplicación confiable y mantenible.',
    solution: 'Desarrollo con C#, ASP.NET Core y SQL Server, desde el modelo de datos hasta una interfaz responsive.',
    includes: ['ASP.NET Core', 'SQL Server', 'Interfaces responsive', 'Código mantenible'],
    proof: null
  }
];

const nib = '/assets/nib/';

export const projects = [
  {
    slug: 'nib-indumentary',
    name: 'N|B Indumentary',
    category: 'E-Commerce',
    status: 'completo', // 'completo' | 'en-desarrollo'
    year: '2026',
    role: 'Diseño y desarrollo full stack',
    summary: 'E-commerce de indumentaria diseñado y desarrollado como una experiencia completa de compra y gestión.',
    cardSummary: 'Tienda online de indumentaria con una experiencia completa de compra, pagos y administración.',
    heroDescription: 'E-commerce de indumentaria desarrollado con ASP.NET Core MVC, con una experiencia completa de compra y gestión.',
    cardImage: `${nib}nib-showcase.jpg`,
    highlights: ['Checkout con Mercado Pago', 'Seguimiento de pedidos', 'Panel de administración', 'Responsive desktop y mobile'],
    stack: ['ASP.NET Core MVC', 'Razor', 'Entity Framework Core', 'SQL Server', 'JavaScript', 'Bootstrap', 'Mercado Pago', 'Responsive'],
    heroStack: ['.NET 10', 'ASP.NET Core MVC', 'SQL Server', 'Bootstrap 5', 'Mercado Pago', 'EF Core'],
    hero: { desktop: `${nib}home-desktop.webp`, mobile: `${nib}home-mobile.webp` },
    demoUrl: null,
    githubUrl: 'https://github.com/baldovinob93/NB-Indumentary',
    // Datos medidos sobre el repositorio público.
    metrics: [
      ['18', 'entidades en el modelo de datos'],
      ['15', 'migraciones de EF Core'],
      ['17', 'controladores MVC'],
      ['2', 'integraciones: Mercado Pago y SMTP']
    ],
    technical: {
      problem: 'Vender indumentaria online implica mucho más que un catálogo: variantes por talle y color, stock que nunca puede quedar negativo, cobros confiables y una operación diaria que hay que poder administrar.',
      solution: 'N|B integra la tienda pública y el panel administrativo en una sola aplicación ASP.NET Core MVC sobre SQL Server, cobra con Mercado Pago y mantiene informado al cliente con emails transaccionales.',
      architecture: {
        layers: [
          ['Cliente', 'Tienda pública y panel administrativo responsive (Razor, Bootstrap 5, JavaScript).'],
          ['ASP.NET Core MVC', '17 controladores, vistas Razor y servicios registrados con inyección de dependencias.'],
          ['Servicios', 'Pedidos y ventas, pagos, configuración de la tienda, imágenes y emails.'],
          ['Entity Framework Core', 'DbContext con 18 entidades, 15 migraciones y reglas de integridad.'],
          ['SQL Server', 'Persistencia relacional con índices únicos y check constraints.']
        ],
        integrations: [
          ['Mercado Pago', 'Preferencias de pago con claves de idempotencia y webhooks validados con HMAC.'],
          ['SMTP', 'Emails transaccionales que acompañan cada etapa del pedido.']
        ]
      },
      dataModel: [
        ['Catálogo', ['Categoria', 'Producto', 'ProductoVariante', 'ProductoImagen', 'Talle', 'Color']],
        ['Pedidos y pagos', ['Pedido', 'DetallePedido', 'PagoMercadoPago', 'MercadoPagoPreferenciaIntento', 'MetodoPago', 'PedidoNotificacion']],
        ['Operación', ['Venta', 'DetalleVenta', 'Compra', 'DetalleCompra']],
        ['Tienda', ['ConfiguracionTienda', 'TiendaImagen']]
      ],
      constraints: [
        'SKU único por variante',
        'Una sola variante por producto, talle y color',
        'Una sola imagen principal por producto',
        'Precio mayor a cero y stock nunca negativo (check constraints)',
        'Importes con precisión decimal(18, 2)',
        'Claves de idempotencia únicas en pagos e intentos de preferencia'
      ],
      businessLogic: [
        ['Confirmación atómica de pedidos', 'El pedido se "reclama" con una actualización condicional dentro de una transacción, así dos operaciones simultáneas no pueden confirmarlo dos veces.'],
        ['Stock sin carreras', 'El descuento se aplica solo si el stock alcanza, en una única sentencia por variante: pedidos concurrentes nunca dejan stock negativo.'],
        ['Planes de pago congelados', 'Cuotas, recargo porcentual y fijo quedan guardados en el pedido al comprar, aunque después cambie la configuración.'],
        ['Seguimiento sin cuenta', 'Cada pedido tiene un token aleatorio de 32 bytes para consultar su estado sin exponer datos de otros clientes.'],
        ['Tienda configurable', 'Nombre, logos, datos de contacto y apariencia se administran desde el panel (white label).']
      ],
      security: [
        ['Acceso administrativo', 'Autenticación por cookie HttpOnly, Secure y SameSite, con vencimiento de 2 horas y sesión invalidada si cambian las credenciales.'],
        ['Contraseñas', 'Verificadas contra un hash con PasswordHasher de ASP.NET Core; nunca se guardan en texto plano.'],
        ['Fuerza bruta', 'Rate limiting en el login: 5 intentos por minuto.'],
        ['CSRF', 'Formularios protegidos con tokens antiforgery en 14 controladores.'],
        ['Webhooks', 'Firma HMAC-SHA256 de Mercado Pago verificada con comparación de tiempo constante.'],
        ['Secretos', 'Credenciales fuera del repositorio (User Secrets y variables de entorno), HTTPS con HSTS y Data Protection.']
      ],
      decisions: [
        ['Pedidos simultáneos sobre la misma variante', 'Actualizaciones condicionales con ExecuteUpdate dentro de transacciones, en lugar de leer, validar y guardar.'],
        ['Webhooks repetidos o falsificados', 'Validación de firma HMAC, índices únicos e idempotencia: procesar la misma notificación dos veces no duplica pagos.'],
        ['Publicar el código sin exponer datos', 'Snapshot sanitizado del repositorio: sin credenciales, tokens, bases de datos ni configuración de producción.'],
        ['Despliegue reproducible', 'Dockerfile multi-etapa: compila con el SDK de .NET 10 y ejecuta sobre la imagen liviana de ASP.NET.']
      ]
    },
    sections: [
      {
        number: '01', label: 'Portada', title: 'N|B Indumentary',
        description: 'E-commerce de indumentaria diseñado y desarrollado como una experiencia completa de compra y gestión. Una tienda online responsive que integra catálogo, variantes, carrito, checkout, pagos, seguimiento de pedidos y administración desde una misma plataforma.',
        media: [{ src: `${nib}home-desktop.webp`, alt: 'Portada de N|B Indumentary en escritorio, con colección e identidad visual', type: 'desktop' }]
      },
      {
        number: '02', label: 'Responsive', title: 'Diseñado para desktop y mobile',
        description: 'La experiencia se adapta a distintos tamaños de pantalla manteniendo la identidad visual, la navegación y las acciones principales accesibles durante todo el recorrido.',
        media: [
          { src: `${nib}home-desktop.webp`, alt: 'Inicio de la tienda en escritorio', type: 'desktop' },
          { src: `${nib}home-mobile.webp`, alt: 'Inicio de la tienda en móvil', type: 'mobile' }
        ]
      },
      {
        number: '03', label: 'Catálogo', title: 'Explorar antes de comprar',
        description: 'Colecciones, productos destacados y navegación visual ayudan a descubrir el catálogo sin saturar la interfaz. En mobile, la experiencia conserva el foco en el producto y simplifica la navegación.',
        media: [
          { src: `${nib}colecciones-desktop.webp`, alt: 'Colecciones de indumentaria en escritorio', type: 'desktop' },
          { src: `${nib}productos-mobile.webp`, alt: 'Listado de productos en móvil', type: 'mobile' }
        ]
      },
      {
        number: '04', label: 'Producto', title: 'Toda la información, en el momento correcto',
        description: 'Cada producto concentra precio, disponibilidad, variantes y acciones de compra en una interfaz clara, dejando que la fotografía sea la protagonista.',
        media: [{ src: `${nib}producto-desktop.webp`, alt: 'Detalle de un buzo con variantes y acción de compra', type: 'desktop' }]
      },
      {
        number: '05', label: 'Carrito', title: 'Un carrito simple y transparente',
        description: 'El usuario puede revisar productos, cantidades y totales antes de avanzar, con una jerarquía visual que mantiene clara la acción principal sin esconder información importante.',
        media: [{ src: `${nib}carrito-desktop.webp`, alt: 'Carrito con productos, cantidades y resumen de compra', type: 'desktop' }]
      },
      {
        number: '06', label: 'Checkout', title: 'Checkout guiado paso a paso',
        description: 'Los datos de compra se organizan en etapas para reducir fricción y permitir que el cliente revise su información antes de confirmar el pedido.',
        media: [{ src: `${nib}checkout-desktop.webp`, alt: 'Formulario de checkout con datos personales ocultos para esta presentación', type: 'desktop' }]
      },
      {
        number: '07', label: 'Pago', title: 'Pago integrado con Mercado Pago',
        description: 'El flujo continúa hacia Mercado Pago para completar la operación en un entorno familiar para el comprador, manteniendo una transición clara desde la tienda.',
        media: [{ src: `${nib}mercado-pago-desktop.webp`, alt: 'Pantalla de pago de Mercado Pago', type: 'desktop' }]
      },
      {
        number: '08', label: 'Seguimiento', title: 'Seguimiento completo del pedido',
        description: 'Después de comprar, el cliente puede consultar el avance de su pedido desde la recepción hasta la entrega. El estado de pago, preparación y envío se presenta como un recorrido fácil de interpretar tanto en desktop como en mobile.',
        media: [
          { src: `${nib}seguimiento-desktop.webp`, alt: 'Seguimiento de pedido en escritorio', type: 'desktop' },
          { src: `${nib}seguimiento-mobile.webp`, alt: 'Seguimiento de pedido en móvil', type: 'mobile' }
        ]
      },
      {
        number: '09', label: 'Acceso', title: 'Administración independiente',
        description: 'La tienda cuenta con un acceso administrativo separado de la experiencia pública, pensado para centralizar la operación diaria del negocio.',
        media: [{ src: `${nib}admin-login-mobile.webp`, alt: 'Acceso administrativo de N|B en móvil', type: 'mobile' }]
      },
      {
        number: '10', label: 'Panel', title: 'Una tienda que también se puede gestionar',
        description: 'El panel reúne información clave del negocio como productos, variantes, stock y ventas en una vista rápida. La administración también está preparada para pantallas pequeñas, permitiendo consultar el estado general desde mobile.',
        media: [
          { src: `${nib}admin-dashboard-desktop.webp`, alt: 'Panel de administración en escritorio', type: 'desktop' },
          { src: `${nib}admin-dashboard-mobile.webp`, alt: 'Panel de administración en móvil', type: 'mobile' }
        ]
      },
      {
        number: '11', label: 'Cierre', title: 'Más que una interfaz',
        description: 'N|B Indumentary fue desarrollado como un flujo completo: descubrir un producto, comprarlo, pagar, seguir el pedido y administrar la operación desde el mismo sistema.',
        media: []
      }
    ]
  }
];
