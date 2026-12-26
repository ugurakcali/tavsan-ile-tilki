if (!Path2D.prototype.roundRect) for (const K of [Path2D, CanvasRenderingContext2D]) K.prototype.roundRect = K.prototype.roundRect || function(x, y, w, h, r) {
  let [a, b, c, d] = Array.isArray(r) ? r.length > 3 ? r : r.length > 1 ? [r[0], r[1], r[0], r[1]] : [r[0], r[0], r[0], r[0]] : [r, r, r, r];
  const m = Math.min(w, h) / 2;
  [a, b, c, d] = [a, b, c, d].map((q) => Math.min(q, m));
  this.moveTo(x + a, y);
  this.arcTo(x + w, y, x + w, y + h, b);
  this.arcTo(x + w, y + h, x, y + h, c);
  this.arcTo(x, y + h, x, y, d);
  this.arcTo(x, y, x + w, y, a);
  this.closePath();
};
window.P = (() => {
  const cache = /* @__PURE__ */ new Map();
  const rng = (seed) => () => {
    seed |= 0;
    seed = seed + 1831565813 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  const lerp = (a, b, k) => a + (b - a) * k;
  const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
  const TAU = Math.PI * 2;
  function layer(ctx, v, id, factor, paint, y0 = 0, y1 = 1e3) {
    const m = 330 * factor + 4, k = v.h / 1e3 * Math.min(v.dpr, 1.6);
    const cw = Math.ceil((v.X + m) * 2 * k), ch = Math.ceil((y1 - y0) * k), key = id + ":" + cw + "x" + ch;
    let c = cache.get(id);
    if (!c || c.key !== key || c.g.isContextLost && c.g.isContextLost()) {
      const el = document.createElement("canvas");
      el.width = cw;
      el.height = ch;
      const g = el.getContext("2d");
      g.scale(k, k);
      g.translate(v.X + m, -y0);
      paint(g, { x0: -v.X - m, x1: v.X + m });
      c = { key, el, g };
      cache.set(id, c);
    }
    ctx.drawImage(c.el, -v.X - m - v.cam * factor, y0, (v.X + m) * 2, y1 - y0);
  }
  const clear = (prefix) => {
    for (const k of [...cache.keys()]) if (!prefix || !k.startsWith(prefix)) {
      const c = cache.get(k);
      c.el.width = c.el.height = 0;
      cache.delete(k);
    }
  };
  const isler = [], tazelenince = (f) => isler.push(f), tazele = () => {
    clear();
    isler.forEach((f) => f());
  };
  const vgrad = (g, y0, y1, stops) => {
    const a = g.createLinearGradient(0, y0, 0, y1);
    stops.forEach(([p, c]) => a.addColorStop(p, c));
    return a;
  };
  function glow(g, x, y, r, color, a = 1) {
    const q = g.createRadialGradient(x, y, 0, x, y, r);
    q.addColorStop(0, `rgba(${color},${a})`);
    q.addColorStop(0.35, `rgba(${color},${a * 0.45})`);
    q.addColorStop(1, `rgba(${color},0)`);
    g.fillStyle = q;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  function hills(g, x0, x1, yf, fill, bottom = 1e3, stepX = 8) {
    g.beginPath();
    g.moveTo(x0, bottom);
    for (let x = x0; x <= x1 + stepX; x += stepX) g.lineTo(x, yf(x));
    g.lineTo(x1 + stepX, bottom);
    g.closePath();
    g.fillStyle = fill;
    g.fill();
  }
  const wave = (seed, amp, len) => {
    const r = rng(seed), a = r() * 9, b = r() * 9, c = r() * 9;
    return (x) => amp * (0.6 * Math.sin(x / len + a) + 0.3 * Math.sin(x / len * 2.3 + b) + 0.15 * Math.sin(x / len * 5.1 + c));
  };
  const circle = (g, x, y, r) => {
    g.beginPath();
    g.arc(x, y, r, 0, TAU);
    g.fill();
  };
  const oval = (g, x, y, rx, ry, rot = 0) => {
    g.beginPath();
    g.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU);
    g.fill();
  };
  const rr = (g, x, y, w, h, r) => {
    g.beginPath();
    g.roundRect(x, y, w, h, r);
    g.fill();
  };
  function heart(g, x, y, s) {
    g.beginPath();
    g.moveTo(x, y + s * 0.9);
    g.bezierCurveTo(x - s * 1.5, y - s * 0.1, x - s * 0.8, y - s * 1.1, x, y - s * 0.35);
    g.bezierCurveTo(x + s * 0.8, y - s * 1.1, x + s * 1.5, y - s * 0.1, x, y + s * 0.9);
    g.fill();
  }
  function cloud(g, x, y, s) {
    g.beginPath();
    for (const [a, b, r] of [[-1.5, 0.12, 0.5], [-0.8, -0.2, 0.75], [0.1, -0.45, 0.95], [0.95, -0.1, 0.7], [1.6, 0.15, 0.45]]) {
      g.moveTo(x + a * s + r * s, y + b * s);
      g.arc(x + a * s, y + b * s, r * s, 0, TAU);
    }
    g.roundRect(x - 1.95 * s, y, 3.95 * s, 0.6 * s, 0.3 * s);
    g.fill();
  }
  return { layer, clear, tazele, tazelenince, rng, lerp, clamp, TAU, vgrad, glow, hills, wave, circle, oval, rr, heart, cloud };
})();
window.WORLDS = [];
