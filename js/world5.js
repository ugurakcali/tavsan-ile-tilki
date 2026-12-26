(() => {
  const { layer, rng, lerp, TAU, vgrad, glow, hills, wave, circle, oval, rr } = P;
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
  const SW = ["#ff6fa8", "#ffd45e", "#6fd8c8", "#8fa4ff", "#fff", "#c58bff", "#ff9a62"];
  const radial = (g, x, y, r, st, fx = -0.35, fy = -0.4) => {
    const q = g.createRadialGradient(x + r * fx, y + r * fy, r * 0.05, x, y, r);
    st.forEach(([p, c]) => q.addColorStop(p, c));
    return q;
  };
  function floss(g, x, y, s, seed, pal) {
    const r = rng(seed), b = [];
    for (let i = 0; i < 20; i++) {
      const a = r() * 2 - 1;
      b.push([x + a * s * 1.7, y - (1 - a * a) * s * 0.62 * r() + s * 0.12, s * (0.28 + (1 - a * a) * 0.4 * (0.5 + r() * 0.5))]);
    }
    b.sort((p, q) => p[1] - q[1]);
    g.fillStyle = pal[0];
    for (const [a, c, q] of b) circle(g, a, c + q * 0.14, q);
    for (const [a, c, q] of b) {
      g.fillStyle = radial(g, a, c, q * 1.1, [[0, pal[2]], [0.5, pal[1]], [1, pal[1] + "00"]]);
      circle(g, a, c, q * 1.1);
    }
    g.lineCap = "round";
    for (let i = 0; i < 90; i++) {
      const [a, c, q] = b[r() * 20 | 0], n = -2.8 + r() * 2.2, m = q * (0.4 + r() * 0.5);
      g.strokeStyle = r() < 0.7 ? "rgba(255,255,255,.3)" : pal[0] + "55";
      g.lineWidth = 0.8 + r() * 1.6;
      g.beginPath();
      g.arc(a, c, m, n, n + 0.5 + r() * 0.9);
      g.stroke();
    }
  }
  const CP = [["#e79ad6", "#ffc3e4", "#fff2fa"], ["#a9b2f2", "#cfd8ff", "#f8faff"], ["#f3b0b8", "#ffd9d2", "#fffaf0"]];
  const donut = () => S("donut", 320, 320, (g) => {
    const R2 = 118;
    g.save();
    g.translate(0, 6);
    g.fillStyle = radial(g, 0, 0, R2 + 6, [[0, "#ffe2a8"], [0.6, "#f6bd78"], [0.86, "#e39a58"], [1, "#c97a4c"]], -0.1, -0.15);
    circle(g, 0, 0, R2 + 5);
    g.strokeStyle = "rgba(255,240,200,.75)";
    g.lineWidth = 4;
    g.beginPath();
    g.arc(0, 0, R2 + 1, 0.25, 2.7);
    g.stroke();
    const glz = (k) => {
      g.beginPath();
      for (let i = 0; i <= 120; i++) {
        const a = i / 120 * TAU, q = (R2 - 7 + 5 * Math.sin(a * 7 + 1) + 3.4 * Math.sin(a * 11)) * k;
        g.lineTo(Math.cos(a) * q, Math.sin(a) * q - 3);
      }
      g.closePath();
    };
    g.fillStyle = "rgba(150,60,70,.35)";
    g.save();
    g.translate(0, 5);
    glz(1);
    g.fill();
    g.restore();
    glz(1);
    g.fillStyle = radial(g, 0, 0, R2, [[0, "#ffe0f0"], [0.45, "#ffb0d8"], [0.85, "#fb87c0"], [1, "#e767ab"]]);
    g.fill();
    g.save();
    glz(1);
    g.clip();
    g.strokeStyle = "rgba(255,255,255,.55)";
    g.lineCap = "round";
    g.lineWidth = 9;
    g.beginPath();
    g.arc(0, 0, R2 - 21, 3.5, 4.5);
    g.stroke();
    g.lineWidth = 7;
    g.beginPath();
    g.arc(0, 0, R2 - 21, 4.68, 4.8);
    g.stroke();
    g.strokeStyle = "rgba(200,60,140,.2)";
    g.lineWidth = 16;
    g.beginPath();
    g.arc(0, 0, R2 - 9, 0.3, 2.5);
    g.stroke();
    g.restore();
    const r = rng(8);
    for (let i = 0, n = 0; i < 400 && n < 58; i++) {
      const a = r() * TAU, q = 46 + r() * 56, x = Math.cos(a) * q, y = Math.sin(a) * q - 3;
      if (Math.abs(y - 4) < 25 && Math.abs(x) > 34 || y > 28 && y < 78 && Math.abs(x) < 42) continue;
      n++;
      g.save();
      g.translate(x, y);
      g.rotate(r() * 3);
      g.fillStyle = "rgba(170,40,110,.28)";
      rr(g, -5.5, -0.6, 12, 5, 2.5);
      g.fillStyle = SW[r() * 7 | 0];
      rr(g, -6, -2.4, 12, 4.8, 2.4);
      g.fillStyle = "rgba(255,255,255,.55)";
      rr(g, -4, -1.7, 6, 1.3, 0.6);
      g.restore();
    }
    g.fillStyle = "#c0588f";
    circle(g, 0, -1, 29);
    g.fillStyle = radial(g, 0, 0, 27, [[0, "#f0b070"], [1, "#c98050"]], 0, 0.5);
    circle(g, 0, 2, 26.5);
    g.globalCompositeOperation = "destination-out";
    circle(g, 0, 4, 21.5);
    g.globalCompositeOperation = "source-over";
    g.strokeStyle = "#7a2f5c";
    g.lineWidth = 5;
    g.lineCap = "round";
    for (const q of [-1, 1]) {
      g.beginPath();
      g.arc(q * 62, -4, 14, 0.35, Math.PI - 0.35);
      g.stroke();
      g.lineWidth = 3.2;
      for (const e of [0, 1, 2]) {
        const a = q > 0 ? 0.5 + e * 0.42 : Math.PI - 0.5 - e * 0.42;
        g.beginPath();
        g.moveTo(q * 62 + Math.cos(a) * 14, -4 + Math.sin(a) * 14);
        g.lineTo(q * 62 + Math.cos(a) * 21, -4 + Math.sin(a) * 21);
        g.stroke();
      }
      g.lineWidth = 5;
      glow(g, q * 74, 25, 19, "255,70,130", 0.6);
    }
    g.beginPath();
    g.arc(0, 40, 21, 0.45, Math.PI - 0.45);
    g.stroke();
    g.fillStyle = "#7a2f5c";
    oval(g, 3, 62, 5, 3.6);
    g.fillStyle = "#ff7c9d";
    oval(g, 3, 63, 3, 1.8);
    const bt = [[96, -92, 36], [62, -112, 21], [112, -58, 23], [122, -104, 34]];
    g.globalCompositeOperation = "source-atop";
    g.fillStyle = "#d98d52";
    for (const [x, y, q] of bt) circle(g, x, y, q + 11);
    g.fillStyle = "#ffe3b0";
    for (const [x, y, q] of bt) circle(g, x, y, q + 8.5);
    g.fillStyle = "rgba(222,150,90,.5)";
    for (let i = 0; i < 40; i++) {
      const [x, y, q] = bt[i % 3], a = r() * TAU;
      circle(g, x + Math.cos(a) * (q + 4), y + Math.sin(a) * (q + 4), 0.8 + r() * 1.7);
    }
    g.fillStyle = "#000";
    g.globalCompositeOperation = "destination-out";
    for (const [x, y, q] of bt) circle(g, x, y, q);
    g.globalCompositeOperation = "source-over";
    g.fillStyle = "#f2bd7c";
    for (const [x, y, q] of [[84, -88, 4], [98, -72, 3], [72, -103, 2.6], [104, -96, 2.2]]) circle(g, x, y, q);
    g.restore();
    g.save();
    g.translate(-58, -92);
    g.rotate(-0.55);
    g.fillStyle = radial(g, 0, -20, 70, [[0, "#b9c4ff"], [0.6, "#8b92ee"], [1, "#6a68cf"]]);
    g.beginPath();
    g.moveTo(-47, 8);
    g.bezierCurveTo(-40, -40, 6, -62, 44, -44);
    g.bezierCurveTo(66, -34, 74, -14, 66, 4);
    g.bezierCurveTo(58, -14, 46, -18, 38, -8);
    g.lineTo(47, 8);
    g.fill();
    g.fillStyle = "#fff3b8";
    for (const [x, y, q] of [[-16, -16, 4], [10, -36, 3.4], [16, -12, 3.6], [38, -32, 3], [-28, -4, 2.6]]) circle(g, x, y, q);
    g.fillStyle = vgrad(g, -4, 18, [[0, "#ffffff"], [1, "#dcd4f6"]]);
    rr(g, -54, -3, 108, 20, 10);
    g.fillStyle = radial(g, 66, 10, 13, [[0, "#fff"], [1, "#dcd0f5"]]);
    circle(g, 66, 10, 12);
    g.restore();
  });
  const gum = (g, x, y, rx, ry, rot = 0) => {
    g.save();
    g.translate(x, y);
    g.rotate(rot);
    g.scale(rx, ry);
    const q = g.createRadialGradient(0.12, 0.25, 0.05, 0, 0, 1);
    q.addColorStop(0, "rgba(226,255,190,.95)");
    q.addColorStop(0.45, "rgba(120,236,170,.85)");
    q.addColorStop(0.82, "rgba(38,190,152,.9)");
    q.addColorStop(1, "rgba(18,150,140,.95)");
    g.fillStyle = q;
    g.beginPath();
    g.arc(0, 0, 1, 0, TAU);
    g.fill();
    const h = g.createLinearGradient(0, -1, 0, -0.2);
    h.addColorStop(0, "rgba(255,255,255,.75)");
    h.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = h;
    g.beginPath();
    g.ellipse(-0.12, -0.5, 0.6, 0.36, -0.15, 0, TAU);
    g.fill();
    g.strokeStyle = "rgba(225,255,225,.7)";
    g.lineWidth = 0.05;
    g.beginPath();
    g.arc(0, 0, 0.93, 0.5, 2.2);
    g.stroke();
    g.restore();
  };
  const bear = () => S("ayi", 210, 260, (g) => {
    gum(g, -44, -96, 21, 21);
    gum(g, 44, -96, 21, 21);
    g.fillStyle = "rgba(12,130,125,.4)";
    circle(g, -44, -95, 10);
    circle(g, 44, -95, 10);
    gum(g, -34, 98, 27, 25, 0.2);
    gum(g, 34, 98, 27, 25, -0.2);
    gum(g, 0, 40, 58, 66);
    gum(g, -56, 28, 19, 32, 0.55);
    gum(g, 0, -58, 61, 53);
    g.fillStyle = "rgba(235,255,215,.5)";
    oval(g, 0, 52, 32, 36);
    gum(g, 0, -40, 25, 18);
    g.fillStyle = "rgba(12,120,118,.4)";
    for (const q of [-1, 1]) {
      oval(g, q * 34, 104, 11, 9);
    }
    g.fillStyle = "#0c5f63";
    for (const q of [-1, 1]) oval(g, q * 26, -66, 6.6, 8);
    oval(g, 0, -48, 8, 5.6);
    g.fillStyle = "#fff";
    for (const q of [-1, 1]) {
      circle(g, q * 26 + 2, -69, 2.7);
      circle(g, q * 26 - 2, -63, 1.3);
    }
    oval(g, -2, -50, 3, 1.4);
    g.strokeStyle = "#0c5f63";
    g.lineWidth = 3;
    g.lineCap = "round";
    g.beginPath();
    g.moveTo(0, -43);
    g.lineTo(0, -39);
    g.moveTo(-9, -39);
    g.quadraticCurveTo(-4, -32, 0, -38);
    g.quadraticCurveTo(4, -32, 9, -39);
    g.stroke();
    glow(g, -42, -48, 14, "255,130,150", 0.75);
    glow(g, 42, -48, 14, "255,130,150", 0.75);
    g.strokeStyle = "rgba(255,255,255,.85)";
    g.lineWidth = 6;
    g.beginPath();
    g.arc(0, -58, 47, 3.6, 4.25);
    g.stroke();
    g.fillStyle = "rgba(255,255,255,.85)";
    circle(g, -10, -104.5, 3.2);
    g.lineWidth = 5;
    g.beginPath();
    g.arc(0, 40, 47, 3.3, 3.75);
    g.stroke();
    g.fillStyle = "rgba(255,255,255,.7)";
    const r = rng(3);
    for (let i = 0; i < 12; i++) circle(g, -30 + r() * 60, 5 + r() * 85, 1 + r() * 2.2);
  });
  const arm = () => S("kol", 60, 90, (g) => {
    gum(g, 0, 0, 18, 34);
    g.fillStyle = "rgba(12,120,118,.35)";
    oval(g, 0, -17, 8, 8);
  });
  const FL = [["#ff9fc6", "#ffd3e4", "#ea74a8", "#8a4a35"], ["#a5ead2", "#dcfff0", "#6cc7ad", "#7b4032"], ["#fff0c9", "#fffdf0", "#ecca93", "#ff7ba6"], ["#cdb2ff", "#eee2ff", "#a184e4", "#ffe27a"], ["#a9d4ff", "#e2f3ff", "#77abec", "#ff8fb8"]];
  function cone(g, x, y, w, h, f, seed, haze) {
    const [c, l, d, sauce] = FL[f % 5], r = rng(seed), top = y - h, yy = (p) => top + h * p, hw = (p) => w * (0.13 + 0.87 * p) * 0.5;
    g.save();
    const body = () => {
      g.beginPath();
      g.moveTo(x - w / 2, y);
      g.lineTo(x - w * 0.08, top + 6);
      g.quadraticCurveTo(x, top - 8, x + w * 0.08, top + 6);
      g.lineTo(x + w / 2, y);
      g.closePath();
    };
    const q = g.createLinearGradient(x - w / 2, 0, x + w / 2, 0);
    q.addColorStop(0, "#d9924f");
    q.addColorStop(0.38, "#ffd592");
    q.addColorStop(0.6, "#f3b469");
    q.addColorStop(1, "#b96d49");
    body();
    g.fillStyle = q;
    g.fill();
    g.save();
    body();
    g.clip();
    for (const e of [-1, 1]) for (let i = -14; i < 26; i++) {
      const o = i * w * 0.1;
      g.lineWidth = 3.2;
      g.strokeStyle = "rgba(150,78,45,.42)";
      g.beginPath();
      g.moveTo(x + e * (o - w), y);
      g.lineTo(x + e * (o - w + h * 0.62), top);
      g.stroke();
      g.lineWidth = 1.3;
      g.strokeStyle = "rgba(255,240,200,.55)";
      g.beginPath();
      g.moveTo(x + e * (o - w) + 2.5, y);
      g.lineTo(x + e * (o - w + h * 0.62) + 2.5, top);
      g.stroke();
    }
    g.restore();
    const drip = (p0, len, k, fill, sh) => {
      const n = 7, path = (o) => {
        g.beginPath();
        const a = hw(p0) * k;
        g.moveTo(x - a, yy(p0) + o);
        const rr2 = rng(seed + k * 10);
        let px = x - a;
        for (let i = 0; i < n; i++) {
          const nx = x - a + (i + 1) / n * a * 2, dl = h * len * (i % 2 ? 0.25 : 0.45 + rr2() * 0.75) * (1 - Math.abs(i - 3) * 0.1), m = (px + nx) / 2, z = (nx - px) * 0.5;
          g.lineTo(px, yy(p0) + o);
          if (dl > z) {
            g.bezierCurveTo(px + z * 0.2, yy(p0) + o + dl * 0.4, px, yy(p0) + dl + o, m, yy(p0) + dl + o);
            g.bezierCurveTo(nx, yy(p0) + dl + o, nx - z * 0.2, yy(p0) + o + dl * 0.4, nx, yy(p0) + o);
          }
          px = nx;
        }
        g.lineTo(x + w * 0.1, top - h * 0.12);
        g.lineTo(x - w * 0.1, top - h * 0.12);
        g.closePath();
      };
      path(7);
      g.fillStyle = sh;
      g.fill();
      path(0);
      g.fillStyle = fill;
      g.fill();
    };
    const ig = g.createLinearGradient(x - w * 0.3, 0, x + w * 0.32, 0);
    ig.addColorStop(0, c);
    ig.addColorStop(0.35, l);
    ig.addColorStop(0.62, c);
    ig.addColorStop(1, d);
    drip(0.42, 0.3, 1.1, ig, "rgba(120,50,50,.28)");
    const sr = w * 0.235;
    for (const [a, b, z, c2, l2, d2] of [[0, 0.62, 1.3, ...FL[f % 5]], [0, -0.3, 1.02, ...FL[(f + 2) % 5]]]) {
      g.fillStyle = d2;
      circle(g, x + a * sr, top + b * sr + 3, sr * z);
      g.fillStyle = radial(g, x + a * sr, top + b * sr, sr * z, [[0, l2], [0.55, c2], [1, d2]]);
      circle(g, x + a * sr, top + b * sr, sr * z);
      g.fillStyle = l2;
      g.globalAlpha = 0.5;
      for (let i = 0; i < 9; i++) {
        const n = 0.35 + i * 0.3;
        circle(g, x + Math.cos(n) * sr * z * 0.97, top + b * sr + Math.sin(n) * sr * z * 0.9, sr * (0.1 + 0.07 * (i % 3)));
      }
      g.globalAlpha = 1;
    }
    const sy = top - sr * 0.32;
    g.fillStyle = sauce;
    g.beginPath();
    g.arc(x, sy, sr * 1.02, Math.PI * 1.03, -0.03 * Math.PI);
    for (let i = 5; i >= 0; i--) {
      const a = x - sr + i / 6 * sr * 2, z = sr / 6, dl = sr * [0.5, 0.15, 0.8, 0.3, 1.05, 0.35][i];
      g.bezierCurveTo(a + z * 2, sy + dl, a, sy + dl, a, sy + 2);
    }
    g.fill();
    g.strokeStyle = "rgba(255,255,255,.65)";
    g.lineCap = "round";
    g.lineWidth = sr * 0.11;
    g.beginPath();
    g.arc(x, sy, sr * 0.78, 3.5, 4.3);
    g.stroke();
    for (let i = 0; i < 34; i++) {
      const a = -Math.PI * r(), b = sr * (0.2 + r() * 0.7);
      g.save();
      g.translate(x + Math.cos(a) * b, sy + Math.sin(a) * b);
      g.rotate(r() * 3);
      g.fillStyle = SW[r() * 6 | 0];
      rr(g, -sr * 0.07, -sr * 0.025, sr * 0.14, sr * 0.05, sr * 0.025);
      g.restore();
    }
    const cy = sy - sr * 1.12, cr = sr * 0.27;
    g.strokeStyle = "#7a9a4a";
    g.lineWidth = sr * 0.055;
    g.beginPath();
    g.moveTo(x, cy - cr * 0.7);
    g.quadraticCurveTo(x + cr * 0.3, cy - cr * 2.1, x + cr * 1.7, cy - cr * 2.6);
    g.stroke();
    g.fillStyle = radial(g, x, cy, cr, [[0, "#ff9aa6"], [0.4, "#f23d5e"], [1, "#a81846"]]);
    circle(g, x, cy, cr);
    g.fillStyle = "rgba(255,255,255,.85)";
    oval(g, x - cr * 0.35, cy - cr * 0.4, cr * 0.22, cr * 0.15, -0.6);
    g.restore();
    if (haze) {
      g.save();
      g.globalCompositeOperation = "source-atop";
      g.globalAlpha = haze;
      g.fillStyle = "#ffc6e2";
      g.fillRect(x - w, top - h * 0.6, w * 2, h * 1.7);
      g.restore();
    }
  }
  const POP = [["#ff6fa8", "#fff0f6"], ["#7fd9cf", "#f2fffb"], ["#b18cf5", "#fff2c9"], ["#ffb347", "#fff6dd"], ["#ff8a80", "#ffe1ec"]];
  const pop = (i) => S("lol" + i, 110, 110, (g) => {
    const [a, b] = POP[i];
    g.save();
    g.beginPath();
    g.arc(0, 0, 48, 0, TAU);
    g.clip();
    g.fillStyle = b;
    g.fillRect(-55, -55, 110, 110);
    g.fillStyle = a;
    for (let k = 0; k < 6; k++) {
      g.beginPath();
      for (let j = 0; j <= 24; j++) {
        const q = j / 24 * 50, n = k * TAU / 6 + q * 0.042;
        g.lineTo(Math.cos(n) * q, Math.sin(n) * q);
      }
      for (let j = 24; j >= 0; j--) {
        const q = j / 24 * 50, n = (k + 0.5) * TAU / 6 + q * 0.042;
        g.lineTo(Math.cos(n) * q, Math.sin(n) * q);
      }
      g.fill();
    }
    g.restore();
  });
  const gloss = () => S("cila", 110, 110, (g) => {
    const q = g.createRadialGradient(-10, -14, 20, 0, 0, 49);
    q.addColorStop(0, "rgba(255,255,255,0)");
    q.addColorStop(0.75, "rgba(120,40,110,.05)");
    q.addColorStop(1, "rgba(120,40,110,.36)");
    g.fillStyle = q;
    circle(g, 0, 0, 48.5);
    g.strokeStyle = "rgba(255,255,255,.8)";
    g.lineCap = "round";
    g.lineWidth = 6;
    g.beginPath();
    g.arc(0, 0, 37, 3.45, 4.4);
    g.stroke();
    g.fillStyle = "rgba(255,255,255,.8)";
    circle(g, 2, -37, 3);
  });
  function stick(g, x, y, s) {
    const q = g.createLinearGradient(x - 5 * s, 0, x + 5 * s, 0);
    q.addColorStop(0, "#fff");
    q.addColorStop(1, "#dcbfe2");
    g.fillStyle = q;
    rr(g, x - 4.5 * s, y - 130 * s, 9 * s, 136 * s, 4 * s);
    g.fillStyle = "#ff86b4";
    g.save();
    g.translate(x, y - 78 * s);
    g.scale(s, s);
    g.beginPath();
    g.moveTo(0, 0);
    g.bezierCurveTo(-22, -16, -24, 14, 0, 0);
    g.bezierCurveTo(22, -16, 24, 14, 0, 0);
    g.fill();
    g.fillStyle = "#e25f95";
    circle(g, 0, 0, 4);
    g.restore();
  }
  function house(g, x, y, s, roof, seed) {
    const r = rng(seed);
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    glow(g, 0, -40, 110, "255,225,160", 0.45);
    for (let i = 0; i < 5; i++) {
      g.fillStyle = i % 2 ? "#ff7d9e" : "#fff";
      g.fillRect(24, -128 + i * 9, 15, 9);
    }
    g.fillStyle = "#fff6fb";
    rr(g, 20, -134, 23, 9, 4);
    g.fillStyle = vgrad(g, -76, 0, [[0, "#d99257"], [1, "#b56a44"]]);
    g.beginPath();
    g.moveTo(-46, 0);
    g.lineTo(-46, -66);
    g.lineTo(0, -122);
    g.lineTo(46, -66);
    g.lineTo(46, 0);
    g.fill();
    g.fillStyle = "rgba(110,50,40,.28)";
    for (let i = 0; i < 26; i++) circle(g, -42 + r() * 84, -6 - r() * 64, 0.8 + r());
    g.strokeStyle = "#fff4ec";
    g.lineWidth = 2.6;
    g.lineJoin = "round";
    g.setLineDash([0.1, 5]);
    g.lineCap = "round";
    g.beginPath();
    g.moveTo(-42, -3);
    g.lineTo(-42, -62);
    g.moveTo(42, -3);
    g.lineTo(42, -62);
    g.stroke();
    g.setLineDash([]);
    g.fillStyle = "#7b4030";
    g.beginPath();
    g.roundRect(-13, -42, 26, 42, [13, 13, 0, 0]);
    g.fill();
    g.fillStyle = "#93513b";
    g.beginPath();
    g.roundRect(-9.5, -38, 19, 38, [10, 10, 0, 0]);
    g.fill();
    g.fillStyle = "#ffd45e";
    circle(g, 5, -18, 2.4);
    for (const q of [-30, 30]) {
      g.fillStyle = "#fff4ec";
      rr(g, q - 10, -46, 20, 20, 5);
      g.fillStyle = "#ffe28a";
      rr(g, q - 7.5, -43.5, 15, 15, 3);
      g.fillStyle = "#fff4ec";
      g.fillRect(q - 0.9, -44, 1.8, 16);
      g.fillRect(q - 8, -37, 16, 1.8);
    }
    g.fillStyle = "#ffe28a";
    circle(g, 0, -76, 9.5);
    g.strokeStyle = "#fff4ec";
    g.lineWidth = 3;
    g.beginPath();
    g.arc(0, -76, 9.5, 0, TAU);
    g.stroke();
    const rf = (o) => {
      g.beginPath();
      g.moveTo(-64, -54 + o);
      g.lineTo(0, -132 + o);
      g.lineTo(64, -54 + o);
      for (let i = 0; i < 5; i++) {
        const a = 64 - i * 11, b = a - 11, z = i % 2 ? 7 : 15;
        g.bezierCurveTo(a, -54 - (64 - a) * 1.2 + z + o, b, -54 - (64 - b) * 1.2 + z + 6 + o, b, -54 - (64 - b) * 1.22 + 14 + o);
      }
      g.lineTo(0, -108 + o);
      for (let i = 4; i >= 0; i--) {
        const b = -(64 - i * 11), a = b + 11, z = i % 2 ? 7 : 15;
        g.lineTo(a, -54 - (64 + a) * 1.22 + 14 + o);
        g.bezierCurveTo(a, -54 - (64 + a) * 1.2 + z + 6 + o, b, -54 - (64 + b) * 1.2 + z + o, b, -54 - (64 + b) * 1.22 + (i ? 14 : 0) + o);
      }
      g.closePath();
    };
    rf(5);
    g.fillStyle = "rgba(100,40,50,.3)";
    g.fill();
    rf(0);
    g.fillStyle = vgrad(g, -132, -48, [[0, "#fff"], [1, roof]]);
    g.fill();
    for (let i = 0; i < 9; i++) {
      const p = i / 8 * 2 - 1;
      g.fillStyle = SW[i % 4];
      const a = p * 54, b = -124 + Math.abs(a) * 1.2;
      circle(g, a, b, 5.2);
      g.fillStyle = "rgba(255,255,255,.7)";
      circle(g, a - 1.5, b - 1.7, 1.5);
    }
    g.restore();
  }
  function gumdrop(g, x, y, s, c, d) {
    g.fillStyle = vgrad(g, y - 30 * s, y, [[0, c], [1, d]]);
    g.beginPath();
    g.moveTo(x - 20 * s, y);
    g.bezierCurveTo(x - 20 * s, y - 40 * s, x + 20 * s, y - 40 * s, x + 20 * s, y);
    g.quadraticCurveTo(x, y + 6 * s, x - 20 * s, y);
    g.fill();
    const r = rng(x | 0);
    g.fillStyle = "rgba(255,255,255,.75)";
    for (let i = 0; i < 22; i++) {
      const p = r();
      circle(g, x + (r() * 2 - 1) * 17 * s * Math.sqrt(p), y - 28 * s * (1 - p), (0.5 + r() * 0.8) * s);
    }
  }
  function cane(g, x, y, s, q = 1) {
    g.save();
    g.translate(x, y);
    g.scale(s * q, s);
    const p = () => {
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(0, -74);
      g.arc(17, -74, 17, Math.PI, 0);
      g.lineTo(34, -66);
    };
    g.lineCap = "round";
    g.strokeStyle = "#e9c4dc";
    g.lineWidth = 13;
    p();
    g.stroke();
    g.strokeStyle = "#fff";
    g.lineWidth = 11;
    p();
    g.stroke();
    g.lineCap = "butt";
    g.strokeStyle = "#ff5f8d";
    g.setLineDash([9, 10]);
    p();
    g.stroke();
    g.setLineDash([]);
    g.strokeStyle = "rgba(255,255,255,.6)";
    g.lineWidth = 2.4;
    g.translate(-2.5, 0);
    p();
    g.stroke();
    g.restore();
  }
  const R = rng(55), CN = Array.from({ length: 50 }, () => [R(), R(), R(), R()]);
  const bit = (i) => S("sek" + i, 22, 12, (g) => {
    const c = SW[i];
    if (i % 3 === 2) {
      g.fillStyle = c;
      circle(g, 0, 0, 5);
      g.fillStyle = "rgba(120,40,120,.15)";
      oval(g, 1, 2, 4, 2.6);
      g.fillStyle = "rgba(255,255,255,.85)";
      circle(g, -1.6, -1.8, 1.5);
    } else {
      g.fillStyle = c;
      rr(g, -9, -3, 18, 6, 3);
      g.fillStyle = "rgba(120,40,120,.15)";
      rr(g, -8, 0.6, 16, 2.2, 1);
      g.fillStyle = "rgba(255,255,255,.7)";
      rr(g, -6.5, -2, 9, 1.5, 0.7);
    }
  }, 2.4);
  function rain(c, v, i0, i1, k, f) {
    const W = v.X * 2 + 60;
    for (let i = i0; i < i1; i++) {
      const [a, b, d, e] = CN[i], y = (b * 1060 + v.t * (30 + d * 42)) % 1060 - 30;
      let x = (a * W + Math.sin(v.t * 0.7 + i) * 16 - v.cam * f) % W;
      if (x < 0) x += W;
      c.save();
      c.translate(x - W / 2, y);
      c.rotate(v.t * (0.6 + e * 1.3) * (i % 2 ? 1 : -1) + i);
      put(c, bit(i % 7), 0, 0, k * (0.6 + d * 0.6));
      c.restore();
    }
  }
  const popsOf = (w) => w ? [[-1230, 690, 1.3, 1], [-880, 676, 1.75, 0], [-560, 694, 1, 2], [-100, 690, 0.95, 3], [330, 690, 1.05, 1], [905, 676, 1.8, 2], [1210, 694, 1.25, 0], [660, 694, 0.9, 4]] : [[-196, 690, 1.12, 0], [-122, 698, 0.74, 1], [204, 690, 1.05, 2], [-330, 690, 1.2, 3], [330, 690, 1.2, 4]];
  WORLDS[5] = {
    name: "Şeker Diyarı",
    place: "Hayal ülkesi",
    music: 5,
    theme: { ink: "#6a2c58", accent: "#ff5f9e", accent2: "#3fc0ae", paper: "#fff6ef", top: "#ff9ecb", topLight: "#ffd6ea", topDark: "#e06aa6", soil: "#b9744f", soilDark: "#8a4c3a", soilLight: "#e0a372", water: "#8a4a35", light: "255,240,200", dark: false },
    back(ctx, v) {
      const t = v.t, wide = v.X > 480, D = wide ? [-300, 235, 1.12] : [-34, 196, 0.92], RB = wide ? [330, 690, 560] : [30, 640, 268];
      layer(ctx, v, "w5-gok", 0, (g, b) => {
        g.fillStyle = vgrad(g, 0, 1e3, [[0, "#7f86e8"], [0.18, "#a99af2"], [0.36, "#dcaaf0"], [0.5, "#ffbfdf"], [0.62, "#ffd9cf"], [0.74, "#fff0cf"], [1, "#ffd9e6"]]);
        g.fillRect(b.x0, 0, b.x1 - b.x0, 1e3);
        glow(g, D[0], D[1], 430, "255,246,214", 0.75);
        const r = rng(5);
        for (let i = 0; i < 90; i++) {
          const x = lerp(b.x0, b.x1, r()), y = r() * 330, s = 1 + r() * 2.6;
          g.globalAlpha = 0.35 + r() * 0.5;
          g.fillStyle = "#fff";
          if (i % 4) circle(g, x, y, s * 0.6);
          else {
            g.beginPath();
            g.moveTo(x, y - s * 2.6);
            g.quadraticCurveTo(x, y, x + s * 2.6, y);
            g.quadraticCurveTo(x, y, x, y + s * 2.6);
            g.quadraticCurveTo(x, y, x - s * 2.6, y);
            g.quadraticCurveTo(x, y, x, y - s * 2.6);
            g.fill();
          }
        }
        g.globalAlpha = 1;
        const [rx, ry, rr0] = RB, bw = wide ? 17 : 10, cs = ["#ff8fae", "#ffb58a", "#ffe08a", "#a8ecc0", "#9fd0ff", "#c9adff"];
        g.lineWidth = bw + 0.7;
        g.globalAlpha = 0.72;
        cs.forEach((c, i) => {
          g.strokeStyle = c;
          g.beginPath();
          g.arc(rx, ry, rr0 - i * bw, Math.PI, 0);
          g.stroke();
        });
        g.globalAlpha = 0.5;
        g.lineWidth = 2;
        g.strokeStyle = "#fff";
        cs.forEach((c, i) => {
          g.beginPath();
          g.arc(rx, ry, rr0 - i * bw + bw * 0.28, Math.PI, 0);
          g.stroke();
        });
        g.globalAlpha = 1;
      });
      const h = S("hale", 64, 64, (g) => glow(g, 0, 0, 32, "255,248,220", 0.95));
      const fl = (i, k) => S("bulut" + i + k, 300, 170, (g) => floss(g, 0, 22, 68, 90 + i * 7 + k, CP[i]));
      const drift = (i, k, y, s, sp, f, off) => {
        const W = v.X * 2 + 320 * s;
        let x = (off * W + t * sp - v.cam * f) % W;
        if (x < 0) x += W;
        put(ctx, fl(i, k), x - W / 2, y + Math.sin(t * 0.4 + off * 9) * 5, s);
      };
      drift(1, 0, 118, 0.62, 5, 0.05, 0.12);
      drift(0, 1, 330, 0.7, 6, 0.06, 0.86);
      if (wide) {
        drift(2, 0, 90, 0.8, 5, 0.05, 0.5);
        drift(1, 1, 190, 1, 6, 0.06, 0.72);
        drift(0, 0, 330, 0.9, 7, 0.06, 0.3);
        drift(2, 1, 150, 0.7, 5, 0.05, 0.97);
      }
      ctx.save();
      ctx.translate(D[0] - v.cam * 0.03, D[1] + Math.sin(t * 0.8) * 4);
      ctx.rotate(0.05 * Math.sin(t * 0.5) + 0.04);
      ctx.globalAlpha = 0.75;
      put(ctx, h, 0, 0, 5.4 * D[2]);
      ctx.globalAlpha = 1;
      const br = D[2] * (1 + 0.012 * Math.sin(t * 1.3));
      put(ctx, donut(), 0, 0, br);
      ctx.restore();
      for (let i = 0; i < 9; i++) {
        const a = i * 2.4 + t * 0.06;
        ctx.globalAlpha = 0.3 + 0.3 * Math.sin(t * 1.8 + i * 2);
        put(ctx, h, D[0] + Math.cos(a) * 155 * D[2], D[1] + Math.sin(a) * 150 * D[2], 0.14 + 0.1 * (i % 3));
      }
      ctx.globalAlpha = 1;
      layer(ctx, v, "w5-uzak", 0.12, (g, b) => {
        const r = rng(31), z = wide ? 1.02 : 0.72, st = wide ? 215 : 118;
        let i = 0;
        for (let x = b.x0 - 20; x < b.x1 + 80; x += st * (0.75 + r() * 0.5)) cone(g, x, 660, 190 * z, (140 + r() * 80) * z, i++ + 1, 100 + i, 0);
        g.save();
        g.globalCompositeOperation = "source-atop";
        g.fillStyle = vgrad(g, 380, 650, [[0, "rgba(235,185,240,.5)"], [1, "rgba(255,220,225,.92)"]]);
        g.fillRect(b.x0, 200, b.x1 - b.x0, 460);
        g.restore();
      }, 200, 760);
      const pA = t * 0.07 + 0.55, bx = (wide ? 330 : 14) + Math.sin(pA) * (wide ? 380 : 82) - v.cam * 0.14, by = (wide ? 335 : 432) + Math.sin(t * 0.6) * 9, bs = wide ? 1.12 : 0.8;
      const wv = P.clamp(Math.sin(t * 0.55 - 0.8) * 3 + 0.4), up = 0.55 + 0.34 * Math.sin(t * 6);
      ctx.save();
      ctx.translate(bx, by);
      ctx.rotate(0.06 * Math.sin(t * 0.45));
      ctx.scale(bs, bs);
      ctx.globalAlpha = 0.55;
      put(ctx, h, 0, 0, 5.2);
      ctx.globalAlpha = 0.86;
      ctx.save();
      ctx.translate(46, 8);
      ctx.rotate(lerp(2.3, up, wv));
      put(ctx, arm(), 0, -27);
      ctx.restore();
      put(ctx, bear(), 0, 0);
      ctx.restore();
      ctx.globalAlpha = 1;
      const cx = bx * 0.55;
      put(ctx, fl(0, 0), cx - 74 * bs + Math.sin(t * 0.2) * 14, by + 104 * bs, 0.92 * bs);
      put(ctx, fl(1, 1), cx + 96 * bs + bx * 0.3 - Math.sin(t * 0.23) * 14, by + 122 * bs, 0.95 * bs);
      layer(ctx, v, "w5-dag", 0.22, (g, b) => {
        const L = wide ? [[-1290, 330, 330, 3], [-1030, 300, 250, 1], [-720, 400, 390, 0], [-60, 280, 215, 4], [760, 270, 200, 2], [1010, 410, 380, 0], [1330, 300, 280, 1]] : [[-280, 170, 200, 3], [-172, 176, 206, 0], [206, 160, 184, 1], [320, 170, 200, 2]];
        for (const [x, w, hh, f] of L) cone(g, x, 680, w, hh, f, x + 2e3 | 0, 0.1);
        g.fillStyle = vgrad(g, 540, 700, [[0, "rgba(255,226,232,0)"], [1, "rgba(255,226,232,.95)"]]);
        g.fillRect(b.x0, 540, b.x1 - b.x0, 260);
      }, 130, 800);
      const RV = wide ? [170, 592] : [48, 594];
      layer(ctx, v, "w5-tepe", 0.36, (g, b) => {
        const w1 = wave(51, 20, 100), w2 = wave(52, 16, 130), r = rng(17), y1 = (x) => 606 + w1(x), y2 = (x) => 640 + w2(x);
        hills(g, b.x0, b.x1, y1, vgrad(g, 580, 720, [[0, "#a9ebd0"], [1, "#d8f7dc"]]));
        for (let x = b.x0; x < b.x1; x += 34 + r() * 40) {
          const c = [["#ff9cc4", "#e8659f"], ["#ffe08a", "#f5b04e"], ["#b7a0ff", "#8a74e0"], ["#9be8d8", "#53bfae"]][r() * 4 | 0];
          gumdrop(g, x, y1(x) + 5, 0.45 + r() * 0.5, c[0], c[1]);
        }
        const hs = wide ? [[-420, 1.05, "#ffc4dc"], [-300, 0.8, "#c9e8ff"], [430, 1.1, "#ffd9ea"], [560, 0.85, "#d9ccff"], [-1080, 1, "#c9f3e2"], [1180, 0.95, "#ffc4dc"]] : [[-62, 0.66, "#ffc4dc"], [142, 0.74, "#d9ccff"], [-262, 0.7, "#c9f3e2"], [280, 0.7, "#ffc4dc"]];
        hs.forEach(([x, s, c], i) => house(g, x, y1(x) + 14, s, c, 60 + i));
        const [px, py] = RV, sc = wide ? 1.5 : 0.8, ex = -200 * sc;
        const choc = vgrad(g, 585, 720, [[0, "#c98a68"], [0.45, "#ad6b52"], [0.8, "#b57a68"], [1, "#c08a7c"]]);
        const bank = (o, fill) => {
          g.fillStyle = fill;
          g.beginPath();
          for (let i = 0; i <= 40; i++) {
            const p = i / 40;
            g.lineTo(px + Math.sin(p * 5.4) * 40 * sc * (0.25 + p) - (4 + p * p * 46) * sc - o, lerp(py, 662, p));
          }
          g.lineTo(px + ex, 700);
          g.lineTo(px - ex, 700);
          for (let i = 40; i >= 0; i--) {
            const p = i / 40;
            g.lineTo(px + Math.sin(p * 5.4) * 40 * sc * (0.25 + p) + (4 + p * p * 46) * sc + o, lerp(py, 662, p));
          }
          g.fill();
          g.beginPath();
          g.moveTo(b.x0, 1e3);
          for (let x = b.x0; x <= b.x1 + 8; x += 8) g.lineTo(x, y2(x) + 6 - o);
          g.lineTo(b.x1, 1e3);
          g.fill();
        };
        bank(5, "#fff4ea");
        bank(0, choc);
        g.lineCap = "round";
        for (let i = 0; i < (b.x1 - b.x0) / 26; i++) {
          const x = lerp(b.x0, b.x1, r()), y = y2(x) + 14 + r() * 50;
          g.strokeStyle = r() < 0.6 ? "rgba(226,156,112,.5)" : "rgba(255,226,200,.45)";
          g.lineWidth = 1.4 + r() * 2;
          g.beginPath();
          g.moveTo(x, y);
          g.quadraticCurveTo(x + 14, y - 4, x + 26 + r() * 26, y);
          g.stroke();
        }
        g.fillStyle = vgrad(g, 660, 900, [[0, "rgba(255,224,232,0)"], [1, "rgba(255,224,234,.82)"]]);
        g.fillRect(b.x0, 660, b.x1 - b.x0, 340);
      }, 380, 1e3);
      const mm = S("mars", 50, 36, (g) => {
        g.fillStyle = "rgba(60,20,20,.3)";
        oval(g, 0, 11, 20, 5);
        g.fillStyle = "#e8bfd6";
        rr(g, -16, -10, 32, 22, 9);
        g.fillStyle = vgrad(g, -12, 10, [[0, "#fff"], [1, "#ffdceb"]]);
        rr(g, -16, -12, 32, 21, 9);
        g.fillStyle = "#fff";
        oval(g, 0, -8, 12, 3.6);
      });
      for (let i = 0, n = wide ? 12 : 4; i < n; i++) {
        const W = v.X * 2 + 80, x = (((i + 0.4) / n * W + t * 9 - v.cam * 0.36) % W + W) % W - W / 2;
        ctx.save();
        ctx.translate(x, 668 + 9 * Math.sin(i * 2.6) + 2 * Math.sin(t * 1.4 + i));
        ctx.rotate(0.1 * Math.sin(t + i * 2));
        if (i % 2) put(ctx, mm, 0, 0, 0.6 + 0.2 * (i % 3));
        else {
          ctx.globalAlpha = 0.3 + 0.25 * Math.sin(t * 1.3 + i);
          ctx.fillStyle = "#ffe6d0";
          oval(ctx, 0, 0, 26, 2);
        }
        ctx.restore();
      }
      layer(ctx, v, "w5-yakin", 0.5, (g, b) => {
        const w = wave(57, 12, 110), hy = (x) => 694 + w(x);
        for (const [x, y, s] of popsOf(wide)) stick(g, x, y + 10, s);
        for (const [x, s, q] of wide ? [[-760, 1.1, 1], [-700, 0.85, -1], [520, 1, 1], [1050, 1.1, -1], [-330, 0.8, 1]] : [[118, 0.74, 1], [-262, 0.9, 1], [270, 0.9, -1]]) cane(g, x, hy(x) + 6, s, q);
        hills(g, b.x0, b.x1, hy, vgrad(g, 680, 1e3, [[0, "#ffa9cf"], [0.2, "#ffc3dc"], [1, "#f7b4d8"]]));
        g.strokeStyle = "rgba(255,255,255,.7)";
        g.lineWidth = 4;
        g.beginPath();
        for (let x = b.x0; x < b.x1; x += 8) g.lineTo(x, hy(x) + 3);
        g.stroke();
        const r = rng(71);
        for (let i = 0; i < b.x1 * 0.4; i++) {
          const x = lerp(b.x0, b.x1, r());
          g.save();
          g.translate(x, hy(x) + 14 + r() * 110);
          g.rotate(r() * 3);
          g.globalAlpha = 0.5;
          g.fillStyle = SW[r() * 7 | 0];
          rr(g, -4, -1.5, 8, 3, 1.5);
          g.restore();
        }
        for (let x = b.x0; x < b.x1; x += 60 + r() * 90) {
          const c = [["#ffe08a", "#f5b04e"], ["#b7a0ff", "#8a74e0"], ["#9be8d8", "#53bfae"], ["#ff9cc4", "#e8659f"]][r() * 4 | 0];
          gumdrop(g, x, hy(x) + 9, 0.6 + r() * 0.5, c[0], c[1]);
        }
      }, 400, 1e3);
      for (const [x, y, s, i] of popsOf(wide)) {
        const X = x - v.cam * 0.5, Y = y - 138 * s + 10;
        if (Math.abs(X) > v.X + 100 * s) continue;
        ctx.save();
        ctx.translate(X, Y);
        ctx.rotate(t * 0.25 * (i % 2 ? 1 : -1));
        put(ctx, pop(i), 0, 0, s);
        ctx.restore();
        put(ctx, gloss(), X, Y, s);
      }
      layer(ctx, v, "w5-sis", 0, (g, b) => {
        g.fillStyle = vgrad(g, 620, 1e3, [[0, "rgba(255,232,236,0)"], [0.35, "rgba(255,226,236,.4)"], [1, "rgba(255,206,228,.75)"]]);
        g.fillRect(b.x0, 620, b.x1 - b.x0, 380);
      }, 620, 1e3);
      rain(ctx, v, 0, wide ? 34 : 20, 0.95, 0.3);
    },
    front(ctx, v) {
      rain(ctx, v, 36, v.X > 480 ? 48 : 43, 1.45, 0.9);
    }
  };
})();
