(() => {
  const { layer, rng, lerp, TAU, vgrad, glow, hills, wave, circle, oval, rr } = P;
  const MX = 0, MY = 262, MR = 116, OR = 140;
  const spr = {};
  P.tazelenince(() => {
    for (const k in spr) delete spr[k];
  });
  function S(id, w, h, draw, k = 1.8) {
    if (spr[id]) return spr[id];
    const el = document.createElement("canvas");
    el.width = w * k;
    el.height = h * k;
    const g = el.getContext("2d");
    g.scale(k, k);
    g.translate(w / 2, h / 2);
    draw(g);
    return spr[id] = { el, w, h };
  }
  const put = (c, s, x, y, k = 1) => c.drawImage(s.el, x - s.w * k / 2, y - s.h * k / 2, s.w * k, s.h * k);
  function blossom(g, x, y, w, h, seed, pal, n = 26) {
    const r = rng(seed), b = [];
    for (let i = 0; i < n; i++) {
      const a = r() * TAU, q = Math.sqrt(r());
      b.push([x + Math.cos(a) * q * w * 0.8, y + Math.sin(a) * q * h * 0.72, (0.24 + r() * 0.2) * Math.min(w, h * 1.5)]);
    }
    b.sort((p, q) => p[1] - q[1]);
    g.fillStyle = pal[0];
    for (const [a, c, s] of b) circle(g, a, c + s * 0.22, s);
    for (const [a, c, s] of b) {
      const q = g.createRadialGradient(a - s * 0.3, c - s * 0.45, s * 0.05, a, c, s);
      q.addColorStop(0, pal[2]);
      q.addColorStop(0.45, pal[1]);
      q.addColorStop(1, pal[1] + "00");
      g.fillStyle = q;
      circle(g, a, c, s * 1.12);
    }
    const u = Math.sqrt(w * h) / 60;
    for (let i = 0; i < n * 26; i++) {
      const [a, c, s] = b[r() * n | 0], an = r() * TAU, q = (0.55 + r() * 0.52) * s, k = -Math.sin(an) * 0.6 - (c - y) / h * 0.5 + r() * 0.5 - 0.1;
      g.globalAlpha = 0.55;
      g.fillStyle = k > 0.5 ? pal[2] : k > 0.02 ? pal[1] : pal[0];
      const X = a + Math.cos(an) * q, Y = c + Math.sin(an) * q, z = (2.2 + r() * 3.4) * Math.min(1.2, 0.45 + u * 0.6);
      circle(g, X, Y, z);
      circle(g, X + z, Y + z * 0.5, z * 0.8);
      circle(g, X - z * 0.7, Y + z * 0.8, z * 0.7);
    }
    for (let i = 0; i < n * 13; i++) {
      const [a, c, s] = b[r() * n | 0], an = r() * TAU, q = Math.sqrt(r()) * s, up = Math.sin(an) < 0.1;
      g.globalAlpha = 0.35 + r() * 0.5;
      g.fillStyle = up ? pal[3] : pal[0];
      circle(g, a + Math.cos(an) * q, c + Math.sin(an) * q, 1 + r() * 2.1);
    }
    g.globalAlpha = 1;
  }
  const PK = ["#c95f9c", "#f290bd", "#ffc9de", "#fff0f4"], PKfar = ["#cf82b4", "#eba3cb", "#fcc8de", "#ffe6ee"];
  function tree(g, x, y, s, seed, pal = PK, lean = 1) {
    g.save();
    g.translate(x, y);
    g.scale(s * lean, s);
    g.fillStyle = vgrad(g, -190, 10, [[0, "#7b4468"], [1, "#4a2b52"]]);
    g.beginPath();
    g.moveTo(-17, 8);
    g.bezierCurveTo(-4, -30, -16, -60, -4, -96);
    g.bezierCurveTo(4, -124, -34, -140, -58, -160);
    g.lineTo(-52, -168);
    g.bezierCurveTo(-26, -152, -4, -146, 6, -134);
    g.bezierCurveTo(12, -156, 22, -170, 46, -186);
    g.lineTo(54, -178);
    g.bezierCurveTo(30, -160, 24, -130, 18, -98);
    g.bezierCurveTo(8, -56, 14, -24, 24, 8);
    g.fill();
    g.strokeStyle = "rgba(255,190,205,.45)";
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(-10, 0);
    g.bezierCurveTo(0, -30, -11, -60, 0, -98);
    g.stroke();
    blossom(g, -48, -176, 78, 50, seed, pal, 22);
    blossom(g, 52, -190, 80, 54, seed + 1, pal, 22);
    blossom(g, 2, -222, 88, 56, seed + 2, pal, 26);
    g.restore();
  }
  function pagoda(g, x, y, s) {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    glow(g, 0, -110, 170, "255,196,150", 0.4);
    g.fillStyle = "#9a7391";
    rr(g, -62, -10, 124, 14, 3);
    g.fillStyle = "#c9a3b4";
    rr(g, -56, -15, 112, 7, 3);
    let yy = -14;
    for (let i = 0; i < 5; i++) {
      const w = 41 - i * 5, h = 27 - i * 1.6, rw = w + 27 - i * 1.5, rh = 19;
      g.fillStyle = vgrad(g, yy - h, yy, [[0, "#8f2f4e"], [0.4, "#d5545a"], [1, "#c44458"]]);
      g.fillRect(-w, yy - h, w * 2, h);
      for (let k = -2; k <= 2; k++) {
        const px2 = k * w * 0.41;
        g.fillStyle = vgrad(g, yy - h, yy, [[0, "#ffb765"], [1, "#ffe9a8"]]);
        rr(g, px2 - w * 0.13, yy - h + 8, w * 0.26, h - 13, 1.5);
        g.fillStyle = "rgba(150,50,60,.75)";
        g.fillRect(px2 - 0.6, yy - h + 8, 1.2, h - 13);
        g.fillRect(px2 - w * 0.13, yy - h * 0.5, w * 0.26, 1);
      }
      g.fillStyle = "#7e2a48";
      for (let k = 0; k < 6; k++) g.fillRect(-w + k * (w * 2 - 3) / 5, yy - h, 3, h);
      g.fillStyle = "#f0b66a";
      g.fillRect(-w - 4, yy - 4, w * 2 + 8, 2.5);
      const ry = yy - h + 5;
      g.fillStyle = "#6b2747";
      g.beginPath();
      g.moveTo(-rw, ry - 5);
      g.quadraticCurveTo(0, ry + 10, rw, ry - 5);
      g.lineTo(w, ry - 7);
      g.lineTo(-w, ry - 7);
      g.fill();
      g.fillStyle = vgrad(g, ry - rh, ry + 2, [[0, "#7c6aa8"], [0.6, "#4e4480"], [1, "#3b3269"]]);
      g.beginPath();
      g.moveTo(-rw - 4, ry - 9);
      g.quadraticCurveTo(-w * 0.85, ry - 6, -w * 0.7, ry - rh);
      g.lineTo(w * 0.7, ry - rh);
      g.quadraticCurveTo(w * 0.85, ry - 6, rw + 4, ry - 9);
      g.quadraticCurveTo(rw * 0.7, ry + 1, 0, ry + 1);
      g.quadraticCurveTo(-rw * 0.7, ry + 1, -rw - 4, ry - 9);
      g.fill();
      g.strokeStyle = "rgba(200,180,240,.28)";
      g.lineWidth = 1;
      for (let k = -5; k <= 5; k++) {
        g.beginPath();
        g.moveTo(k * w * 0.13, ry - rh);
        g.quadraticCurveTo(k * w * 0.15, ry - 7, k * rw * 0.165, ry - 1);
        g.stroke();
      }
      g.strokeStyle = "#ffc7a0";
      g.lineWidth = 1.5;
      g.beginPath();
      g.moveTo(-rw - 4, ry - 9);
      g.quadraticCurveTo(-rw * 0.7, ry + 1, 0, ry + 1);
      g.quadraticCurveTo(rw * 0.7, ry + 1, rw + 4, ry - 9);
      g.stroke();
      g.strokeStyle = "rgba(255,215,240,.75)";
      g.beginPath();
      g.moveTo(-rw - 4, ry - 9);
      g.quadraticCurveTo(-w * 0.85, ry - 6, -w * 0.7, ry - rh);
      g.lineTo(w * 0.7, ry - rh);
      g.stroke();
      g.fillStyle = "#ffcf7a";
      for (const q of [-1, 1]) {
        circle(g, q * (rw + 3), ry - 5, 1.8);
      }
      yy = ry - rh + 2;
    }
    g.fillStyle = "#e8ad62";
    g.fillRect(-1.5, yy - 42, 3, 42);
    for (let k = 0; k < 6; k++) oval(g, 0, yy - 7 - k * 5, 7 - k * 0.8, 1.6);
    circle(g, 0, yy - 42, 3.4);
    g.restore();
  }
  function torii(g, x, y, s, haze = 0) {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    const red = vgrad(g, -110, 0, [[0, "#ff7a5c"], [0.5, "#e8474c"], [1, "#b92f4e"]]);
    for (const q of [-1, 1]) {
      g.fillStyle = red;
      g.beginPath();
      g.moveTo(q * 40 - 5.5, 0);
      g.lineTo(q * 35 - 5, -96);
      g.lineTo(q * 35 + 5, -96);
      g.lineTo(q * 40 + 5.5, 0);
      g.fill();
      g.fillStyle = "rgba(255,214,180,.5)";
      g.beginPath();
      g.moveTo(q * 40 - 5, 0);
      g.lineTo(q * 35 - 4.5, -96);
      g.lineTo(q * 35 - 2.5, -96);
      g.lineTo(q * 40 - 3, 0);
      g.fill();
      g.fillStyle = "#4b2a4e";
      rr(g, q * 40 - 7.5, -13, 15, 14, 2);
    }
    g.fillStyle = red;
    g.fillRect(-49, -80, 98, 9);
    g.fillStyle = "rgba(90,20,60,.35)";
    g.fillRect(-49, -73, 98, 2);
    g.fillStyle = "#ffd796";
    rr(g, -6, -95, 12, 17, 1.5);
    g.fillStyle = "#7a3355";
    rr(g, -3.5, -92, 7, 11, 1);
    g.fillStyle = red;
    g.beginPath();
    g.moveTo(-60, -111);
    g.quadraticCurveTo(0, -97, 60, -111);
    g.lineTo(56, -97);
    g.quadraticCurveTo(0, -88, -56, -97);
    g.fill();
    g.fillStyle = "#4d2d5e";
    g.beginPath();
    g.moveTo(-66, -119);
    g.quadraticCurveTo(0, -103, 66, -119);
    g.lineTo(61, -108);
    g.quadraticCurveTo(0, -95, -61, -108);
    g.fill();
    g.strokeStyle = "rgba(255,205,225,.8)";
    g.lineWidth = 1.6;
    g.beginPath();
    g.moveTo(-66, -119);
    g.quadraticCurveTo(0, -103, 66, -119);
    g.stroke();
    if (haze) {
      g.globalAlpha = haze;
      g.fillStyle = "#f3a9c4";
      for (const q of [-1, 1]) g.fillRect(q * 38 - 6, -96, 12, 96);
      g.fillRect(-60, -112, 120, 16);
      g.fillRect(-49, -80, 98, 9);
    }
    g.restore();
  }
  function stoneLamp(g, x, y, s) {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    glow(g, 0, -47, 46, "255,200,120", 0.7);
    g.fillStyle = vgrad(g, -75, 0, [[0, "#b594b8"], [1, "#6f5080"]]);
    rr(g, -15, -7, 30, 9, 3);
    rr(g, -5, -34, 10, 30, 2);
    rr(g, -13, -39, 26, 6, 2);
    rr(g, -10, -56, 20, 18, 2);
    g.fillStyle = "#ffe6a0";
    rr(g, -6, -53, 12, 12, 2);
    g.fillStyle = "#8b6a9a";
    g.beginPath();
    g.moveTo(-21, -55);
    g.quadraticCurveTo(-7, -59, 0, -74);
    g.quadraticCurveTo(7, -59, 21, -55);
    g.quadraticCurveTo(0, -50, -21, -55);
    g.fill();
    circle(g, 0, -74, 3.4);
    g.restore();
  }
  function kasumi(g, x, y, w, col, a) {
    const h = w * 0.06;
    g.save();
    g.globalAlpha = a;
    g.fillStyle = col;
    g.beginPath();
    g.roundRect(x - w * 0.5, y, w, h, h / 2);
    g.roundRect(x - w * 0.28, y - h * 0.85, w * 0.52, h, h / 2);
    g.roundRect(x - w * 0.62, y + h * 0.85, w * 0.8, h, h / 2);
    g.roundRect(x - w * 0.05, y + h * 1.6, w * 0.6, h * 0.8, h * 0.4);
    g.fill();
    g.restore();
  }
  const L = 186, hw = (u) => u < 0.3 ? 25 * Math.pow(Math.sin(u / 0.3 * Math.PI / 2), 0.55) : lerp(25, 5.5, Math.pow((u - 0.3) / 0.7, 1.25));
  const koiS = (id, cA, cB, spots) => S("koi" + id, L + 8, 60, (g) => {
    g.translate(L / 2, 0);
    g.beginPath();
    for (let i = 0; i <= 60; i++) g.lineTo(-i / 60 * L, -hw(i / 60));
    for (let i = 60; i >= 0; i--) g.lineTo(-i / 60 * L, hw(i / 60));
    g.closePath();
    g.save();
    g.clip();
    g.fillStyle = vgrad(g, -26, 26, [[0, "#f0cfe0"], [0.25, "#fff7f2"], [0.6, "#ffffff"], [1, "#ecc3d8"]]);
    g.fillRect(-L - 5, -30, L + 10, 60);
    for (const [u, y, a, b, r] of spots) {
      const q = g.createRadialGradient(-u * L, y - 5, 2, -u * L, y, a);
      q.addColorStop(0, cB);
      q.addColorStop(1, cA);
      g.fillStyle = q;
      oval(g, -u * L, y, a, b, r);
      oval(g, -u * L - a * 0.6, y * 0.3, a * 0.55, b * 0.7, -r);
    }
    g.lineWidth = 0.9;
    for (let i = 0; i < 22; i++) for (let j = -4; j <= 4; j++) {
      const x = -46 - i * 6.4, y = j * 6 + i % 2 * 3;
      g.strokeStyle = "rgba(150,40,80,.17)";
      g.beginPath();
      g.arc(x, y, 3.8, -1.3, 1.3);
      g.stroke();
      g.strokeStyle = "rgba(255,255,255,.35)";
      g.beginPath();
      g.arc(x - 1, y, 3.6, -1.1, 1.1);
      g.stroke();
    }
    g.fillStyle = vgrad(g, -26, 26, [[0, "rgba(120,40,120,.34)"], [0.24, "rgba(255,255,255,0)"], [0.4, "rgba(255,255,255,.28)"], [0.5, "rgba(255,255,255,0)"], [0.76, "rgba(120,40,120,0)"], [1, "rgba(120,40,120,.34)"]]);
    g.fillRect(-L - 5, -30, L + 10, 60);
    g.strokeStyle = "rgba(180,70,110,.28)";
    g.lineWidth = 1.6;
    g.beginPath();
    g.arc(-22, 0, 23, 1.9, 4.38);
    g.stroke();
    g.restore();
    for (const q of [-1, 1]) {
      g.fillStyle = "rgba(255,120,150,.5)";
      oval(g, -27, q * 15, 6, 3.8);
      g.fillStyle = "#3a2040";
      oval(g, -17, q * 13.2, 4.6, 3.7, q * 0.35);
      g.fillStyle = "#fff";
      circle(g, -15.4, q * 13.2 - 1, 1.5);
    }
    g.fillStyle = "rgba(200,80,110,.5)";
    for (const q of [-1, 1]) oval(g, -4.5, q * 3, 1.3, 1);
    g.fillStyle = "rgba(255,255,255,.75)";
    oval(g, -44, -7, 15, 2.6, 0.06);
  });
  const N = 30, px = new Float32Array(80), py = new Float32Array(80);
  function koi(c, th, t, sp, col, ph) {
    const at = (s, off) => {
      const u = s / L, A = 1.5 + 6.5 * Math.min(u, 1.7) * Math.min(u, 1.7) * 0.6, r = OR + off + A * Math.sin(t * 2.1 - u * 4.2 + ph), a = th - s / OR;
      return [MX + Math.cos(a) * r, MY + Math.sin(a) * r];
    };
    const veil = (s0, o0, s1, o1, w, k2, ww, alpha, lw) => {
      const f = (p, q) => {
        const s = lerp(s0, s1, p), wv = Math.sin(t * 2.4 - p * 4 + ph + k2) * ww * p;
        return at(s, lerp(o0, o1, Math.pow(p, 0.8)) + q * w * Math.pow(p, 0.75) + wv);
      };
      c.globalAlpha = alpha;
      c.fillStyle = col;
      c.beginPath();
      for (let i = 0; i <= 9; i++) {
        const [x, y] = f(i / 9, -1);
        i ? c.lineTo(x, y) : c.moveTo(x, y);
      }
      for (let i = 0; i <= 16; i++) {
        const q = -1 + i / 8, [x, y] = f(1 + 0.045 * Math.sin(q * 7.5 + t * 1.8 + k2) - 0.2 * Math.pow(1 - q * q, 0.8), q);
        c.lineTo(x, y);
      }
      for (let i = 9; i >= 0; i--) {
        const [x, y] = f(i / 9, 1);
        c.lineTo(x, y);
      }
      c.fill();
      if (lw) {
        c.globalAlpha = alpha * 0.9;
        c.strokeStyle = "#fff";
        c.lineWidth = lw;
        c.beginPath();
        for (let j = -2; j <= 2; j++) for (let i = 1; i <= 7; i++) {
          const [x, y] = f(i / 7.6, j * 0.42);
          i > 1 ? c.lineTo(x, y) : c.moveTo(x, y);
        }
        c.stroke();
      }
    };
    const br = Math.sin(t * 1.7 + ph) * 6;
    c.lineJoin = "round";
    veil(L * 0.95, 0, L + 118, 24, 24, 0, 9, 0.34, 0);
    veil(L * 0.95, 0, L + 112, -20, 22, 1.4, 9, 0.34, 0);
    veil(L * 0.93, 0, L + 92, 15, 17, 0.4, 7, 0.5, 0.8);
    veil(L * 0.93, 0, L + 88, -13, 16, 1.8, 7, 0.5, 0.8);
    for (const q of [-1, 1]) {
      veil(L * 0.23, q * 17, L * 0.56, q * (47 + br), 15, q, 4, 0.42, 0);
      veil(L * 0.23, q * 17, L * 0.47, q * (41 + br), 11, q, 3, 0.55, 0.8);
      veil(L * 0.58, q * 12, L * 0.8, q * (29 + br * 0.5), 8, q + 2, 3, 0.5, 0.6);
    }
    c.globalAlpha = 1;
    for (let i = 0; i <= N; i++) {
      const p = at(i / N * L, 0);
      px[i] = p[0];
      py[i] = p[1];
    }
    const sw = sp.el.width, sh = sp.el.height, k = sw / sp.w, d = L / N;
    c.save();
    const m = c.getTransform();
    const HN = 5;
    for (let i = N - 1; i >= HN; i--) {
      const a = i - 1, b = Math.min(N, i + 2), an = Math.atan2(py[a] - py[b], px[a] - px[b]);
      c.setTransform(m);
      c.translate((px[i] + px[i + 1]) / 2, (py[i] + py[i + 1]) / 2);
      c.rotate(an);
      const xe = 0, xs = i === N - 1 ? 4 : 0;
      c.drawImage(sp.el, (4 + L - (i + 1) * d - xs) * k, 0, (d + xs + xe) * k, sh, -d / 2 - xs - 0.9, -sp.h / 2, d + xs + xe + 1.8, sp.h);
    }
    c.setTransform(m);
    c.translate(px[HN], py[HN]);
    c.rotate(Math.atan2(py[2] - py[HN + 1], px[2] - px[HN + 1]));
    c.drawImage(sp.el, (4 + L - HN * d - 1) * k, 0, (HN * d + 5) * k, sh, -1, -sp.h / 2, HN * d + 5, sp.h);
    c.restore();
    veil(L * 0.9, 0, L + 46, 5, 9, 0.4, 4, 0.55, 0.7);
    c.globalAlpha = 0.6;
    c.fillStyle = col;
    c.beginPath();
    for (let i = 0; i <= 8; i++) {
      const [x, y] = at(L * (0.3 + i * 0.052), 0);
      i ? c.lineTo(x, y) : c.moveTo(x, y);
    }
    for (let i = 8; i >= 0; i--) {
      const [x, y] = at(L * (0.32 + i * 0.06), 9 * Math.sin((i + 0.6) / 9 * Math.PI) * (1 + 0.3 * Math.sin(t * 2.3 + i)));
      c.lineTo(x, y);
    }
    c.fill();
    c.globalAlpha = 1;
  }
  const petal = (id, a, b) => S("p" + id, 20, 20, (g) => {
    g.fillStyle = vgrad(g, -8, 8, [[0, a], [1, b]]);
    g.beginPath();
    g.moveTo(0, 8);
    g.bezierCurveTo(-9, 2, -7, -8, -2, -8);
    g.lineTo(0, -5.5);
    g.lineTo(2, -8);
    g.bezierCurveTo(7, -8, 9, 2, 0, 8);
    g.fill();
  });
  const R = rng(44), PT = Array.from({ length: 46 }, () => [R(), R(), R(), R()]);
  function petals(c, v, i0, i1, k, f) {
    const s = [petal(0, "#fff3f6", "#ffb0cf"), petal(1, "#ffd5e4", "#f07fb0"), petal(2, "#ffe9ee", "#ff9cc4")], W = v.X * 2 + 80;
    for (let i = i0; i < i1; i++) {
      const [a, b, d, e] = PT[i], y = (b * 1080 + v.t * (26 + d * 34)) % 1080 - 40;
      let x = (a * W + v.t * (14 + e * 22) + Math.sin(v.t * 0.9 + i) * 26 - v.cam * f) % W;
      if (x < 0) x += W;
      x -= W / 2;
      const q = k * (0.55 + d * 0.6);
      c.save();
      c.translate(x, y);
      c.rotate(v.t * (0.5 + e) + i);
      c.scale(q, q * (0.35 + 0.65 * Math.abs(Math.sin(v.t * (1 + d) + i))));
      put(c, s[i % 3], 0, 0);
      c.restore();
    }
  }
  const strY = (p) => 74 * 4 * p * (1 - p);
  WORLDS[4] = {
    name: "Kiraz Çiçeği Tapınağı",
    place: "Japonya",
    music: 4,
    theme: { ink: "#4a2350", accent: "#e8557f", accent2: "#8a63c7", paper: "#fff3f3", top: "#f49cc0", topLight: "#ffd0e0", topDark: "#c9669a", soil: "#8d5f86", soilDark: "#5f3d68", soilLight: "#b485a6", water: "#8f8fe0", light: "255,214,226", dark: false },
    back(ctx, v) {
      const t = v.t, wide = v.X > 480, F = wide ? { x: -520, H: 330, w: 250 } : { x: -92, H: 232, w: 120 };
      layer(ctx, v, "w4-gok", 0, (g, b) => {
        g.fillStyle = vgrad(g, 0, 1e3, [[0, "#4b3c92"], [0.16, "#7a54b4"], [0.33, "#bd70c0"], [0.47, "#f08fb9"], [0.58, "#ffb9b8"], [0.68, "#ffdcc4"], [1, "#f7c3d2"]]);
        g.fillRect(b.x0, 0, b.x1 - b.x0, 1e3);
        const r = rng(4);
        for (let i = 0; i < 150; i++) {
          const y = r() * r() * 380;
          g.globalAlpha = (1 - y / 380) * (0.3 + r() * 0.7);
          g.fillStyle = "#fff";
          circle(g, lerp(b.x0, b.x1, r()), y, 0.5 + r() * 1.3);
        }
        g.globalAlpha = 1;
        glow(g, MX, MY, 470, "255,205,225", 0.62);
        glow(g, MX, MY, 230, "255,240,225", 0.7);
        for (let i = 0, n = wide ? 13 : 5; i < n; i++) {
          const x = lerp(b.x0, b.x1, (i + 0.5) / n) + r() * 60, y = 70 + r() * 400, w = 150 + r() * 220;
          if (Math.hypot(x, y - MY) < 200) continue;
          kasumi(g, x, y, w, i % 2 ? "#ffd9e4" : "#ffc0d8", 0.2 + r() * 0.16);
        }
      });
      layer(ctx, v, "w4-ay", 0.03, (g) => {
        const q = g.createRadialGradient(-34, MY - 40, 10, 0, MY, MR);
        q.addColorStop(0, "#fffdf2");
        q.addColorStop(0.6, "#fff0dc");
        q.addColorStop(0.9, "#ffdcd2");
        q.addColorStop(1, "#fbc6d2");
        g.fillStyle = q;
        circle(g, MX, MY, MR);
        g.save();
        g.beginPath();
        g.arc(MX, MY, MR, 0, TAU);
        g.clip();
        for (const [x, y, r, a] of [[-42, -30, 40, 0.3], [8, -52, 26, 0.26], [38, 8, 36, 0.28], [-22, 42, 30, 0.24], [56, -44, 15, 0.25], [-70, 18, 18, 0.22], [30, 66, 22, 0.2]]) glow(g, MX + x, MY + y, r * 1.35, "240,164,186", a);
        g.restore();
        g.strokeStyle = "rgba(255,255,255,.75)";
        g.lineWidth = 2;
        g.beginPath();
        g.arc(MX, MY, MR - 1, 2.6, 5.2);
        g.stroke();
      }, 60, 460);
      layer(ctx, v, "w4-dag", 0.08, (g, b) => {
        const base = 655, top = 26, fy = (x) => base - F.H * Math.exp(-Math.max(0, Math.abs(x - F.x) - top) / F.w) + 3 * Math.sin(x / 9) * Math.exp(-Math.abs(x - F.x) / 60);
        hills(g, b.x0, b.x1, fy, vgrad(g, base - F.H, base, [[0, "#8470bd"], [0.5, "#a886c8"], [1, "#f0b3cb"]]), 760, 3);
        g.save();
        g.beginPath();
        g.moveTo(b.x0, 760);
        for (let x = b.x0; x < b.x1; x += 3) g.lineTo(x, fy(x));
        g.lineTo(b.x1, 760);
        g.clip();
        const sg = g.createLinearGradient(F.x - F.w, 0, F.x + F.w, 0), sh = g.createLinearGradient(F.x - 60, 0, F.x + F.w * 1.4, 0);
        sg.addColorStop(0, "#d9c6ee");
        sg.addColorStop(0.5, "#fff6f8");
        sg.addColorStop(1, "#ffe2e6");
        g.fillStyle = sg;
        g.beginPath();
        g.moveTo(F.x - 400, 0);
        g.lineTo(F.x + 400, 0);
        const zn = 23, sw = F.w * 1.15;
        for (let i = 0; i <= zn; i++) {
          const p = 1 - i / zn * 2, x = F.x + p * sw, e = base - F.H * (1 - 0.38);
          g.lineTo(x, e + (i % 2 ? 24 : -10) * (F.H / 230) * (0.55 + 0.7 * Math.abs(Math.sin(i * 1.9))) + Math.sin(i * 2.7) * 13 + Math.abs(p) * 26);
        }
        g.fill();
        const r = rng(9);
        g.lineCap = "round";
        for (let i = 0; i < 46; i++) {
          const p = r() * 2 - 1, x = F.x + p * 24, l = 0.25 + r() * 0.7;
          g.strokeStyle = p < 0 ? "rgba(110,80,170,.16)" : "rgba(255,225,232,.22)";
          g.lineWidth = 1.5 + r() * 3;
          g.beginPath();
          for (let k = 0; k < 14; k++) {
            const q = x + Math.sign(p) * (k / 14 * l) * F.w * 1.7 * (0.5 + Math.abs(p) * 0.6);
            g.lineTo(q, fy(q) + 8 + k * r() * 2.6);
          }
          g.stroke();
        }
        sh.addColorStop(0, "rgba(98,70,160,.3)");
        sh.addColorStop(0.3, "rgba(98,70,160,0)");
        g.fillStyle = sh;
        g.fillRect(b.x0, 0, F.x - b.x0 + 60, 760);
        g.restore();
        kasumi(g, F.x - F.w * 0.55, 556, 210, "#ffe6ea", 0.75);
        kasumi(g, F.x + F.w * 0.9, 578, 240, "#ffe9e6", 0.7);
        if (wide) {
          kasumi(g, 330, 560, 330, "#ffe0e6", 0.5);
          kasumi(g, 900, 520, 380, "#ffe0e6", 0.45);
          kasumi(g, -1080, 540, 320, "#ffe0e6", 0.5);
        }
      }, 220, 760);
      layer(ctx, v, "w4-uzak", 0.16, (g, b) => {
        const a = wave(41, 26, 110), c = wave(42, 24, 80), r = rng(12);
        hills(g, b.x0, b.x1, (x) => 580 + a(x), vgrad(g, 540, 700, [[0, "#c99bd0"], [1, "#f6bfd0"]]));
        for (let x = b.x0; x < b.x1; x += 16 + r() * 14) blossom(g, x, 585 + a(x) - r() * 6, 17 + r() * 9, 11 + r() * 6, x * 7 | 0, ["#cd96cb", "#e2a8d2", "#f3c2de", "#ffdcea"], 6);
        hills(g, b.x0, b.x1, (x) => 612 + c(x), vgrad(g, 590, 760, [[0, "#dc97c1"], [1, "#fccdd6"]]));
      }, 480, 1e3);
      const m = -v.cam * 0.03, th = t * 0.22 - 0.5;
      ctx.save();
      ctx.translate(m, 0);
      const h = S("hale", 64, 64, (g) => glow(g, 0, 0, 32, "255,240,220", 0.95));
      for (let i = 0; i < 16; i++) {
        const a = -t * 0.1 + i * 2.4, q = 158 + 26 * Math.sin(i * 5 + t * 0.4);
        ctx.globalAlpha = 0.35 + 0.4 * Math.sin(t * 1.6 + i * 2);
        if (ctx.globalAlpha < 0.98) put(ctx, h, MX + Math.cos(a) * q, MY + Math.sin(a) * q, 0.1 + 0.12 * (i % 3) / 2);
      }
      ctx.globalAlpha = 1;
      koi(ctx, th, t, koiS("a", "#f0672c", "#ffa54a", [[0.13, 1, 17, 14, 0.2], [0.38, -7, 25, 15, -0.2], [0.62, 5, 17, 12, 0.3], [0.86, -1, 15, 7, 0]]), "#ffd3b0", 0);
      koi(ctx, th + Math.PI, t, koiS("b", "#d22a4c", "#ff6a72", [[0.1, 0, 12, 11, 0], [0.32, 6, 22, 15, 0.3], [0.55, -6, 20, 12, -0.3], [0.8, 2, 15, 9, 0.1]]), "#ffc4d6", 2.4);
      ctx.restore();
      layer(ctx, v, "w4-tapinak", 0.28, (g, b) => {
        const w = wave(43, 16, 90), hy = (x) => 612 + w(x) - (wide ? 40 * Math.exp(-Math.pow((x - 560) / 210, 2)) + 66 * Math.exp(-Math.pow((x + 390) / 190, 2)) : 26 * Math.exp(-Math.pow((x - 140) / 80, 2)) + 34 * Math.exp(-Math.pow((x + 60) / 70, 2)));
        const r = rng(21), pg = wide ? [560, 1.42] : [146, 0.84];
        for (let x = b.x0; x < b.x1; x += 38 + r() * 26) blossom(g, x, hy(x) - 8, 34 + r() * 14, 22 + r() * 10, x * 3 | 0, PKfar, 12);
        pagoda(g, pg[0], hy(pg[0]) + 10, pg[1]);
        if (wide) {
          pagoda(g, -1010, hy(-1010) + 8, 1.05);
        }
        hills(g, b.x0, b.x1, hy, vgrad(g, 560, 780, [[0, "#ef9cc0"], [0.4, "#f7b3c9"], [1, "#fbd0d6"]]));
        const path = (x0, y02, s0, x1, y1, s1, n, bend) => {
          const at = (p) => {
            const e = Math.pow(p, 1.7);
            return [lerp(x0, x1, e) + Math.sin(p * 3.1) * bend, lerp(y02, y1, e), lerp(s0, s1, e)];
          };
          g.fillStyle = vgrad(g, y02, y1, [[0, "#ffe0dc"], [1, "#ffd2d4"]]);
          g.beginPath();
          for (let i = 0; i <= 20; i++) {
            const [x, y, s] = at(i / 20);
            g.lineTo(x - 30 * s, y);
          }
          for (let i = 20; i >= 0; i--) {
            const [x, y, s] = at(i / 20);
            g.lineTo(x + 30 * s, y);
          }
          g.fill();
          for (let i = 0; i < n; i++) {
            const p = i / (n - 1), [x, y, s] = at(p);
            torii(g, x, y, s, 0.42 * (1 - p));
          }
        };
        if (wide) {
          path(-390, 552, 0.2, -640, 690, 1.45, 11, 36);
          path(1010, 590, 0.16, 860, 660, 0.8, 8, -20);
        } else path(-40, 580, 0.16, -124, 668, 0.9, 10, 20);
        for (let i = 0; i < (wide ? 12 : 4); i++) {
          const x = wide ? -1300 + i * 235 + r() * 60 : [28, 84, 205, -225][i];
          g.fillStyle = "rgba(170,70,130,.22)";
          oval(g, x, hy(x) + 32, 34, 7);
          blossom(g, x, hy(x) + 12, 30, 19, 300 + i, PK, 13);
        }
        g.fillStyle = vgrad(g, 640, 800, [[0, "rgba(255,222,224,0)"], [1, "rgba(255,222,226,.95)"]]);
        g.fillRect(b.x0, 640, b.x1 - b.x0, 360);
      }, 130, 1e3);
      layer(ctx, v, "w4-yakin", 0.5, (g, b) => {
        const w = wave(47, 14, 120), hy = (x) => 688 + w(x);
        if (wide) {
          tree(g, -905, 700, 1.75, 60);
          tree(g, 270, 690, 0.85, 64, PK, -1);
          tree(g, 1010, 705, 1.65, 66, PK, -1);
          tree(g, -250, 690, 0.8, 72);
          tree(g, -1330, 700, 1.3, 68);
          tree(g, 1360, 700, 1.3, 70);
        } else {
          tree(g, -262, 700, 0.98, 60);
          tree(g, 262, 700, 0.92, 64, PK, -1);
          tree(g, -420, 700, 1.1, 66);
          tree(g, 420, 700, 1.1, 68);
        }
        hills(g, b.x0, b.x1, hy, vgrad(g, 670, 1e3, [[0, "#ee93b9"], [0.25, "#f3abc5"], [1, "#e79dc4"]]));
        for (const x of wide ? [-760, -120, 130, 700, 1180, -1180] : [-92, 104, 330, -330]) stoneLamp(g, x, hy(x) + 6, wide ? 1.1 : 0.85);
        const r = rng(77);
        for (let i = 0; i < b.x1; i++) {
          const x = lerp(b.x0, b.x1, r());
          g.globalAlpha = 0.3 + r() * 0.5;
          g.fillStyle = r() < 0.5 ? "#fff" : "#ffd3e2";
          oval(g, x, hy(x) + 6 + r() * 150, 2 + r() * 2.5, 1.2 + r(), r() * 3);
        }
        g.globalAlpha = 1;
      }, 90, 1e3);
      const ln = S("fener", 90, 90, (g) => {
        glow(g, 0, 2, 44, "255,170,110", 0.6);
        g.fillStyle = "#6a2f4e";
        rr(g, -6, -19, 12, 5, 1.5);
        rr(g, -6, 15, 12, 5, 1.5);
        const q = g.createRadialGradient(-2, 2, 2, 0, 0, 19);
        q.addColorStop(0, "#fff4c4");
        q.addColorStop(0.45, "#ffc07a");
        q.addColorStop(1, "#ee5f5c");
        g.fillStyle = q;
        oval(g, 0, 0, 15.5, 16.5);
        g.strokeStyle = "rgba(180,50,70,.35)";
        g.lineWidth = 1;
        for (let i = -3; i <= 3; i++) {
          g.beginPath();
          g.ellipse(0, i * 4.2, 15.5 * Math.sqrt(1 - i * i / 17), 1.6, 0, 0, Math.PI);
          g.stroke();
        }
        g.fillStyle = "#ffd98c";
        g.fillRect(-1, 20, 2, 9);
        circle(g, 0, 30, 1.9);
      });
      const sx = -v.cam * 0.5, sp = wide ? 540 : 480, y0 = wide ? 440 : 462;
      ctx.strokeStyle = "rgba(110,50,90,.6)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      const k0 = Math.floor((-v.X - sx) / sp - 0.5), k1 = Math.ceil((v.X - sx) / sp + 0.5);
      for (let k = k0; k < k1; k++) {
        const a = (k + 0.5) * sp + sx;
        ctx.moveTo(a, y0);
        ctx.quadraticCurveTo(a + sp / 2, y0 + 148, a + sp, y0);
      }
      ctx.stroke();
      for (let k = k0; k < k1; k++) for (let i = 1; i < 6; i++) {
        const p = i / 6, x = (k + 0.5 + p) * sp + sx;
        if (Math.abs(x) > v.X + 40) continue;
        ctx.save();
        ctx.translate(x, y0 + strY(p));
        ctx.rotate(0.09 * Math.sin(t * 1.3 + i * 1.1 + k));
        put(ctx, ln, 0, 20, wide ? 1.15 : 0.92);
        ctx.restore();
      }
      layer(ctx, v, "w4-dal", 0.6, (g, b) => {
        for (const q of [-1, 1]) {
          const X = (v.X + (wide ? 60 : 118)) * q, s = wide ? 1.5 : 0.8;
          g.save();
          g.translate(X, -8);
          g.scale(-q * s, s);
          g.strokeStyle = "#5d3560";
          g.lineCap = "round";
          g.lineWidth = 11;
          g.beginPath();
          g.moveTo(-60, 0);
          g.bezierCurveTo(20, 30, 70, 22, 128, 52);
          g.stroke();
          g.lineWidth = 5;
          g.beginPath();
          g.moveTo(40, 22);
          g.quadraticCurveTo(80, 60, 92, 96);
          g.moveTo(110, 42);
          g.quadraticCurveTo(160, 46, 196, 34);
          g.stroke();
          for (const [x, y, w, h2] of [[-30, 14, 70, 44], [40, 20, 50, 30], [94, 92, 30, 22], [130, 50, 38, 22], [190, 34, 30, 17], [64, 58, 28, 18]]) blossom(g, x, y, w, h2, 500 + x + q * 7, PK, 14);
          g.restore();
        }
      }, 0, 240);
      layer(ctx, v, "w4-sis", 0, (g, b) => {
        g.fillStyle = vgrad(g, 600, 1e3, [[0, "rgba(255,214,222,0)"], [0.35, "rgba(255,214,224,.42)"], [1, "rgba(232,168,206,.7)"]]);
        g.fillRect(b.x0, 600, b.x1 - b.x0, 400);
      }, 600, 1e3);
      petals(ctx, v, 0, wide ? 30 : 18, 0.95, 0.3);
    },
    front(ctx, v) {
      petals(ctx, v, 32, v.X > 480 ? 44 : 38, 1.5, 0.9);
    }
  };
})();
