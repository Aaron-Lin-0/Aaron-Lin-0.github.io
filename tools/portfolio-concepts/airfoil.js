// A 2-D potential-flow illustration, independent of the portfolio's simulation results.
// The Joukowski map z + 1/z turns a circle through (1, 0) into a cambered airfoil.
(() => {
  const field = document.querySelector('.field');
  const canvas = document.querySelector('#flow-field');
  const tracers = document.querySelector('#tracers');
  const ink = canvas.getContext('2d');
  const particles = tracers.getContext('2d');
  if (!ink || !particles) return;

  const motion = document.querySelector('#motion');
  const modes = document.querySelectorAll('.modes button');
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const { sin, cos, hypot, log, sqrt, PI, abs, min, max } = Math;
  const alpha = .18, ca = cos(alpha), sa = sin(alpha);
  const cx = -.14, cy = .075, radius = hypot(1 - cx, cy);
  const trailing = Math.atan2(-cy, 1 - cx);
  // Set circulation for a stagnation point at the trailing edge (Kutta condition).
  const circulation = -2 * radius * sin(trailing - alpha);
  let w, h, unit, ox, oy, light;
  let lines = [], mesh = false, visible = false, moving = !preference.matches;
  let frame = 0, previous = 0, clock = 0;
  const mobile = matchMedia('(max-width: 740px)');

  function project(x, y) {
    const u = x * ca - y * sa + cx;
    const v = x * sa + y * ca + cy;
    const inverse = 1 / (u * u + v * v);
    const X = u * (1 + inverse), Y = v * (1 - inverse);
    return [ox + unit * (X * ca + Y * sa), oy - unit * (Y * ca - X * sa)];
  }

  function circle(theta, r = radius) {
    return project(r * cos(theta - alpha), r * sin(theta - alpha));
  }

  // Find points of constant streamfunction on either side of the circle.
  // Sampling by radius handles the steep turns near the leading edge.
  function streamline(psi) {
    const side = Math.sign(psi);
    let lo = radius, hi = radius + abs(psi) + 6;
    for (let i = 0; i < 40; i++) {
      const r = (lo + hi) / 2;
      if (r - radius * radius / r + side * circulation * log(r / radius) < abs(psi)) lo = r;
      else hi = r;
    }
    const points = [];
    const span = sqrt(max(w / unit + 3, 9));
    const count = 165;
    let time = 0;
    for (let j = -count; j <= count; j++) {
      const r = hi + (span * j / count) ** 2;
      const q = (radius / r) ** 2;
      const y = (psi - circulation * log(r / radius)) / (1 - q);
      const x = Math.sign(j) * sqrt(max(0, r * r - y * y));
      const [X, Y] = project(x, y);
      // Velocity magnitude divided by the length scale of the conformal map.
      const u = x * ca - y * sa + cx, v = x * sa + y * ca + cy;
      const speed = hypot((1 - q) * x, (1 + q) * y + circulation) / r
        * (u * u + v * v) / hypot(u * u - v * v - 1, 2 * u * v);
      if (points.length) {
        const last = points[points.length - 1];
        time += hypot(X - last.x, Y - last.y) / (max(.1, speed) * unit);
      }
      points.push({ x: X, y: Y, speed, time });
    }
    return points;
  }

  // Hue represents relative speed. Line placement and trails are illustrative.
  const palette = [
    [0, 58, 46, 160], [.85, 47, 81, 215], [1, 22, 139, 233],
    [1.13, 33, 201, 250], [1.29, 26, 239, 209], [1.46, 208, 242, 132],
    [1.58, 255, 205, 72], [1.76, 255, 106, 40], [2.2, 255, 59, 37]
  ];
  function pigment(speed) {
    let i = 1;
    while (i < palette.length - 1 && speed > palette[i][0]) i++;
    const a = palette[i - 1], b = palette[i];
    const t = min(1, (speed - a[0]) / (b[0] - a[0]));
    const rgb = a.slice(1).map((channel, k) => Math.round((channel + (b[k + 1] - channel) * t) * (light ? .76 : 1)));
    return 'rgb(' + rgb.join(',') + ')';
  }

  function trace(points) {
    const path = new Path2D();
    points.forEach(({x, y}, i) => i ? path.lineTo(x, y) : path.moveTo(x, y));
    return path;
  }

  function drawFlow() {
    const span = h / unit * .75 + 2;
    const step = mobile.matches ? .125 : .091;
    for (const side of [-1, 1]) {
      for (let i = 0; i < span / step; i++) {
        const level = (i + .32) * step;
        const points = streamline(level * side);
        const path = trace(points);
        const grad = ink.createLinearGradient(0, 0, w, 0);
        let previousX = -5;
        for (const p of points) {
          if (p.x >= 0 && p.x <= w && p.x > previousX + 2) {
            grad.addColorStop(p.x / w, pigment(p.speed));
            previousX = p.x;
          }
        }
        ink.strokeStyle = grad;
        ink.lineWidth = mobile.matches ? .76 : 1.05;
        ink.globalAlpha = (.31 + .68 * Math.exp(-level * .96)) * (i % 3 ? .88 : 1);
        ink.stroke(path);
        // Subtle color wash between the closely spaced streamlines.
        ink.lineWidth = unit * step * 1.55;
        ink.globalAlpha *= .16;
        ink.stroke(path);
        const offset = (ox - .08 * w) / unit;
        const first = points.findIndex(p => p.x > -50);
        const last = points.findIndex(p => p.x > w + 50);
        if (first < 1 || last <= first) continue;
        const start = points[first - 1].time;
        const duration = points[last].time - start;
        const seeds = Array.from({ length: mobile.matches ? 3 : 5 }, (_, n) =>
          (offset + 17.9 * abs(sin((i + 11) * (n + 1.73) * side + 23))) % duration);
        lines.push({points, seeds, start, duration, level});
      }
    }
    ink.globalAlpha = 1;
  }

  function drawGrid() {
    const segments = 98;
    let previousRing;
    for (let layer = 0; layer < 49; layer++) {
      const r = radius + .11 * (Math.exp(layer * .105) - 1);
      const ring = Array.from({length: segments + 1}, (_, j) =>
        circle(trailing + 2 * PI * j / segments, r));
      ink.beginPath();
      ring.forEach(([x, y], j) => {
        if (j) ink.lineTo(x, y);
        else ink.moveTo(x, y);
        if (previousRing) {
          ink.lineTo(...previousRing[j]);
          ink.moveTo(x, y);
        }
      });
      ink.strokeStyle = light ? '#1169ab' : '#54caff';
      ink.globalAlpha = .10 + .55 * Math.exp(-layer / 22);
      ink.lineWidth = .85;
      ink.stroke();
      previousRing = ring;
    }
    ink.globalAlpha = 1;
  }

  function drawWing() {
    const outline = new Path2D();
    const slices = 46;
    const rows = 7;
    const sections = [];
    const nose = PI - trailing;
    for (let i = 0; i <= slices; i++) {
      const t = i / slices;
      const upper = circle(nose + (trailing - nose) * t);
      const lower = circle(nose + (trailing + 2 * PI - nose) * t);
      const column = [];
      for (let row = 0; row <= rows; row++) {
        const k = row / rows, edge = row === 0 || row === rows;
        const jitter = edge ? 0 : sin(i * 41 + row * 7.9) * .22 * sin(t * PI);
        column.push([
          upper[0] + k * (lower[0] - upper[0]) + jitter * unit * .11,
          upper[1] + (k + jitter / rows) * (lower[1] - upper[1])
        ]);
      }
      sections.push(column);
    }
    for (let i = 0; i <= 240; i++) outline.lineTo(...circle(trailing + i * PI / 120));
    outline.closePath();
    const shade = ink.createLinearGradient(ox, oy - .43 * unit, ox - .18 * unit, oy + .46 * unit);
    shade.addColorStop(0, '#ffffff');
    shade.addColorStop(.42, '#ccdeed');
    shade.addColorStop(1, '#6887a7');
    ink.fillStyle = mesh ? '#0e2b49' : shade;
    ink.fill(outline);
    ink.save();
    ink.clip(outline);
    ink.lineWidth = mobile.matches ? .4 : .65;
    for (let col = 0; col < slices; col++) {
      for (let j = 0; j < rows; j++) {
        const a = sections[col], b = sections[col + 1];
        const quad = [a[j], b[j], b[j + 1], a[j + 1]];
        if ((col + j) % 2) quad.push(quad.shift());
        for (const corner of [1, 3]) {
          ink.beginPath();
          ink.moveTo(...quad[0]);
          ink.lineTo(...quad[corner]);
          ink.lineTo(...quad[2]);
          ink.closePath();
          ink.fillStyle = 'rgba(255,255,255,' + (.14 * abs(sin(col * 24 + j * 91 + corner))) + ')';
          ink.fill();
          ink.strokeStyle = mesh ? '#65dcff99' : '#3d648035';
          ink.stroke();
        }
      }
    }
    ink.restore();
    ink.lineWidth = 1.2;
    ink.strokeStyle = light ? '#285982' : '#e6faff';
    ink.stroke(outline);
  }

  function paint() {
    if (root.dataset.design !== 'flow' || !field.clientWidth) return;
    w = field.clientWidth;
    h = field.clientHeight;
    light = root.dataset.theme === 'light';
    const dpr = min(2, window.devicePixelRatio || 1);
    for (const ctx of [ink, particles]) {
      ctx.canvas.width = Math.round(w * dpr);
      ctx.canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    unit = min(w * (mobile.matches ? .171 : .135), h * .30);
    ox = w * (mobile.matches ? .51 : .585);
    oy = h * (mobile.matches ? .55 : .51);
    lines = [];
    if (mesh) drawGrid();
    else drawFlow();
    drawWing();
    if (!mesh) drawParticles();
    updateMotion();
  }

  function locate(points, time) {
    let start = 0, end = points.length - 1;
    while (end - start > 1) {
      const mid = (start + end) >> 1;
      if (points[mid].time < time) start = mid;
      else end = mid;
    }
    const a = points[start], b = points[end];
    const s = (time - a.time) / (b.time - a.time || 1);
    return [a.x + s * (b.x - a.x), a.y + s * (b.y - a.y), a.speed];
  }

  function drawParticles() {
    particles.clearRect(0, 0, w, h);
    particles.lineCap = 'round';
    for (const { points, seeds, start, duration, level } of lines) {
      for (let k = 0; k < seeds.length; k++) {
        const t = start + (seeds[k] + clock) % duration;
        const [x, y, speed] = locate(points, t);
        if (x < 0 || x > w + 30 || y < 0 || y > h) continue;
        const length = .038 + .028 * k;
        particles.strokeStyle = k === 0 && !light ? '#c9f9ff' : pigment(speed);
        particles.lineWidth = mobile.matches ? .92 : 1.25;
        let [x1, y1] = locate(points, t - length);
        for (let j = 1; j <= 3; j++) {
          const [x2, y2] = locate(points, t - length * (1 - j / 3));
          particles.globalAlpha = j * (.14 + .185 * Math.exp(-level * .67));
          particles.beginPath();
          particles.moveTo(x1, y1);
          particles.lineTo(x2, y2);
          particles.stroke();
          x1 = x2; y1 = y2;
        }
      }
    }
  }

  function tick(now) {
    if (now - previous >= 32) {
      clock += min(now - previous, 64) * .00083;
      previous = now;
      drawParticles();
    }
    frame = requestAnimationFrame(tick);
  }

  function updateMotion() {
    cancelAnimationFrame(frame);
    const running = moving && !mesh;
    motion.disabled = mesh;
    motion.setAttribute('aria-label', running ? 'Pause streamlines' : 'Play streamlines');
    motion.querySelector('use').setAttribute('href', running ? '#pause' : '#play');
    if (visible && running && !document.hidden && root.dataset.design === 'flow') {
      previous = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }

  modes.forEach(button => button.addEventListener('click', () => {
    mesh = button.id === 'mesh';
    modes.forEach(option => option.setAttribute('aria-pressed', String(option === button)));
    document.querySelector('#legend-text').textContent = mesh ? 'Joukowski airfoil · Grid' : 'Ideal flow · Relative speed';
    document.querySelector('.spectrum').hidden = mesh;
    paint();
  }));
  motion.addEventListener('click', () => { moving = !moving; updateMotion(); });
  preference.addEventListener('change', () => { moving = !preference.matches; updateMotion(); });
  document.addEventListener('visibilitychange', updateMotion);
  window.addEventListener('designchange', () => {
    if (root.dataset.design === 'flow') paint();
    else updateMotion();
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updateMotion();
  }).observe(field);
  new ResizeObserver(paint).observe(field);
  document.querySelector('.instruments').hidden = false;
})();
