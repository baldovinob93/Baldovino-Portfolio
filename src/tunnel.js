// Marca de agua animada: túnel de neón (recreación vectorial de la imagen de
// referencia, nítida en cualquier pantalla). Va fija detrás de todo el contenido:
// las secciones con video la tapan y en el resto se revela al hacer scroll.
(() => {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  canvas.className = 'tunnel-bg';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.prepend(canvas);

  // Geometría del túnel: anillos cuadrados a distintas profundidades.
  const RINGS = 24;
  const NEAR = 0.34;
  const SPACING = 0.44;
  const RANGE = RINGS * SPACING;
  const COLS = 7; // paneles por pared
  const WALLS = 4;

  const newPattern = () => Array.from({ length: WALLS }, () => Array.from({ length: COLS }, () => ({
    shade: Math.random(),
    lit: Math.random() < 0.14,
    notch: Math.random() < 0.35 ? 0.25 + Math.random() * 0.6 : 0
  })));
  const rings = Array.from({ length: RINGS }, (_, i) => ({ base: i * SPACING, z: 0, pattern: newPattern() }));

  let width = 0;
  let height = 0;
  // Al ser una marca de agua tenue, se dibuja a media resolución: casi no se
  // nota la diferencia y el costo por cuadro baja a una cuarta parte.
  const resize = () => {
    const dpr = 0.5;
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener('resize', resize);

  // Paralaje suave con el mouse: el punto de fuga se desplaza un poco.
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  window.addEventListener('pointermove', event => {
    pointer.tx = (event.clientX / width - 0.5) * -0.08;
    pointer.ty = (event.clientY / height - 0.5) * -0.08;
  }, { passive: true });

  // Revelado: 0 mientras se ve el video del encabezado, 1 cuando ya se bajó.
  const hero = document.querySelector('.hero');
  let reveal = 0;
  const updateReveal = () => {
    const start = hero ? hero.offsetHeight * 0.45 : 0;
    const span = window.innerHeight * 0.9;
    reveal = Math.min(1, Math.max(0, (window.scrollY - start) / span));
    canvas.style.setProperty('--reveal', reveal.toFixed(3));
  };
  updateReveal();
  window.addEventListener('scroll', updateReveal, { passive: true });

  // Tonos de los paneles: cuatro azules oscuros y uno "encendido" (r, g, b, alfa).
  const PANEL_TONES = [
    [4, 12, 40, 0.95],
    [6, 18, 62, 0.95],
    [9, 26, 88, 0.95],
    [12, 34, 112, 0.95],
    [22, 88, 230, 0.8]
  ];

  // Paredes: cada una se describe por (u, profundidad) con u de -1 a 1.
  const wallPoint = [
    u => [u, -1], // arriba
    u => [1, u], // derecha
    u => [u, 1], // abajo
    u => [-1, u] // izquierda
  ];

  function draw(travel) {
    const cx = width / 2 + pointer.x * width;
    const cy = height / 2 + pointer.y * height;
    const scale = Math.max(width, height) * 0.62;
    const project = (x, y, z) => [cx + (x * scale) / z, cy + (y * scale) / z];

    ctx.clearRect(0, 0, width, height);

    // Profundidad de cada anillo; al pasar por delante vuelve al fondo con un patrón nuevo.
    rings.forEach(ring => {
      const z = NEAR + ((((ring.base - travel) % RANGE) + RANGE) % RANGE);
      if (ring.z && z > ring.z + RANGE / 2) ring.pattern = newPattern();
      ring.z = z;
    });
    const ordered = [...rings].sort((a, b) => b.z - a.z);

    ctx.globalCompositeOperation = 'source-over';
    for (const ring of ordered) {
      const z1 = ring.z;
      const z2 = z1 + SPACING;
      const depth = 1 - (z1 - NEAR) / RANGE; // 1 cerca, 0 lejos
      const fadeIn = Math.min(1, (z1 - NEAR) / (SPACING * 0.6)); // evita que aparezca de golpe
      const light = depth * depth * fadeIn;
      if (light < 0.01) continue;

      // Los paneles se agrupan por tono (4 oscuros + 1 encendido) para pintar
      // cada grupo de una sola vez.
      const groups = PANEL_TONES.map(() => new Path2D());
      for (let w = 0; w < WALLS; w++) {
        for (let c = 0; c < COLS; c++) {
          const cell = ring.pattern[w][c];
          const u0 = -1 + (2 * c) / COLS;
          const u1 = u0 + 2 / COLS;
          const [ax, ay] = wallPoint[w](u0);
          const [bx, by] = wallPoint[w](u1);
          const p1 = project(ax, ay, z1);
          const p2 = project(bx, by, z1);
          const p3 = project(bx, by, z2);
          const p4 = project(ax, ay, z2);
          const path = groups[cell.lit ? 4 : Math.min(3, Math.floor(cell.shade * 4))];
          path.moveTo(p1[0], p1[1]);
          path.lineTo(p2[0], p2[1]);
          path.lineTo(p3[0], p3[1]);
          path.lineTo(p4[0], p4[1]);
          path.closePath();
        }
      }
      groups.forEach((path, i) => {
        const [r, g, b, a] = PANEL_TONES[i];
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${a * light})`;
        ctx.fill(path);
      });
    }

    // Líneas de neón: primero un trazo ancho y tenue (brillo), después el fino.
    ctx.globalCompositeOperation = 'lighter';
    for (const pass of [{ width: 5, alpha: 0.12 }, { width: 1.2, alpha: 0.85 }]) {
      for (const ring of ordered) {
        const z1 = ring.z;
        const z2 = z1 + SPACING;
        const depth = 1 - (z1 - NEAR) / RANGE;
        const fadeIn = Math.min(1, (z1 - NEAR) / (SPACING * 0.6));
        const light = depth * fadeIn;
        if (light < 0.02) continue;
        ctx.lineWidth = pass.width * Math.max(0.5, depth * 1.6);
        // Dos trazados por anillo: líneas principales (brillantes) y secundarias (tenues).
        const strong = new Path2D();
        const weak = new Path2D();
        for (let w = 0; w < WALLS; w++) {
          // Borde del anillo (cuadrado) en esta pared.
          const [sx, sy] = wallPoint[w](-1);
          const [ex, ey] = wallPoint[w](1);
          const s = project(sx, sy, z1);
          const e = project(ex, ey, z1);
          strong.moveTo(s[0], s[1]);
          strong.lineTo(e[0], e[1]);
          for (let c = 0; c <= COLS; c++) {
            const u = -1 + (2 * c) / COLS;
            const [x, y] = wallPoint[w](u);
            const near = project(x, y, z1);
            const far = project(x, y, z2);
            // Todas las juntas del panel; algunas más brillantes para el aspecto "pixelado".
            const cell = ring.pattern[w][Math.min(c, COLS - 1)];
            const target = c === 0 || c === COLS || cell.lit || cell.shade > 0.6 ? strong : weak;
            target.moveTo(near[0], near[1]);
            target.lineTo(far[0], far[1]);
            // Muescas cortas que cruzan el panel.
            if (c < COLS && cell.notch) {
              const zm = z1 + SPACING * cell.notch;
              const [nx, ny] = wallPoint[w](u + (2 / COLS) * 0.7);
              const m1 = project(x, y, zm);
              const m2 = project(nx, ny, zm);
              strong.moveTo(m1[0], m1[1]);
              strong.lineTo(m2[0], m2[1]);
            }
          }
        }
        ctx.strokeStyle = `rgba(90, 225, 255, ${pass.alpha * light})`;
        ctx.stroke(strong);
        ctx.strokeStyle = `rgba(70, 170, 255, ${pass.alpha * light * 0.4})`;
        ctx.stroke(weak);
      }
    }

    // Fondo del túnel: un cuadrado negro que se funde hacia los lados.
    ctx.globalCompositeOperation = 'source-over';
    const core = scale / (NEAR + RANGE * 0.55);
    const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, core * 2.2);
    glow.addColorStop(0, 'rgba(0, 0, 0, 1)');
    glow.addColorStop(0.55, 'rgba(0, 0, 0, .85)');
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(cx - core * 2.2, cy - core * 2.2, core * 4.4, core * 4.4);
  }

  // Animación a ~30 fps; el scroll también hace avanzar por el túnel.
  let last = 0;
  let drift = 0;
  let lastTime = 0;
  const frame = time => {
    requestAnimationFrame(frame);
    if (document.hidden || time - last < 33) return;
    const delta = lastTime ? Math.min(time - lastTime, 100) : 0;
    lastTime = time;
    last = time;
    if (reveal <= 0.001) return; // tapado por el video: no hace falta dibujar
    drift += delta * 0.00022;
    pointer.x += (pointer.tx - pointer.x) * 0.06;
    pointer.y += (pointer.ty - pointer.y) * 0.06;
    draw(drift + window.scrollY * 0.0012);
  };
  requestAnimationFrame(frame);
})();
