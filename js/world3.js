(() => {
  const { TAU, lerp, clamp, rng, vgrad, glow, circle, oval, rr, heart, wave, hills } = P;
  const S = { h: 0, dpr: 1, X: 0, cam: 0 };
  const spr = (c, v, id, hw, y0, y1, f, s = 1) => {
    S.h = v.h * s;
    S.dpr = v.dpr;
    S.X = hw;
    P.layer(c, S, "w3-" + id, 0, f, y0, y1);
  };
  const smooth = (a, b, x) => {
    x = clamp((x - a) / (b - a));
    return x * x * (3 - 2 * x);
  };
  const mix = (a, b, k) => {
    const p = (s) => s[0] === "#" ? [1, 3, 5].map((i) => parseInt(s.substr(i, 2), 16)) : s.match(/\d+/g).map(Number), x = p(a), y = p(b);
    return `rgb(${x.map((n, i) => lerp(n, y[i], k) | 0)})`;
  };
  function water(g, { x0, x1 }) {
    const W = x1 - x0, r = rng(7);
    g.fillStyle = vgrad(g, 0, 1e3, [[0, "#a6f5e2"], [0.07, "#5fdcd4"], [0.22, "#26a9c4"], [0.42, "#1b74b0"], [0.62, "#1d4a90"], [0.8, "#1a2f6e"], [1, "#131d4e"]]);
    g.fillRect(x0, 0, W, 1e3);
    glow(g, 0, -40, 620, "225,255,235", 0.75);
    for (let i = 0; i < W * 0.22; i++) {
      const y = r() ** 1.8 * 90;
      g.fillStyle = `rgba(245,255,240,${(0.5 - y / 200) * r()})`;
      oval(g, x0 + r() * W, y, 10 + r() * 46, 1 + r() * 3.2);
    }
    for (let i = 0; i < W / 62; i++) {
      const x = x0 + r() * W, w = 14 + r() * 46, l = 380 + r() * 380, k = x * 0.28;
      g.fillStyle = vgrad(g, 0, l, [[0, `rgba(225,255,235,${0.1 + r() * 0.13})`], [1, "rgba(160,240,240,0)"]]);
      g.beginPath();
      g.moveTo(x, 0);
      g.lineTo(x + w, 0);
      g.lineTo(x + w * 2.4 + k, l);
      g.lineTo(x - w + k, l);
      g.fill();
    }
  }
  function far(g, { x0, x1 }) {
    const r = rng(31), w = wave(4, 44, 150), y = (x) => 640 + w(x) - 90 * smooth(140, 560, Math.abs(x)), c = vgrad(g, 380, 760, [[0, "#2585b5"], [0.5, "#1f609e"], [1, "#1f4588"]]);
    g.fillStyle = c;
    const col = (x, h, b) => {
      const y0 = y(x) + 20;
      rr(g, x - 11, y0 - h, 22, h, 3);
      rr(g, x - 17, y0 - h - 6, 34, 9, 3);
      g.fillStyle = "rgba(150,235,235,.2)";
      for (let i = -7; i < 8; i += 5) g.fillRect(x + i, y0 - h + 6, 1.6, h - 10);
      g.fillStyle = c;
      if (b) {
        g.save();
        g.translate(x, y0 - h - 8);
        g.rotate(b);
        rr(g, -16, -14, 60, 14, 3);
        g.restore();
      }
    };
    for (const s of [-1, 1]) for (const [x, h, b] of [[190, 120, 0], [430, 190, 0], [500, 200, 0], [570, 170, 0.12], [660, 90, 0], [980, 180, 0], [1060, 210, 0], [1140, 150, -0.2]]) if (s < 0 || x > 200) col(s * x + (s < 0 ? -30 : 0), h, b);
    for (const x of [465, -495, 1020, -1050]) {
      const yy = y(x) - 186;
      rr(g, x - 62, yy, 124, 15, 3);
      g.beginPath();
      g.moveTo(x - 66, yy);
      g.lineTo(x, yy - 34);
      g.lineTo(x + 66, yy);
      g.fill();
    }
    for (const [x, s] of [[790, 1], [-800, 1.2], [1330, 1.2], [-1370, 1]]) {
      const b = y(x) + 40;
      g.beginPath();
      g.moveTo(x - 130 * s, b);
      g.bezierCurveTo(x - 120 * s, b - 270 * s, x + 110 * s, b - 300 * s, x + 135 * s, b);
      g.lineTo(x + 62 * s, b);
      g.bezierCurveTo(x + 50 * s, b - 170 * s, x - 60 * s, b - 160 * s, x - 62 * s, b);
      g.fill();
    }
    hills(g, x0, x1, y, c);
    for (let x = x0; x < x1; x += 4 + r() * 9) {
      const h = 16 + r() * 60 * (0.5 + 0.5 * Math.sin(x / 47)), b = y(x) + 8, q = 4 + (r() - 0.5) * 16, w2 = 2 + r() * 2.5;
      g.fillStyle = r() > 0.5 ? "#2f86b6" : "#2972a8";
      g.beginPath();
      g.moveTo(x - w2, b);
      g.quadraticCurveTo(x - q * 0.6, b - h * 0.6, x + q, b - h);
      g.quadraticCurveTo(x - q * 0.6 + w2 * 2, b - h * 0.5, x + w2, b);
      g.fill();
    }
    g.fillStyle = vgrad(g, 560, 800, [[0, "rgba(38,120,180,0)"], [1, "rgba(26,60,125,.9)"]]);
    g.fillRect(x0, 560, x1 - x0, 440);
  }
  const PAL = ["#ff7f8e", "#ff9d6b", "#ffc860", "#e277c4", "#a987f0", "#5fd6c4", "#ff6fa3"];
  function dal(g, x, y, a, l, w, n, r, T) {
    const x2 = x + Math.cos(a) * l, y2 = y + Math.sin(a) * l;
    T.push([x, y, x + Math.cos(a + 0.3) * l * 0.5, y + Math.sin(a + 0.3) * l * 0.5, x2, y2, w]);
    if (n) {
      const k = r() > 0.6 ? 3 : 2;
      for (let i = 0; i < k; i++) dal(g, x2, y2, a + (i - (k - 1) / 2) * (0.7 + r() * 0.3) + (r() - 0.5) * 0.3, l * (0.68 + r() * 0.16), w * 0.74, n - 1, r, T);
    }
  }
  function mercan(g, x, y, s, ty, col, hz, r) {
    const H = "#2a63a5", c = mix(col, H, hz), d = mix(mix(col, "#5a2a8a", 0.5), H, hz), l = mix(mix(col, "#ffffff", 0.55), H, hz);
    g.lineCap = g.lineJoin = "round";
    if (ty === 0) {
      const T = [];
      dal(g, x, y, -Math.PI / 2 + (r() - 0.5) * 0.3, s * 0.36, s * 0.13, 4, r, T);
      for (const [cc, dx, k] of [[d, 1.6, 1.12], [c, 0, 1], [l, -1.4, 0.3]]) {
        g.strokeStyle = cc;
        for (const q of T) {
          g.lineWidth = Math.max(1, q[6] * k);
          g.beginPath();
          g.moveTo(q[0] + dx, q[1]);
          g.quadraticCurveTo(q[2] + dx, q[3], q[4] + dx, q[5]);
          g.stroke();
        }
      }
    } else if (ty === 1) {
      for (let i = 0; i < 5; i++) {
        const a = x + (i - 2) * s * 0.2, h = s * (0.45 + r() * 0.5), w = s * 0.15, q = g.createLinearGradient(a - w / 2, 0, a + w / 2, 0);
        q.addColorStop(0, l);
        q.addColorStop(0.4, c);
        q.addColorStop(1, d);
        g.fillStyle = q;
        rr(g, a - w / 2, y - h, w, h + 8, w / 2);
        g.fillStyle = d;
        oval(g, a, y - h + w * 0.26, w * 0.4, w * 0.22);
        g.fillStyle = l;
        g.globalAlpha = 0.7;
        oval(g, a, y - h + w * 0.12, w * 0.34, 1.2);
        g.globalAlpha = 1;
      }
    } else if (ty === 2) {
      const q = g.createRadialGradient(x - s * 0.15, y - s * 0.4, 2, x, y, s * 0.62);
      q.addColorStop(0, l);
      q.addColorStop(0.4, c);
      q.addColorStop(1, d);
      g.fillStyle = q;
      g.beginPath();
      g.ellipse(x, y + 6, s * 0.52, s * 0.5, 0, Math.PI, TAU);
      g.fill();
      g.strokeStyle = d;
      g.globalAlpha = 0.5;
      g.lineWidth = 1.8;
      for (let i = 0; i < 7; i++) {
        const a = x - s * 0.4 + i * s * 0.133;
        g.beginPath();
        for (let j = 0; j < 9; j++) {
          const yy = y - j * s * 0.055, hw = Math.sqrt(Math.max(0, 1 - (j * 0.11) ** 2));
          g.lineTo(x + (a - x) * hw + Math.sin(j * 2 + i) * 3, yy);
        }
        g.stroke();
      }
      g.globalAlpha = 1;
    } else if (ty === 3) {
      g.fillStyle = vgrad(g, y - s, y, [[0, c], [1, d]]);
      g.globalAlpha = 0.88;
      g.beginPath();
      g.moveTo(x, y + 4);
      for (let i = 0; i <= 14; i++) {
        const a = -Math.PI * (0.1 + 0.8 * i / 14);
        g.lineTo(x - Math.cos(a) * s * 0.62 * (1 + 0.07 * (i % 2)), y - 6 + Math.sin(a) * s * 0.85 * (1 + 0.07 * (i % 2)));
      }
      g.fill();
      g.globalAlpha = 1;
      g.strokeStyle = l;
      g.lineWidth = 1.1;
      g.globalAlpha = 0.65;
      g.beginPath();
      for (let i = 1; i < 14; i++) {
        const a = -Math.PI * (0.1 + 0.8 * i / 14);
        g.moveTo(x, y);
        g.lineTo(x - Math.cos(a) * s * 0.56, y - 6 + Math.sin(a) * s * 0.78);
      }
      for (const k of [0.3, 0.5, 0.68]) {
        g.moveTo(x - s * k * 0.8, y - s * k * 0.42);
        g.quadraticCurveTo(x, y - s * k * 1.5, x + s * k * 0.8, y - s * k * 0.42);
      }
      g.stroke();
      g.globalAlpha = 1;
    } else {
      g.strokeStyle = d;
      for (let p = 0; p < 2; p++) {
        g.strokeStyle = p ? c : d;
        g.lineWidth = s * 0.075;
        for (let i = 0; i < 11; i++) {
          const a = -Math.PI * (0.08 + 0.84 * i / 10), b = x + Math.cos(a) * s * 0.5, e = y + Math.sin(a) * s * (0.5 + p * 0.1);
          g.beginPath();
          g.moveTo(x + Math.cos(a) * s * 0.1, y);
          g.quadraticCurveTo(x + Math.cos(a) * s * 0.2, e, b, e);
          g.stroke();
          if (p) {
            g.fillStyle = l;
            circle(g, b, e, s * 0.055);
          }
        }
      }
    }
  }
  function reef(g, { x0, x1 }, sd, y, hz, size, step, stops) {
    const r = rng(sd);
    g.fillStyle = vgrad(g, 500, 1e3, stops);
    for (let x = x0; x < x1; x += step * (0.6 + r() * 0.8)) {
      const e = 0.6 + 0.4 * smooth(40, 260, Math.abs(x));
      mercan(g, x, y(x) + 10, size * e * (0.6 + r() * 0.75), r() * 5 | 0, PAL[r() * 7 | 0], hz + r() * 0.12, r);
    }
    hills(g, x0, x1, y, vgrad(g, 520, 1e3, stops));
    g.strokeStyle = `rgba(170,215,255,${0.34 - hz * 0.3})`;
    g.lineWidth = 2.4;
    g.beginPath();
    for (let x = x0; x <= x1; x += 6) g.lineTo(x, y(x) + 1);
    g.stroke();
    for (let i = 0; i < (x1 - x0) / 14; i++) {
      const x = x0 + r() * (x1 - x0);
      g.fillStyle = `rgba(180,215,255,${0.05 + r() * 0.09})`;
      oval(g, x, y(x) + 16 + r() * 90, 14 + r() * 30, 1.5 + r() * 1.5);
    }
    for (let x = x0; x < x1; x += step * 0.5 * (0.6 + r())) mercan(g, x, y(x) + 14 + r() * 16, size * (0.25 + r() * 0.3), [1, 2, 4, 0][r() * 4 | 0], PAL[r() * 7 | 0], hz + 0.08, r);
  }
  const midY = /* @__PURE__ */ ((w) => (x) => 668 + w(x) - 82 * smooth(110, 330, Math.abs(x)))(wave(9, 24, 110));
  const nearY = /* @__PURE__ */ ((w) => (x) => 800 + w(x) - 90 * smooth(150, 420, Math.abs(x)))(wave(17, 26, 130));
  const mid = (g, b) => {
    reef(g, b, 52, midY, 0.2, 96, 40, [[0, "#6a5fae"], [0.25, "#3f4c96"], [0.6, "#22347a"], [1, "#151f55"]]);
    g.fillStyle = vgrad(g, 620, 860, [[0, "rgba(28,56,120,0)"], [1, "rgba(22,36,92,.92)"]]);
    g.fillRect(b.x0, 620, b.x1 - b.x0, 380);
  };
  const near = (g, b) => {
    reef(g, b, 77, nearY, 0.72, 90, 52, [[0, "#2c3f86"], [0.5, "#1b2a66"], [1, "#101844"]]);
    g.fillStyle = vgrad(g, 700, 1e3, [[0, "rgba(20,30,82,0)"], [0.5, "rgba(18,27,74,.72)"], [1, "#111a48"]]);
    g.fillRect(b.x0, 660, b.x1 - b.x0, 340);
  };
  const U = (x) => clamp((x + 35) / 205), up = (x) => -34 * U(x) ** 2;
  const top = (x) => x < -35 ? -94 * Math.pow(Math.max(0, 1 - Math.pow((-35 - x) / 152, 2.5)), 1 / 2.3) : lerp(-94, -13, smooth(0, 1, U(x))) + up(x);
  const bot = (x) => x < -35 ? 100 * Math.pow(Math.max(0, 1 - Math.pow((-35 - x) / 152, 2.6)), 1 / 2.2) : lerp(100, 13, smooth(0, 0.96, U(x))) + up(x);
  const govde = (g) => {
    g.beginPath();
    for (let i = 0; i <= 60; i++) g.lineTo(-187 + 152 * (1 - Math.cos(i / 60 * Math.PI / 2)), top(-187 + 152 * (1 - Math.cos(i / 60 * Math.PI / 2))));
    for (let x = -31; x <= 170; x += 4) g.lineTo(x, top(x));
    for (let x = 170; x >= -35; x -= 4) g.lineTo(x, bot(x));
    for (let i = 60; i >= 0; i--) {
      const x = -187 + 152 * (1 - Math.cos(i / 60 * Math.PI / 2));
      g.lineTo(x, bot(x));
    }
    g.closePath();
  };
  function ev(g, x, y, w, h, a, b, ro) {
    const q = g.createLinearGradient(x - w / 2, 0, x + w / 2, 0);
    q.addColorStop(0, a);
    q.addColorStop(1, b);
    g.fillStyle = q;
    g.fillRect(x - w / 2, y - h, w, h + 6);
    g.fillStyle = vgrad(g, y - h - w * 0.7, y - h, [[0, mix(ro, "#ffffff", 0.25)], [1, mix(ro, "#5a2a6a", 0.3)]]);
    g.beginPath();
    g.moveTo(x - w / 2 - 4, y - h + 1.5);
    g.quadraticCurveTo(x - w * 0.16, y - h - w * 0.3, x, y - h - w * 0.78);
    g.quadraticCurveTo(x + w * 0.16, y - h - w * 0.3, x + w / 2 + 4, y - h + 1.5);
    g.fill();
    g.fillStyle = "#7a4a6a";
    rr(g, x - 3, y - 11, 6.4, 13, 3);
    g.fillStyle = "#ffe28a";
    rr(g, x - w * 0.36, y - h + 5, 5.6, 7, 2.4);
    rr(g, x + w * 0.36 - 5.6, y - h + 5, 5.6, 7, 2.4);
    if (h > 27) {
      rr(g, x - 2.8, y - h + 4, 5.6, 7, 2.6);
    }
    circle(g, x, y - h - w * 0.26, 2.2);
    glow(g, x, y - h + 9, 22, "255,220,130", 0.45);
  }
  const FX = 44;
  function koy(g) {
    const r = rng(3), Y = (x) => top(x) + 3;
    g.fillStyle = vgrad(g, -122, -62, [[0, "#a9e58a"], [0.5, "#4fb98a"], [1, "#2a8a8a"]]);
    g.beginPath();
    g.moveTo(-128, Y(-128) + 8);
    for (let x = -128; x <= 100; x += 4) g.lineTo(x, Y(x) - 9 * Math.sin((x + 128) / 228 * Math.PI) ** 0.5 - 2.4 * Math.sin(x * 0.11) ** 2);
    for (let x = 100; x >= -128; x -= 4) g.lineTo(x, Y(x) + 5 + 9 * Math.abs(Math.sin(x * 0.13)) * Math.sin((x + 128) / 228 * Math.PI));
    g.fill();
    const G = (x) => Y(x) - 6 * Math.sin((x + 128) / 228 * Math.PI) ** 0.5;
    const agac = (x, s, a, b2) => {
      g.fillStyle = "#7d5a6a";
      g.fillRect(x - 1.6, G(x) - s * 1.1, 3.2, s * 1.2);
      for (let i = 0; i < 16; i++) {
        const q2 = r() * TAU, d = Math.sqrt(r()) * s * 0.62;
        g.fillStyle = Math.sin(q2) < 0 ? b2 : a;
        circle(g, x + Math.cos(q2) * d, G(x) - s * 1.45 + Math.sin(q2) * d, s * 0.32);
      }
    };
    agac(-112, 13, "#3f9f86", "#a4e79a");
    agac(18, 19, "#d8628f", "#ffb3c8");
    agac(-52, 21, "#36957f", "#9be39a");
    ev(g, -34, G(-34), 26, 36, "#fff0d4", "#dba98f", "#ef6f74");
    ev(g, -82, G(-82), 27, 25, "#ffe3cf", "#d79a9a", "#8c7ae0");
    ev(g, -4, G(-4), 24, 25, "#ffd3b5", "#cf8b92", "#3fb0b4");
    ev(g, 84, G(84) + 1, 21, 20, "#fff0d4", "#cf9d98", "#f09a55");
    ev(g, -58, G(-58) + 3, 22, 20, "#d9f2ea", "#8fb6c4", "#f2a24e");
    const b = G(FX) + 3, t = b - 86;
    g.fillStyle = "#8f86b8";
    g.beginPath();
    g.ellipse(FX, b + 2, 21, 8, 0, Math.PI, TAU);
    g.fill();
    g.save();
    g.beginPath();
    g.moveTo(FX - 13, b);
    g.lineTo(FX - 8.5, t);
    g.lineTo(FX + 8.5, t);
    g.lineTo(FX + 13, b);
    g.closePath();
    g.clip();
    g.fillStyle = "#fff5e4";
    g.fillRect(FX - 15, t, 30, 90);
    g.fillStyle = "#f2646f";
    for (let i = 0; i < 3; i++) {
      g.save();
      g.translate(FX, t + 13 + i * 29);
      g.transform(1, -0.14, 0, 1, 0, 0);
      g.fillRect(-16, 0, 32, 14);
      g.restore();
    }
    const q = g.createLinearGradient(FX - 12, 0, FX + 12, 0);
    q.addColorStop(0, "rgba(255,255,255,.35)");
    q.addColorStop(0.45, "rgba(255,255,255,0)");
    q.addColorStop(1, "rgba(70,40,110,.42)");
    g.fillStyle = q;
    g.fillRect(FX - 15, t, 30, 90);
    g.restore();
    g.fillStyle = "#ffdf86";
    rr(g, FX - 2.6, t + 32, 5.2, 8, 2.5);
    rr(g, FX - 2.6, t + 60, 5.2, 8, 2.5);
    g.fillStyle = "#5a4a8a";
    rr(g, FX - 13, t - 4, 26, 5, 2);
    g.fillStyle = "#fff6c8";
    rr(g, FX - 7, t - 18, 14, 15, 2);
    g.fillStyle = "#5a4a8a";
    g.fillRect(FX - 0.8, t - 18, 1.6, 14);
    g.fillStyle = "#f2646f";
    g.beginPath();
    g.moveTo(FX - 11, t - 17);
    g.quadraticCurveTo(FX, t - 38, FX + 11, t - 17);
    g.fill();
    circle(g, FX, t - 29, 2.6);
    g.strokeStyle = "rgba(80,60,120,.7)";
    g.lineWidth = 1;
    const P2 = [[-108, G(-108) - 22], [-82, G(-82) - 47], [-34, G(-34) - 57], [FX, t + 6], [84, G(84) - 38]];
    for (let i = 0; i < 4; i++) {
      const [a, c] = P2[i], [d, e] = P2[i + 1];
      g.beginPath();
      g.moveTo(a, c);
      g.quadraticCurveTo((a + d) / 2, (c + e) / 2 + 13, d, e);
      g.stroke();
      for (let k = 0.14; k < 1; k += 0.18) {
        const m = 1 - k;
        g.fillStyle = ["#ffe89a", "#ffb0c0", "#a8f5e0"][(k * 11 | 0) % 3];
        circle(g, m * m * a + 2 * m * k * (a + d) / 2 + k * k * d, m * m * c + 2 * m * k * ((c + e) / 2 + 13) + k * k * e + 1.6, 2);
      }
    }
    for (let i = 0; i < 26; i++) {
      const x = -120 + r() * 214;
      g.fillStyle = ["#fff3b0", "#ffb3cc", "#ffffff"][r() * 3 | 0];
      circle(g, x, G(x) + 4 + r() * 5, 1.4);
    }
  }
  function balina(g) {
    koy(g);
    const r = rng(13);
    govde(g);
    g.save();
    g.clip();
    g.fillStyle = vgrad(g, -100, 104, [[0, "#6cc4e8"], [0.3, "#3f8fd4"], [0.7, "#3568b8"], [1, "#2c4a96"]]);
    g.fillRect(-190, -130, 370, 240);
    glow(g, -70, -90, 190, "190,250,245", 0.5);
    const kar = () => {
      g.beginPath();
      g.moveTo(-192, 34);
      g.bezierCurveTo(-150, 58, -100, 52, -60, 48);
      g.bezierCurveTo(10, 44, 80, 34, 150, -8);
      g.lineTo(150, 120);
      g.lineTo(-192, 120);
      g.closePath();
    };
    kar();
    g.fillStyle = vgrad(g, 30, 104, [[0, "#f4fff6"], [0.6, "#c3e6ee"], [1, "#86aede"]]);
    g.fill();
    g.save();
    g.clip();
    g.strokeStyle = "rgba(80,130,190,.45)";
    g.lineWidth = 2;
    for (let i = 0; i < 7; i++) {
      g.beginPath();
      g.moveTo(-190, 50 + i * 9);
      g.bezierCurveTo(-130, 68 + i * 9, -40, 62 + i * 8, 40 - i * 6, 40 + i * 7);
      g.stroke();
    }
    g.restore();
    for (let i = 0; i < 46; i++) {
      const x = -150 + r() * 300, y = top(x) + 8 + r() * 44;
      g.fillStyle = `rgba(215,255,250,${0.12 + r() * 0.3})`;
      circle(g, x, y, 1 + r() * 3.4);
    }
    g.fillStyle = vgrad(g, 40, 104, [[0, "rgba(30,40,110,0)"], [1, "rgba(30,40,110,.38)"]]);
    g.fillRect(-190, 40, 370, 70);
    g.restore();
    g.strokeStyle = "rgba(210,255,248,.8)";
    g.lineWidth = 3;
    g.lineCap = "round";
    g.beginPath();
    for (let x = -181; x < -124; x += 3) g.lineTo(x, top(x) + 1.6);
    g.stroke();
    g.beginPath();
    for (let x = 100; x < 160; x += 4) g.lineTo(x, top(x) + 1.6);
    g.stroke();
    koy(g);
    g.fillStyle = "rgba(255,135,150,.5)";
    oval(g, -96, 30, 17, 10);
    g.strokeStyle = "#223a78";
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(-183, 24);
    g.bezierCurveTo(-164, 50, -126, 50, -112, 25);
    g.stroke();
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(-119, 22);
    g.quadraticCurveTo(-111, 21, -106, 27);
    g.stroke();
    g.fillStyle = "rgba(200,245,250,.35)";
    oval(g, -121, -2, 21, 22);
    g.fillStyle = "#1c2a5e";
    oval(g, -122, -1, 14, 16);
    g.fillStyle = vgrad(g, 0, 15, [[0, "rgba(90,150,230,0)"], [1, "#6fb4f0"]]);
    oval(g, -122, 3, 10.5, 10.5);
    g.fillStyle = "#fff";
    circle(g, -127, -8, 5.4);
    circle(g, -117, 5, 2.4);
    g.strokeStyle = "#223a78";
    g.lineWidth = 2.4;
    g.beginPath();
    g.moveTo(-137, -22);
    g.quadraticCurveTo(-124, -31, -110, -23);
    g.stroke();
  }
  function kuyruk(g) {
    g.fillStyle = vgrad(g, -71, 133, [[0, "#6cc4e8"], [0.3, "#3f8fd4"], [0.7, "#3568b8"], [1, "#2c4a96"]]);
    g.beginPath();
    g.moveTo(-22, -10);
    g.bezierCurveTo(6, -14, 12, -30, 2, -54);
    g.bezierCurveTo(-2, -72, 8, -80, 22, -70);
    g.bezierCurveTo(38, -58, 40, -44, 42, -34);
    g.bezierCurveTo(56, -42, 78, -38, 82, -22);
    g.bezierCurveTo(84, -10, 74, -6, 60, -8);
    g.bezierCurveTo(36, -10, 22, 10, -20, 17);
    g.closePath();
    g.fill();
    g.strokeStyle = "rgba(215,255,248,.75)";
    g.lineWidth = 2.6;
    g.lineCap = "round";
    g.beginPath();
    g.moveTo(5, -70);
    g.quadraticCurveTo(14, -77, 24, -67);
    g.quadraticCurveTo(38, -54, 41, -34);
    g.quadraticCurveTo(62, -42, 77, -30);
    g.stroke();
    g.strokeStyle = "rgba(30,60,130,.28)";
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(8, -12);
    g.quadraticCurveTo(24, -28, 20, -54);
    g.moveTo(14, -9);
    g.quadraticCurveTo(34, -26, 62, -22);
    g.stroke();
  }
  function yuzgec(g) {
    g.save();
    g.translate(4, 6);
    g.fillStyle = "rgba(25,45,110,.28)";
    const p = () => {
      g.beginPath();
      g.moveTo(-22, -6);
      g.bezierCurveTo(-18, 30, 8, 72, 44, 84);
      g.bezierCurveTo(60, 86, 58, 68, 50, 54);
      g.bezierCurveTo(38, 32, 28, 12, 20, -8);
      g.closePath();
      g.fill();
    };
    p();
    g.restore();
    g.fillStyle = vgrad(g, -10, 84, [[0, "#3b7cc8"], [0.6, "#4b9bdb"], [1, "#8fdcee"]]);
    p();
    g.strokeStyle = "rgba(215,255,248,.6)";
    g.lineWidth = 2.4;
    g.lineCap = "round";
    g.beginPath();
    g.moveTo(-18, 10);
    g.bezierCurveTo(-8, 42, 14, 70, 42, 81);
    g.stroke();
  }
  function denizana(g, c) {
    glow(g, 0, -6, 62, c, 0.55);
    g.fillStyle = vgrad(g, -34, 12, [[0, "rgba(255,255,255,.95)"], [0.4, `rgba(${c},.85)`], [1, `rgba(${c},.45)`]]);
    g.beginPath();
    g.moveTo(-30, 6);
    g.bezierCurveTo(-32, -44, 32, -44, 30, 6);
    for (let i = 0; i < 5; i++) g.quadraticCurveTo(24 - i * 12, 14, 18 - i * 12, 6);
    g.fill();
    g.fillStyle = "rgba(255,255,255,.55)";
    oval(g, -11, -18, 8, 5, -0.5);
    g.fillStyle = "rgba(255,255,255,.4)";
    for (const [x, y] of [[8, -16], [16, -8], [2, -8], [-14, -5]]) circle(g, x, y, 2);
    g.fillStyle = "rgba(70,45,120,.75)";
    circle(g, -8, -2, 2.3);
    circle(g, 8, -2, 2.3);
    g.strokeStyle = "rgba(70,45,120,.75)";
    g.lineWidth = 1.6;
    g.lineCap = "round";
    g.beginPath();
    g.arc(0, -1, 3.4, 0.3, 2.84);
    g.stroke();
  }
  const JR = ["255,170,215", "190,170,255", "150,245,235"], JS = ["rgba(255,190,225,.6)", "rgba(205,190,255,.6)", "rgba(170,250,240,.55)"];
  const JEL = [[-176, 548, 0.72, 0], [184, 505, 0.6, 1], [-190, 175, 0.5, 2], [-430, 330, 1.25, 1], [470, 420, 1.15, 0], [700, 220, 0.9, 2], [-720, 470, 1, 0], [-900, 220, 1.1, 2], [930, 400, 1.3, 1], [-560, 150, 0.6, 0]];
  const R = (() => {
    const r = rng(8);
    return Array.from({ length: 40 }, () => [r(), r(), r(), r()]);
  })();
  const isin = (g) => {
    g.fillStyle = vgrad(g, 0, 640, [[0, "rgba(235,255,240,.3)"], [0.5, "rgba(190,250,245,.12)"], [1, "rgba(170,240,245,0)"]]);
    g.beginPath();
    g.moveTo(-26, 0);
    g.lineTo(26, 0);
    g.lineTo(80, 640);
    g.lineTo(-80, 640);
    g.fill();
    g.beginPath();
    g.moveTo(-10, 0);
    g.lineTo(12, 0);
    g.lineTo(34, 640);
    g.lineTo(-30, 640);
    g.fill();
  };
  const kabarcik = (g) => {
    const q = g.createRadialGradient(-3, -3, 1, 0, 0, 10);
    q.addColorStop(0, "rgba(255,255,255,.1)");
    q.addColorStop(0.75, "rgba(200,250,255,.16)");
    q.addColorStop(1, "rgba(235,255,255,.75)");
    g.fillStyle = q;
    circle(g, 0, 0, 10);
    g.fillStyle = "rgba(255,255,255,.9)";
    oval(g, -3.6, -4, 2.6, 1.7, -0.7);
  };
  const huzme = (g) => {
    const q = g.createLinearGradient(0, 0, 250, 0);
    q.addColorStop(0, "rgba(255,246,190,.62)");
    q.addColorStop(1, "rgba(255,246,190,0)");
    g.fillStyle = q;
    g.beginPath();
    g.moveTo(0, -4);
    g.lineTo(250, -46);
    g.lineTo(250, 46);
    g.lineTo(0, 4);
    g.fill();
  };
  const N = 38, B = Array.from({ length: N }, () => [0, 0]);
  function suru(c, t, X, cam) {
    var _a, _b;
    const wide = X > 500, e = t % 17, k = smooth(3.5, 6, e) * (1 - smooth(11, 13, e)), hx = wide ? 590 : 118, hy = wide ? 205 : 150, hs = wide ? 6.4 : 4;
    const cx = Math.sin(t * TAU / 34) * (wide ? 560 : 150), cy = wide ? 330 + Math.sin(t * 0.3) * 130 : 505 + Math.sin(t * 0.4) * 26;
    c.save();
    c.translate(-cam * (wide ? 0.2 : 0.06), 0);
    for (let j = 0; j < 2; j++) {
      c.fillStyle = j ? "#ffd27a" : "#ff9f86";
      c.beginPath();
      for (let i = j; i < N; i += 2) {
        const [a, b, d] = R[i], w = t * (0.7 + a * 0.5) + b * TAU, u = i / N * TAU + t * 0.35;
        const x = lerp(cx + Math.cos(w) * (34 + d * 62), hx + 16 * Math.sin(u) ** 3 * hs, k), y = lerp(cy + Math.sin(w * 1) * (14 + a * 30), hy - (13 * Math.cos(u) - 5 * Math.cos(2 * u) - 2 * Math.cos(3 * u) - Math.cos(4 * u)) * hs, k);
        const p = B[i], dx = x - ((_a = p[2]) != null ? _a : x - 1), dy = y - ((_b = p[3]) != null ? _b : y);
        p[2] = x;
        p[3] = y;
        if (dx * dx + dy * dy > 4e-4 && dx * dx + dy * dy < 400) {
          let q = Math.atan2(dy, dx) - p[0];
          q = Math.atan2(Math.sin(q), Math.cos(q));
          p[0] += q * 0.25;
        }
        const an = p[0], C = Math.cos(an), Q = Math.sin(an), s = (wide ? 8 : 6.2) * (0.85 + d * 0.35), f = Math.sin(t * 9 + i) * 0.35, m = (l, n) => [x + C * l * s - Q * n * s, y + Q * l * s + C * n * s];
        c.moveTo(...m(1.25, 0));
        c.quadraticCurveTo(...m(0.2, -1), ...m(-0.95, 0));
        c.lineTo(...m(-1.75, -0.62 + f));
        c.lineTo(...m(-1.75, 0.62 + f));
        c.lineTo(...m(-0.95, 0));
        c.quadraticCurveTo(...m(0.2, 1), ...m(1.25, 0));
      }
      c.fill();
    }
    c.restore();
  }
  const YOS = [[-222, 440, 1], [-196, 330, 1], [212, 400, 1], [232, 500, 1], [-330, 470, 0], [-372, 380, 0], [345, 430, 0], [390, 520, 0], [-640, 500, 0], [-690, 400, 0], [650, 440, 0], [840, 520, 0], [-1010, 540, 0], [1010, 420, 0], [-860, 380, 0], [1070, 540, 0]];
  function yosun(c, t, X, cam, a, b, f) {
    for (let i = a; i < b; i++) {
      const [x0, h, near2] = YOS[i], x = x0 - cam * f;
      if (Math.abs(x) > X + 50) continue;
      c.fillStyle = i & 1 ? "#2f9e92" : "#237f92";
      c.beginPath();
      let px = x, py = 960;
      const n = 13;
      for (let j = 1; j <= n; j++) {
        const u = j / n, sx = x + Math.sin(t * 0.8 - u * 3.4 + i * 1.9) * 24 * u + Math.sin(u * 5 + i) * 9, sy = 960 - h * u, w = 4.4 * (1 - u) + 1.2, L = (25 + 9 * Math.sin(u * 3.1)) * (1.1 - u * 0.5), s = j & 1 ? 1 : -1, sw = Math.sin(t * 1.1 - u * 4 + i) * 4;
        c.moveTo(px - w, py);
        c.lineTo(sx - w, sy);
        c.lineTo(sx + w, sy);
        c.lineTo(px + w, py);
        c.moveTo(sx, sy + 5);
        c.quadraticCurveTo(sx + s * L * 0.5, sy - L * 0.1, sx + s * L, sy - L * 1.1 + sw);
        c.quadraticCurveTo(sx + s * L * 0.9, sy + L * 0.35, sx, sy + 5);
        px = sx;
        py = sy;
      }
      c.fill();
    }
  }
  WORLDS[3] = {
    name: "Derin Deniz",
    place: "Hayal ülkesi",
    music: 3,
    theme: { ink: "#173a6b", accent: "#ff7f98", accent2: "#ffcf6b", paper: "#effcf8", top: "#58d3b4", topLight: "#b6f7d2", topDark: "#2a9a98", soil: "#5a62b0", soilDark: "#37407f", soilLight: "#8a90d8", water: "#46c4e0", light: "190,255,240", dark: true },
    back(c, v) {
      const { X, t, cam } = v, wide = X > 500;
      P.layer(c, v, "w3-su", 0, water);
      for (let i = 0; i < 4; i++) {
        const x = ((i + 0.5) / 4 * 2 - 1) * X * 1.05 + Math.sin(t * 0.13 + i * 2) * 50 - 30 - cam * 0.04;
        c.save();
        c.translate(x, -8);
        c.rotate(-0.2 * x / X * 0.8 + Math.sin(t * 0.22 + i * 1.7) * 0.06);
        c.scale(wide ? 1.5 : 0.95, 1.05);
        c.globalAlpha = 0.55 + 0.4 * Math.sin(t * 0.5 + i * 2.3);
        spr(c, v, "isin", 90, 0, 640, isin, 0.5);
        c.restore();
      }
      c.globalAlpha = 1;
      P.layer(c, v, "w3-uzak", 0.12, far, 300, 1e3);
      yosun(c, t, X, cam, 4, YOS.length, 0.22);
      P.layer(c, v, "w3-mercan", 0.28, mid, 440, 1e3);
      for (let i = 0; i < JEL.length; i++) {
        const [x0, y0, s, k] = JEL[i];
        if (!wide && i > 2) break;
        if (wide && i < 3) continue;
        const x = x0 + Math.sin(t * 0.23 + i * 2) * 16 - cam * (0.05 + s * 0.1), pu = Math.sin(t * 1.7 + i * 1.3), y = y0 + Math.sin(t * 0.4 + i) * 22 - pu * 4;
        c.save();
        c.translate(x, y);
        c.rotate(Math.sin(t * 0.5 + i) * 0.1);
        c.scale(s, s);
        c.strokeStyle = JS[k];
        c.lineWidth = 2.6;
        c.lineCap = "round";
        c.beginPath();
        for (let j = -2; j < 3; j++) {
          const q = Math.sin(t * 1.3 + j + i) * 9;
          c.moveTo(j * 10, 6);
          c.bezierCurveTo(j * 10 + q, 28, j * 9 - q, 46, j * 8 + q * 0.8, 66 + (j & 1) * 12);
        }
        c.stroke();
        c.scale(1 + pu * 0.06, 1 - pu * 0.08);
        spr(c, v, "jel" + k, 64, -70, 58, (g) => denizana(g, JR[k]), 1.2);
        c.restore();
      }
      const z = wide ? 1.42 : 1, wx = Math.sin(t * 0.21) * (wide ? 60 : 8) - cam * (wide ? 0.14 : 0.045) - (wide ? 20 : 24), wy = (wide ? 352 : 362) + Math.sin(t * 0.47) * 11;
      c.save();
      c.translate(wx, wy);
      c.scale(z, z);
      c.rotate(Math.sin(t * 0.47 + 1) * 0.022);
      if (!wide) c.scale(0.9, 0.9);
      const fy = top(FX) - 101;
      c.save();
      c.translate(FX, fy);
      const L = Math.cos(t * 0.55);
      c.rotate(-0.12 + Math.sin(t * 0.55) * 0.1);
      c.scale(L, 0.5 + 0.5 * Math.abs(L));
      spr(c, v, "huzme", 254, -48, 48, huzme, 0.6);
      c.scale(-1, 1);
      c.globalAlpha = 0.55;
      spr(c, v, "huzme", 254, -48, 48, huzme, 0.6);
      c.restore();
      const ta = Math.sin(t * 1.05);
      c.save();
      c.translate(158, -29);
      c.rotate(ta * 0.17 + 0.06);
      c.scale(1, 1 + ta * 0.07);
      spr(c, v, "kuyruk", 90, -84, 26, kuyruk, z);
      c.restore();
      spr(c, v, "balina", 196, -238, 112, balina, z);
      c.globalAlpha = 0.5 + 0.3 * Math.sin(t * 2.1);
      spr(c, v, "fenerisik", 48, fy - 48, fy + 48, (g) => glow(g, FX, fy, 46, "255,240,170", 0.9), 0.5);
      c.globalAlpha = 1;
      const bl = t % 5.3;
      if (bl < 0.2) {
        c.fillStyle = "#4a9cd8";
        oval(c, -122, -1, 17, 18);
        c.strokeStyle = "#223a78";
        c.lineWidth = 3;
        c.lineCap = "round";
        c.beginPath();
        c.moveTo(-135, 0);
        c.quadraticCurveTo(-122, 9, -109, 0);
        c.stroke();
      }
      c.save();
      c.translate(-42, 58);
      c.rotate(-0.12 + Math.sin(t * 1.05 + 0.8) * 0.2);
      spr(c, v, "yuzgec", 66, -14, 96, yuzgec, z);
      c.restore();
      c.fillStyle = "#e9fffb";
      for (let i = 0; i < 4; i++) {
        const k = (t * 0.16 + i / 4) % 1;
        c.globalAlpha = Math.min(1, k * 6) * (1 - k) * 0.8;
        heart(c, -152 + Math.sin(k * 8 + i) * 9, -74 - k * 130, 3 + k * 7);
      }
      c.globalAlpha = 1;
      c.restore();
      suru(c, t, X, cam);
      yosun(c, t, X, cam, 0, 4, 0.4);
      P.layer(c, v, "w3-yakin", 0.45, near, 600, 1e3);
    },
    front(c, v) {
      const { X, t, cam } = v;
      for (let i = 0; i < 15; i++) {
        const [a, b, d, e] = R[i], k = (t * (0.03 + d * 0.035) + a) % 1, s = 0.35 + e * 0.75, x = (b * 2 - 1) * X + Math.sin(t * 0.9 + e * 9) * 12 - cam * 0.2 * e;
        c.save();
        c.globalAlpha = 0.8 * Math.min(1, (1 - k) * 6);
        c.translate(x, 1010 - k * 1010);
        c.scale(s, s);
        spr(c, v, "kabarcik", 12, -12, 12, kabarcik);
        c.restore();
      }
      c.fillStyle = "#d9fff2";
      for (let i = 15; i < 36; i++) {
        const [a, b, d, e] = R[i];
        c.globalAlpha = 0.35 + 0.35 * Math.sin(t * (1 + d) + e * 9);
        circle(c, (b * 2 - 1) * X + Math.sin(t * 0.2 + a * 9) * 30, (a * 1e3 + t * 5 * (d - 0.5) + 1e3) % 1e3, 1 + d * 1.5);
      }
      c.globalAlpha = 1;
    }
  };
})();
