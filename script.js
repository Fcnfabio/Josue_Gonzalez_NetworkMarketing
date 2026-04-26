/* =====================================================
   JOSUÉ GONZALEZ · script.js
   Fondo: flujo dorado suave, sin sobrecarga
   ===================================================== */

'use strict';

// ─── CANVAS: Partículas y líneas en tonos dorados ────
(function initCanvas() {
  const canvas = document.getElementById('bg');
  const ctx    = canvas.getContext('2d');
  let W, H, raf;

  // Líneas suaves en tonos ámbar/dorado
  const lines = [
    { amp: 0.10, freq: 0.0015, speed: 0.0006, phase: 0,    alpha: 0.14, hue: 38 },
    { amp: 0.07, freq: 0.0022, speed: 0.0005, phase: 2.4,  alpha: 0.08, hue: 28 },
    { amp: 0.05, freq: 0.0010, speed: 0.0003, phase: 4.8,  alpha: 0.05, hue: 48 },
  ];

  // Nodos de red (network) flotantes
  const nodes = [
    { txt:'★', rx:0.14, ry:0.35, dy:0, spd:0.0006, color:'#d4a843' },
    { txt:'✦', rx:0.52, ry:0.60, dy:0, spd:0.0004, color:'#f0c96a' },
    { txt:'◆', rx:0.76, ry:0.25, dy:0, spd:0.0008, color:'#c47d2e' },
    { txt:'★', rx:0.30, ry:0.75, dy:0, spd:0.0005, color:'#d4a843' },
    { txt:'✦', rx:0.86, ry:0.50, dy:0, spd:0.0007, color:'#f0c96a' },
  ];

  let t = 0;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function getY(line, x) {
    return H * 0.5
      + Math.sin(x * line.freq + line.phase + t * line.speed * 1000) * H * line.amp
      + Math.sin(x * line.freq * 2.1 + line.phase) * H * line.amp * 0.3;
  }

  function drawLine(l) {
    ctx.beginPath();
    for (let x = 0; x <= W; x += 8) {
      const y = getY(l, x);
      x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    const g = ctx.createLinearGradient(0, 0, W, 0);
    const c = `hsla(${l.hue},70%,52%,`;
    g.addColorStop(0,    c+'0)');
    g.addColorStop(0.15, c+l.alpha+')');
    g.addColorStop(0.85, c+l.alpha+')');
    g.addColorStop(1,    c+'0)');
    ctx.strokeStyle = g;
    ctx.lineWidth   = 1.1;
    ctx.shadowColor = `hsl(${l.hue},70%,50%)`;
    ctx.shadowBlur  = 5;
    ctx.stroke();
    ctx.shadowBlur  = 0;

    ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
    const fg = ctx.createLinearGradient(0, H * 0.3, 0, H);
    fg.addColorStop(0, `hsla(${l.hue},70%,50%,0.025)`);
    fg.addColorStop(1, 'transparent');
    ctx.fillStyle = fg; ctx.fill();
  }

  function drawNodes() {
    ctx.font = '500 10px "Space Mono", monospace';
    nodes.forEach((n, i) => {
      n.dy = Math.sin(t * n.spd * 1000 + i) * 12;
      const x = n.rx * W;
      const y = n.ry * H + n.dy;
      const a = 0.07 + 0.04 * Math.sin(t * 0.0007 * 1000 + i);
      ctx.fillStyle = n.color + Math.floor(a * 255).toString(16).padStart(2,'0');
      ctx.fillText(n.txt, x, y);
    });
  }

  let lastFrame = 0;
  const TARGET_FPS = window.innerWidth < 600 ? 28 : 45;
  const FRAME_MS   = 1000 / TARGET_FPS;

  function throttledFrame(ts) {
    raf = requestAnimationFrame(throttledFrame);
    if (ts - lastFrame < FRAME_MS) return;
    lastFrame = ts;
    t = ts;
    ctx.clearRect(0, 0, W, H);

    // Grid muy sutil en dorado
    if (Math.floor(ts / 16) % 4 === 0) {
      ctx.strokeStyle = 'rgba(212,168,67,.018)';
      ctx.lineWidth   = 1;
      for (let x = 0; x < W; x += 80) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
      }
      for (let y = 0; y < H; y += 80) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }
    }

    lines.forEach(drawLine);
    drawNodes();
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(raf);
    else raf = requestAnimationFrame(throttledFrame);
  });

  window.addEventListener('resize', resize, { passive: true });
  resize();
  raf = requestAnimationFrame(throttledFrame);
})();


// ─── TYPING ──────────────────────────────────────────────────
(function initTyping() {
  const el = document.getElementById('typed');
  if (!el) return;

  const roles = [
    'Emprendedor Digital',
    'Network Marketing',
    'Libertad Financiera',
    'Mentoría & Crecimiento',
    'Trader & Mentor',
  ];

  let ri = 0, ci = 0, del = false;

  function type() {
    const w = roles[ri];
    del ? ci-- : ci++;
    el.textContent = w.slice(0, ci);

    if (!del && ci === w.length) { del = true; setTimeout(type, 2200); return; }
    if (del && ci === 0)         { del = false; ri = (ri + 1) % roles.length; }

    setTimeout(type, del ? 32 : 72);
  }
  setTimeout(type, 800);
})();


// ─── RIPPLE EN CLICK ─────────────────────────────────────────
(function initRipple() {
  const style = document.createElement('style');
  style.textContent = `@keyframes ripple{to{transform:scale(2.5);opacity:0}}`;
  document.head.appendChild(style);

  document.querySelectorAll('.lk').forEach(lk => {
    lk.addEventListener('click', e => {
      const r    = document.createElement('span');
      const rect = lk.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      Object.assign(r.style, {
        position: 'absolute',
        width: size + 'px', height: size + 'px',
        left: (e.clientX - rect.left - size / 2) + 'px',
        top:  (e.clientY - rect.top  - size / 2) + 'px',
        background: 'rgba(212,168,67,.08)',
        borderRadius: '50%',
        transform: 'scale(0)',
        animation: 'ripple .5s ease-out forwards',
        pointerEvents: 'none',
      });
      lk.appendChild(r);
      r.addEventListener('animationend', () => r.remove());
    });
  });
})();


// ─── FADE IN PÁGINA ──────────────────────────────────────────
(function () {
  document.body.style.cssText += 'opacity:0;transition:opacity .45s ease';
  const show = () => requestAnimationFrame(() => document.body.style.opacity = '1');
  if (document.readyState === 'complete') show();
  else window.addEventListener('load', show);
})();
