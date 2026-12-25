(() => {
  const { layer, rng, clamp, TAU, vgrad, glow, hills, wave, circle, oval, rr, heart, cloud } = P;
  const sv = { X: 0, cam: 0, h: 0, dpr: 1 };
  function spr(c, v, id, x, y, hw, y0, y1, paint, sx = 1, sy = sx, rot = 0) {
    sv.h = v.h;
    sv.dpr = v.dpr;
    sv.X = hw;
    c.save();
    c.translate(x, y);
    if (rot) c.rotate(rot);
    c.scale(sx, sy);
    layer(c, sv, "w1-" + id, 0, paint, y0, y1);
    c.restore();
  }
  const pick = (r, a) => a[r() * a.length | 0];
  const FAR = ["#f6bdb4", "#dfa0b4", "#c18fbb", "#b985b0", "#a279ac"], MID = ["#ffd2ae", "#eda592", "#bd7f97", "#b2788a", "#855a7e"], NEAR = ["#ffe6c2", "#f3b892", "#b9777f", "#a9705f", "#6d4659"];
  function rock(g, x, y, h, b, p, r, o = {}) {
    const n = b * (o.neck || 0.3), top = y - h, tl = (r() - 0.5) * n * 0.8;
    const path = () => {
      g.beginPath();
      g.moveTo(x - b, y);
      g.bezierCurveTo(x - b * 0.72, y - h * 0.3, x - n * 1.25, y - h * 0.5, x - n + tl, top);
      g.quadraticCurveTo(x + tl, top - n * 0.7, x + n + tl, top);
      g.bezierCurveTo(x + n * 1.25, y - h * 0.5, x + b * 0.72, y - h * 0.3, x + b, y);
      g.closePath();
    };
    const q = g.createLinearGradient(x - b * 0.75, 0, x + b * 0.75, 0);
    q.addColorStop(0, p[0]);
    q.addColorStop(0.42, p[1]);
    q.addColorStop(1, p[2]);
    path();
    g.fillStyle = q;
    g.fill();
    g.save();
    path();
    g.clip();
    for (let yy = top; yy < y; yy += h * 0.045 + r() * h * 0.06) {
      g.fillStyle = r() < 0.5 ? "rgba(255,240,215,.2)" : "rgba(140,70,95,.13)";
      const e = 2 + r() * h * 0.022;
      g.beginPath();
      g.moveTo(x - b, yy + 6);
      g.quadraticCurveTo(x, yy + 12 + r() * 5, x + b, yy);
      g.lineTo(x + b, yy + e);
      g.quadraticCurveTo(x, yy + 12 + e * 1.6, x - b, yy + 6 + e);
      g.fill();
    }
    for (let i = 0; i < 9; i++) {
      const k = r() * 2 - 1;
      g.strokeStyle = k < 0 ? "rgba(255,245,220,.22)" : "rgba(120,60,90,.16)";
      g.lineWidth = 1.5 + r() * 3;
      g.beginPath();
      g.moveTo(x + k * n + tl, top + h * r() * 0.4);
      g.quadraticCurveTo(x + k * n * 1.2, y - h * 0.4, x + k * b, y);
      g.stroke();
    }
    g.restore();
    if (o.hat !== 0) {
      const w = n * (1.35 + r() * 0.4), hh = n * (1.3 + r() * 1.5), d = (r() - 0.5) * n * 1.1;
      g.save();
      g.translate(x + tl, top + n * 0.15);
      g.rotate((r() - 0.5) * 0.3);
      const cx = 0, ty = 0;
      g.fillStyle = "rgba(110,55,85,.28)";
      oval(g, cx + n * 0.12, ty + n * 0.3, n * 1.05, n * 0.3);
      const k = g.createLinearGradient(cx - w, 0, cx + w, 0);
      k.addColorStop(0, p[3]);
      k.addColorStop(1, p[4]);
      g.fillStyle = k;
      g.beginPath();
      g.moveTo(cx - w, ty - n * 0.05);
      g.bezierCurveTo(cx - w * 1.02, ty - hh * 0.4, cx - w * 0.35, ty - hh * 0.75, cx + d, ty - hh);
      g.bezierCurveTo(cx + w * 0.45, ty - hh * 0.8, cx + w * 1.02, ty - hh * 0.35, cx + w, ty);
      g.quadraticCurveTo(cx, ty + n * 0.55, cx - w, ty - n * 0.05);
      g.fill();
      g.strokeStyle = "rgba(255,232,195,.7)";
      g.lineWidth = Math.max(1.4, n * 0.1);
      g.lineCap = "round";
      g.beginPath();
      g.moveTo(cx - w * 0.93, ty - n * 0.15);
      g.bezierCurveTo(cx - w * 0.93, ty - hh * 0.4, cx - w * 0.35, ty - hh * 0.72, cx + d - n * 0.06, ty - hh * 0.97);
      g.stroke();
      g.restore();
    }
  }
  function win(g, x, y, s, door) {
    glow(g, x, y, s * 3.2, "255,205,120", 0.5);
    g.fillStyle = "rgba(255,240,214,.75)";
    rr(g, x - s * 0.95, y - s * 1.35, s * 1.9, s * (door ? 3 : 2.5), s * 0.95);
    g.fillStyle = "#7b4456";
    rr(g, x - s * 0.7, y - s * 1.1, s * 1.4, s * (door ? 2.75 : 2.1), s * 0.7);
    g.fillStyle = vgrad(g, y - s, y + s * 1.4, [[0, "#ffb45e"], [1, "#fff0b0"]]);
    rr(g, x - s * 0.5, y - s * 0.78, s * 1.12, s * (door ? 2.42 : 1.76), s * 0.55);
    if (!door) {
      g.fillStyle = "#7b4456";
      g.fillRect(x - s * 0.02, y - s * 0.8, s * 0.12, s * 1.78);
    }
  }
  function dove(g, x, y, s, r) {
    g.fillStyle = "rgba(255,246,228,.85)";
    rr(g, x - s * 1.7, y - s, s * 3.4, s * 2.1, s * 0.3);
    g.fillStyle = "#c75b52";
    for (let i = 0; i < 6; i++) {
      g.beginPath();
      g.moveTo(x - s * 1.6 + i * s * 0.55, y - s * 0.62);
      g.lineTo(x - s * 1.33 + i * s * 0.55, y - s * 0.95);
      g.lineTo(x - s * 1.06 + i * s * 0.55, y - s * 0.62);
      g.fill();
    }
    g.fillStyle = "#754257";
    for (let j = 0; j < 2; j++) for (let i = 0; i < 5; i++) rr(g, x - s * 1.42 + i * s * 0.6, y - s * 0.42 + j * s * 0.72, s * 0.38, s * 0.5, s * 0.19);
  }
  function poplar(g, x, y, h, r, c0, c1) {
    for (const [c, o, m] of [[c0, 0, 1], [c1, -0.03, 0.55]]) {
      g.fillStyle = c;
      g.beginPath();
      g.moveTo(x + o * h, y);
      g.bezierCurveTo(x + (o - 0.17 * m) * h, y - h * 0.25, x + (o - 0.09 * m) * h, y - h * 0.7, x + h * 0.01, y - h * (0.75 + 0.25 * m));
      g.bezierCurveTo(x + (o + 0.1 * m) * h, y - h * 0.7, x + (o + 0.17 * m) * h, y - h * 0.25, x + o * h, y);
      g.fill();
    }
  }
  function sky(g, { x0, x1 }) {
    g.fillStyle = vgrad(g, 0, 1e3, [[0, "#8a78c8"], [0.12, "#b08fd3"], [0.25, "#e3a2cb"], [0.36, "#ffb9b4"], [0.46, "#ffd6a4"], [0.54, "#ffeebf"], [1, "#ffd9b8"]]);
    g.fillRect(x0, 0, x1 - x0, 1e3);
    const r = rng(6);
    for (let i = 0; i < 60; i++) {
      g.fillStyle = `rgba(255,250,235,${0.25 + r() * 0.5})`;
      circle(g, x0 + r() * (x1 - x0), r() * r() * 190, 0.8 + r() * 1.3);
    }
    g.save();
    g.translate(-130, 440);
    g.scale(2.3, 1);
    glow(g, 0, 0, 400, "255,226,150", 0.95);
    g.restore();
    for (let i = 0; i < 46; i++) {
      const x = x0 + r() * (x1 - x0), y = 70 + r() * 330, w = 60 + r() * 190, k = y / 400;
      g.fillStyle = `rgba(255,${200 + k * 40 | 0},${215 - k * 20 | 0},${0.12 + r() * 0.2})`;
      for (let j = 0; j < 5; j++) oval(g, x + (r() - 0.5) * w * 0.9, y + (r() - 0.5) * 11, w * (0.3 + r() * 0.4), 3 + r() * 6);
    }
    for (const [x, y, s] of [[-300, 130, 34], [330, 200, 40], [-640, 215, 46], [720, 105, 38], [1040, 260, 44], [-1e3, 120, 44], [150, 62, 20], [-185, 78, 17]]) {
      g.fillStyle = "rgba(196,140,200,.5)";
      cloud(g, x + 4, y + 7, s);
      g.fillStyle = vgrad(g, y - s * 1.4, y + s, [[0, "#ffe3df"], [1, "#ffc0ba"]]);
      cloud(g, x, y, s);
    }
    glow(g, -130, 432, 120, "255,250,215", 1);
    g.fillStyle = "#fffbe2";
    circle(g, -130, 432, 46);
    g.save();
    g.fillStyle = vgrad(g, 330, 520, [[0, "#b79bd2"], [1, "#f2b9bb"]]);
    g.beginPath();
    g.moveTo(-60, 520);
    g.bezierCurveTo(70, 480, 120, 385, 168, 352);
    g.quadraticCurveTo(184, 342, 200, 351);
    g.bezierCurveTo(250, 385, 320, 470, 480, 520);
    g.fill();
    g.fillStyle = "#fff3ee";
    g.beginPath();
    g.moveTo(120, 397);
    g.lineTo(168, 352);
    g.quadraticCurveTo(184, 342, 200, 351);
    g.lineTo(246, 393);
    g.lineTo(226, 391);
    g.lineTo(215, 412);
    g.lineTo(200, 388);
    g.lineTo(184, 424);
    g.lineTo(168, 392);
    g.lineTo(150, 414);
    g.lineTo(140, 392);
    g.fill();
    g.fillStyle = "rgba(180,140,205,.45)";
    g.beginPath();
    g.moveTo(186, 345);
    g.lineTo(200, 351);
    g.lineTo(246, 393);
    g.lineTo(226, 391);
    g.lineTo(215, 412);
    g.lineTo(200, 388);
    g.fill();
    g.restore();
    const f = wave(5, 26, 170);
    hills(g, x0, x1, (x) => 478 + f(x) * 0.7, vgrad(g, 460, 640, [[0, "#e9adc0"], [1, "#ffd9bd"]]));
    const r2 = rng(15);
    for (let x = x0; x < x1; x += 26 + r2() * 44) rock(g, x, 520, 26 + r2() * 46, 10 + r2() * 8, FAR, r2);
    hills(g, x0, x1, (x) => 505 + f(x) * 0.35, vgrad(g, 490, 640, [[0, "#f0b6bd"], [1, "#ffd9bd"]]));
    g.fillStyle = vgrad(g, 440, 540, [[0, "rgba(255,214,190,0)"], [1, "rgba(255,214,190,.6)"]]);
    g.fillRect(x0, 440, x1 - x0, 100);
  }
  function valley(g, x0, x1, yf, c0, c1, r, line) {
    const f = yf;
    hills(g, x0, x1, f, vgrad(g, 470, 760, [[0, c0], [1, c1]]));
    for (let i = 1; i < 9; i++) {
      g.strokeStyle = i % 2 ? `rgba(255,238,205,${line})` : `rgba(160,85,115,${line * 0.6})`;
      g.lineWidth = 3 + r() * 5;
      g.beginPath();
      for (let x = x0; x <= x1; x += 12) g.lineTo(x, f(x) + i * 13 + 5 * Math.sin(x * 0.02 + i));
      g.stroke();
    }
  }
  const FACES = [[-104, 592, 112, 37, 0.14], [128, 592, 104, 34, 0.14], [-560, 590, 150, 46, 0.14], [610, 592, 140, 44, 0.14], [980, 590, 128, 40, 0.14], [-940, 592, 132, 42, 0.14]];
  function far(g, { x0, x1 }) {
    const r = rng(23), f = wave(12, 22, 130);
    valley(g, x0, x1, (x) => 545 + f(x), "#f3b0a9", "#ffdcbf", r, 0.2);
    for (let x = x0; x < x1; x += 34 + r() * 52) {
      if (FACES.some((q) => Math.abs(q[0] - x) < 52)) continue;
      const h = Math.abs(x) < 62 ? 40 + r() * 22 : 50 + r() * 100;
      rock(g, x, 572 + r() * 16, h, 15 + h * 0.13, MID, r);
    }
    for (const [x, y, h, b] of FACES) {
      rock(g, x, y, h, b, MID, r, { neck: 0.5 });
      const fy = y - h * 0.62;
      for (const d of [-1, 1]) glow(g, x + d * b * 0.42, fy + 9, 9, "255,110,110", 0.6);
      g.strokeStyle = "#6f3f58";
      g.lineCap = "round";
      g.lineWidth = 2.4;
      g.beginPath();
      g.moveTo(x - 5, fy + 8);
      g.quadraticCurveTo(x, fy + 14, x + 5, fy + 8);
      g.stroke();
    }
    g.fillStyle = vgrad(g, 520, 700, [[0, "rgba(255,226,196,0)"], [1, "rgba(255,226,196,.9)"]]);
    g.fillRect(x0, 520, x1 - x0, 480);
  }
  function near(g, { x0, x1 }) {
    const r = rng(31), f0 = wave(28, 18, 110), f = (x) => 622 + f0(x) - 26 * clamp((Math.abs(x) - 170) / 240);
    for (let x = x0; x < x1; x += 90 + r() * 150) for (let i = 0; i < 4; i++) poplar(g, x + i * 15, f(x) + 6, 44 + r() * 34, r, "#98936a", "#c2b277");
    valley(g, x0, x1, f, "#f6bf8d", "#f6c3ab", r, 0.3);
    const big = [[-268, 330, 92], [-188, 160, 52], [264, 372, 96], [186, 196, 50], [-400, 215, 84], [-700, 372, 112], [-545, 150, 66], [400, 250, 84], [545, 170, 74], [700, 390, 112], [840, 230, 78], [-850, 240, 80], [-985, 170, 66], [-1120, 385, 112], [985, 160, 66], [1110, 330, 104], [1240, 200, 76], [-1270, 220, 80], [-1400, 340, 100], [1390, 380, 108], [1530, 230, 84], [-1540, 250, 80]];
    for (const [x, h, b] of big) {
      if (x < x0 - 130 || x > x1 + 130) continue;
      const y = f(x) + 26;
      const e = r() < 0.5 ? -1 : 1;
      rock(g, x + e * b * 0.72, y, h * (0.6 + r() * 0.16), b * 0.62, MID, r, { neck: 0.24 });
      rock(g, x - e * b * 0.8, y, h * (0.36 + r() * 0.16), b * 0.6, MID, r, { neck: 0.2, hat: r() < 0.5 ? 0 : 1 });
      rock(g, x, y, h, b, NEAR, r, { neck: 0.25 + r() * 0.1 });
      rock(g, x + e * b * 0.62, y + 4, h * (0.24 + r() * 0.1), b * 0.5, NEAR, r, { neck: 0.16, hat: 0 });
      const s = b * 0.13;
      if (h > 300) {
        win(g, x - b * 0.03, y - h * 0.82, s * 0.72);
        win(g, x + b * 0.1, y - h * 0.66, s);
        win(g, x - b * 0.24, y - h * 0.5, s);
        dove(g, x + b * 0.04, y - h * 0.34, s * 0.95, r);
        win(g, x + b * 0.32, y - h * 0.2, s);
        win(g, x - b * 0.26, y - h * 0.13, s * 1.25, 1);
      } else {
        win(g, x - b * 0.05, y - h * 0.74, s * 0.85);
        win(g, x + b * 0.12, y - h * 0.46, s * 0.95);
        win(g, x - b * 0.18, y - h * 0.18, s * 1.25, 1);
      }
      for (let i = 0; i < 9; i++) {
        g.fillStyle = pick(r, ["#9c9a62", "#c2b56c", "#7d8a5b"]);
        oval(g, x - b + r() * b * 2, y - 2 + r() * 8, 11 + r() * 9, 8 + r() * 5);
      }
    }
    for (let x = x0; x < x1; x += 9 + r() * 14) {
      const y = f(x) + 12 + r() * 46;
      g.fillStyle = pick(r, ["#a9a566", "#c7bb70", "#8f9660"]);
      oval(g, x, y, 7 + r() * 6, 4 + r() * 3);
      if (r() < 0.5) {
        g.fillStyle = pick(r, ["#ff8d92", "#fff1da", "#d9a0dc", "#ffcf6d"]);
        circle(g, x + 2, y - 4, 2.6);
        circle(g, x - 4, y - 3, 2);
      }
    }
    g.fillStyle = vgrad(g, 630, 790, [[0, "rgba(255,222,200,0)"], [0.75, "rgba(255,222,200,.9)"], [1, "rgba(255,220,202,1)"]]);
    g.fillRect(x0, 630, x1 - x0, 370);
    g.fillStyle = vgrad(g, 790, 1e3, [[0, "rgba(214,150,185,0)"], [1, "rgba(214,150,185,.6)"]]);
    g.fillRect(x0, 790, x1 - x0, 210);
  }
  const env = (g) => {
    g.beginPath();
    g.moveTo(-11, 64);
    g.bezierCurveTo(-18, 42, -54, 24, -54, -10);
    g.bezierCurveTo(-54, -44, -28, -64, 0, -64);
    g.bezierCurveTo(28, -64, 54, -44, 54, -10);
    g.bezierCurveTo(54, 24, 18, 42, 11, 64);
    g.closePath();
  };
  const gores = (g, cols, n = 5) => {
    for (let k = n; k > 0; k--) {
      g.fillStyle = cols[k % cols.length];
      g.beginPath();
      const w = 54 * (k - 0.5) / (n - 0.5);
      g.moveTo(-11 * k / n, 66);
      g.bezierCurveTo(-18 * k / n, 42, -w, 24, -w, -10);
      g.bezierCurveTo(-w, -44, -28 * k / n, -65, 0, -65);
      g.bezierCurveTo(28 * k / n, -65, w, -44, w, -10);
      g.bezierCurveTo(w, 24, 18 * k / n, 42, 11 * k / n, 66);
      g.fill();
    }
  };
  const band = (g, y, h, c, b = 7) => {
    g.fillStyle = c;
    g.beginPath();
    g.moveTo(-60, y);
    g.quadraticCurveTo(0, y + b * 2, 60, y);
    g.lineTo(60, y + h);
    g.quadraticCurveTo(0, y + h + b * 2, -60, y + h);
    g.fill();
  };
  const zig = (g, y, a, c, w) => {
    g.strokeStyle = c;
    g.lineWidth = w;
    g.lineJoin = "round";
    g.beginPath();
    for (let i = -6; i <= 6; i++) g.lineTo(i * 10, y + 14 * (1 - (i / 6) ** 2) * 0.6 + (i % 2 ? a : -a));
    g.stroke();
  };
  const PAT = [
    (g) => gores(g, ["#ff6f6b", "#fff1d6"]),
    (g) => {
      gores(g, ["#5b6fd0", "#4c5fc2"]);
      band(g, -22, 24, "#ffd566");
      zig(g, -11, 5, "#e8596b", 5);
    },
    (g) => ["#ff7a85", "#ffa566", "#ffdf73", "#8fd3a0", "#6db7e0", "#a48be0"].forEach((c, i) => band(g, -72 + i * 22, 23, c)),
    (g) => {
      gores(g, ["#35a8a0", "#2f9b98"]);
      g.fillStyle = "#fff4d8";
      for (let j = -2; j < 3; j++) for (let i = -2; i < 3; i++) circle(g, i * 21 + (j & 1) * 10, j * 20 - 8, 5.6 - Math.abs(i));
    },
    (g) => {
      gores(g, ["#ffc6d4", "#ffb3c8"]);
      g.fillStyle = "#e5486d";
      heart(g, 0, -12, 24);
      g.fillStyle = "#fff";
      for (const [x, y] of [[-36, -30], [36, -30], [-32, 14], [32, 14]]) heart(g, x, y, 6);
    },
    (g) => {
      gores(g, ["#ffb648", "#e85d4a", "#fff0cc"], 7);
      band(g, 26, 7, "#7c4a8c", 4);
    },
    (g) => {
      gores(g, ["#c23c4c", "#ad3246"]);
      band(g, -36, 6, "#ffe4a8");
      band(g, 10, 6, "#ffe4a8");
      for (let i = -2; i <= 2; i++) {
        const x = i * 21, y = -6 + 5 * (1 - i * i / 4);
        g.fillStyle = "#ffd36b";
        g.beginPath();
        g.moveTo(x, y - 14);
        g.lineTo(x + 9, y);
        g.lineTo(x, y + 14);
        g.lineTo(x - 9, y);
        g.fill();
        g.fillStyle = "#2f8f93";
        g.beginPath();
        g.moveTo(x, y - 7);
        g.lineTo(x + 4.5, y);
        g.lineTo(x, y + 7);
        g.lineTo(x - 4.5, y);
        g.fill();
      }
    },
    (g) => {
      gores(g, ["#4a3f8f", "#54499c"]);
      g.fillStyle = "#ffe38c";
      const r = rng(8);
      for (let i = 0; i < 24; i++) circle(g, r() * 100 - 50, r() * 104 - 62, 1.2 + r() * 2.2);
      circle(g, 4, -16, 19);
      g.fillStyle = "#4a3f8f";
      circle(g, 12, -21, 16);
    },
    (g) => {
      gores(g, ["#fff3dd", "#ffe6c8"]);
      for (let i = -1; i <= 1; i++) {
        const x = i * 30, y = -8 + (i ? 0 : 6);
        g.strokeStyle = "#4b9a6c";
        g.lineWidth = 3.4;
        g.beginPath();
        g.moveTo(x, y + 26);
        g.lineTo(x, y);
        g.moveTo(x, y + 20);
        g.quadraticCurveTo(x - 11, y + 14, x - 10, y + 4);
        g.moveTo(x, y + 20);
        g.quadraticCurveTo(x + 11, y + 14, x + 10, y + 4);
        g.stroke();
        g.fillStyle = i ? "#ef6f7f" : "#8f62c4";
        g.beginPath();
        g.moveTo(x - 9, y - 16);
        g.lineTo(x - 4, y - 9);
        g.lineTo(x, y - 19);
        g.lineTo(x + 4, y - 9);
        g.lineTo(x + 9, y - 16);
        g.quadraticCurveTo(x + 11, y + 4, x, y + 4);
        g.quadraticCurveTo(x - 11, y + 4, x - 9, y - 16);
        g.fill();
      }
    },
    (g) => {
      g.fillStyle = "#fff2d4";
      g.fillRect(-60, -70, 120, 140);
      g.fillStyle = "#ef7f5c";
      for (let j = 0; j < 7; j++) for (let i = -3; i < 3; i++) if (i + j & 1) {
        const y = -66 + j * 19;
        g.beginPath();
        g.moveTo(i * 18, y + 6 - Math.abs(i));
        g.lineTo(i * 18 + 18, y + 6 - Math.abs(i + 1));
        g.lineTo(i * 18 + 18, y + 25 - Math.abs(i + 1));
        g.lineTo(i * 18, y + 25 - Math.abs(i));
        g.fill();
      }
    }
  ];
  function basket(g, y, s) {
    g.strokeStyle = "#85584d";
    g.lineWidth = 1.5 * s;
    for (const d of [-1, -0.35, 0.35, 1]) {
      g.beginPath();
      g.moveTo(d * 10.5 * s, y);
      g.lineTo(d * 9 * s, y + 18 * s);
      g.stroke();
    }
    g.fillStyle = vgrad(g, y + 17 * s, y + 33 * s, [[0, "#c98a56"], [1, "#8a5546"]]);
    rr(g, -10 * s, y + 17 * s, 20 * s, 15 * s, 4 * s);
    g.fillStyle = "#f0c088";
    rr(g, -11.5 * s, y + 16 * s, 23 * s, 4 * s, 2 * s);
    g.strokeStyle = "rgba(90,45,45,.35)";
    g.lineWidth = s;
    for (let i = 0; i < 2; i++) {
      g.beginPath();
      g.moveTo(-9 * s, y + (24 + i * 4) * s);
      g.lineTo(9 * s, y + (24 + i * 4) * s);
      g.stroke();
    }
  }
  const shade = (g, R) => {
    let q = g.createLinearGradient(-R, 0, R, 0);
    q.addColorStop(0, "rgba(255,240,190,.32)");
    q.addColorStop(0.4, "rgba(255,240,190,0)");
    q.addColorStop(1, "rgba(100,45,110,.45)");
    g.fillStyle = q;
    g.fillRect(-R * 1.4, -R * 1.6, R * 2.8, R * 3.2);
    q = g.createRadialGradient(-R * 0.42, -R * 0.55, 0, -R * 0.42, -R * 0.55, R * 0.62);
    q.addColorStop(0, "rgba(255,255,255,.6)");
    q.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = q;
    g.fillRect(-R * 1.4, -R * 1.6, R * 2.8, R * 3.2);
    g.fillStyle = vgrad(g, R * 0.5, R * 1.3, [[0, "rgba(255,190,100,0)"], [1, "rgba(255,200,110,.55)"]]);
    g.fillRect(-R * 1.4, R * 0.5, R * 2.8, R);
  };
  const ball = (i) => (g) => {
    g.save();
    env(g);
    g.clip();
    PAT[i](g);
    shade(g, 54);
    g.restore();
    g.fillStyle = "#7c4a5c";
    rr(g, -11, 62, 22, 4, 2);
    basket(g, 65, 1);
  };
  const BP = PAT.map((_, i) => ball(i));
  const heartBall = (g) => {
    const p = () => {
      g.beginPath();
      g.moveTo(-12, 88);
      g.bezierCurveTo(-30, 62, -88, 26, -88, -24);
      g.bezierCurveTo(-88, -78, -24, -86, 0, -44);
      g.bezierCurveTo(24, -86, 88, -78, 88, -24);
      g.bezierCurveTo(88, 26, 30, 62, 12, 88);
      g.closePath();
    };
    g.save();
    p();
    g.clip();
    g.fillStyle = "#ee5570";
    g.fillRect(-90, -90, 180, 180);
    g.strokeStyle = "rgba(255,205,205,.5)";
    g.lineWidth = 2.5;
    for (const k of [-0.75, -0.4, 0, 0.4, 0.75]) {
      g.beginPath();
      g.moveTo(k * 14, 88);
      g.bezierCurveTo(k * 60, 50, k * 105, 0, k * 80, -80);
      g.stroke();
    }
    shade(g, 80);
    g.restore();
    basket(g, 88, 1.15);
  };
  const catPath = (g) => {
    g.beginPath();
    g.moveTo(-24, 146);
    g.bezierCurveTo(-40, 112, -134, 88, -136, 8);
    g.bezierCurveTo(-137, -30, -126, -62, -118, -84);
    g.bezierCurveTo(-116, -120, -112, -146, -103, -152);
    g.bezierCurveTo(-92, -156, -62, -128, -44, -107);
    g.quadraticCurveTo(0, -120, 44, -107);
    g.bezierCurveTo(62, -128, 92, -156, 103, -152);
    g.bezierCurveTo(112, -146, 116, -120, 118, -84);
    g.bezierCurveTo(126, -62, 137, -30, 136, 8);
    g.bezierCurveTo(134, 88, 40, 112, 24, 146);
    g.closePath();
  };
  function cat(g) {
    glow(g, 0, 0, 215, "255,240,205", 0.55);
    g.save();
    catPath(g);
    g.clip();
    g.fillStyle = "#fff0d8";
    g.fillRect(-150, -170, 300, 330);
    g.fillStyle = "#f6a65c";
    g.beginPath();
    g.moveTo(-150, -170);
    g.lineTo(-8, -170);
    g.bezierCurveTo(0, -90, -20, -50, -58, -46);
    g.bezierCurveTo(-104, -44, -112, -14, -150, 6);
    g.fill();
    g.beginPath();
    g.moveTo(150, -170);
    g.lineTo(8, -170);
    g.bezierCurveTo(0, -90, 20, -50, 58, -46);
    g.bezierCurveTo(104, -44, 112, -14, 150, 6);
    g.fill();
    g.fillStyle = "#dd7b42";
    for (const d of [-1, 1]) {
      for (const [x, y, w, a] of [[128, 12, 26, 0.1], [124, 40, 24, -0.1], [112, 66, 20, -0.3]]) oval(g, d * x, y, w, 6, d * a);
      oval(g, d * 24, -96, 5.5, 24, d * -0.12);
    }
    oval(g, 0, -98, 6, 30);
    g.fillStyle = "#ff9d9f";
    for (const d of [-1, 1]) {
      g.beginPath();
      g.moveTo(d * 98, -138);
      g.quadraticCurveTo(d * 109, -112, d * 104, -88);
      g.quadraticCurveTo(d * 82, -98, d * 60, -104);
      g.quadraticCurveTo(d * 82, -128, d * 98, -138);
      g.fill();
    }
    g.strokeStyle = "rgba(190,100,70,.2)";
    g.lineWidth = 2;
    for (const k of [-0.84, -0.5, -0.17, 0.17, 0.5, 0.84]) {
      g.beginPath();
      g.moveTo(k * 24, 146);
      g.bezierCurveTo(k * 70, 110, k * 158, 70, k * 150, 0);
      g.bezierCurveTo(k * 146, -60, k * 110, -110, k * 90, -150);
      g.stroke();
    }
    g.save();
    g.translate(0, 88);
    g.fillStyle = "#e8596b";
    g.beginPath();
    g.moveTo(-120, -14);
    g.quadraticCurveTo(0, 28, 120, -14);
    g.lineTo(120, 4);
    g.quadraticCurveTo(0, 46, -120, 4);
    g.fill();
    g.fillStyle = "#ffe08a";
    for (let i = -4; i <= 4; i++) circle(g, i * 17, 15 - i * i * 1.02, 3.6);
    g.restore();
    shade(g, 128);
    g.restore();
    for (const d of [-1, 1]) glow(g, d * 82, 34, 32, "255,95,110", 0.6);
    g.fillStyle = "#ea5a74";
    heart(g, 0, 20, 10);
    g.strokeStyle = "#6b3b4c";
    g.lineWidth = 4;
    g.lineCap = "round";
    g.beginPath();
    g.moveTo(0, 30);
    g.lineTo(0, 37);
    g.moveTo(-22, 36);
    g.quadraticCurveTo(-10, 52, 0, 37);
    g.quadraticCurveTo(10, 52, 22, 36);
    g.stroke();
    g.lineWidth = 2.6;
    g.strokeStyle = "rgba(107,59,76,.6)";
    for (const d of [-1, 1]) for (const [a, b] of [[22, 14], [34, 34], [46, 54]]) {
      g.beginPath();
      g.moveTo(d * 72, a + 2);
      g.quadraticCurveTo(d * 100, a - 2, d * 126, b - 4);
      g.stroke();
    }
    g.fillStyle = "#8b4c5c";
    rr(g, -25, 143, 50, 7, 3);
    basket(g, 149, 2.3);
    ["#ff7a85", "#ffd566", "#6cc3b5", "#a48be0", "#ff9d5c"].forEach((c, i) => {
      const x = -20 + i * 10;
      g.fillStyle = c;
      g.beginPath();
      g.moveTo(x - 5, 196);
      g.lineTo(x + 5, 196);
      g.lineTo(x, 207);
      g.fill();
    });
  }
  const catGlow = (g) => {
    g.save();
    catPath(g);
    g.clip();
    glow(g, 0, 130, 230, "255,190,80", 0.85);
    g.restore();
    glow(g, 0, 162, 44, "255,225,130", 1);
  };
  const spark = (g) => glow(g, 0, 0, 24, "255,214,110", 1);
  const mote = (g) => glow(g, 0, 0, 10, "255,246,214", 1);
  const bird = [];
  const BL = (() => {
    const r = rng(91), a = [[-196, 330, 0.42, 0, 0.1], [172, 322, 0.46, 1, 0.1], [-120, 408, 0.24, 3, 0.07], [60, 440, 0.22, 5, 0.07], [-40, 462, 0.17, 2, 0.06], [112, 415, 0.2, 7, 0.06], [-205, 455, 0.2, 9, 0.06], [205, 462, 0.24, 8, 0.07], [-176, 158, 0.62, 6, 0.2], [186, 128, 0.56, 2, 0.2], [-86, 70, 0.3, 8, 0.12], [98, 60, 0.27, 9, 0.12]];
    for (let i = 0; i < 34; i++) {
      const s = [0.18, 0.28, 0.42, 0.66, 1.02][i % 5] * (0.85 + r() * 0.3);
      const x = (i & 1 ? 1 : -1) * (265 + (i >> 1) * 64 + r() * 34);
      a.push([x, s > 0.6 ? 110 + r() * 190 : s > 0.35 ? 130 + r() * 250 : 340 + r() * 130, s, (i * 3 + (i / 5 | 0)) % 10, 0.05 + s * 0.2]);
    }
    return a.map((q, i) => ({ x: q[0], y: q[1], s: q[2], p: q[3], f: q[4], a: i * 2.4 })).sort((m, n) => m.s - n.s);
  })();
  WORLDS[1] = {
    name: "Kapadokya",
    place: "Türkiye",
    music: 1,
    theme: { ink: "#5b2f4a", accent: "#e8596b", accent2: "#f5a94e", paper: "#fff5e6", top: "#e9a86c", topLight: "#ffd79b", topDark: "#c47a55", soil: "#d99478", soilDark: "#a8626a", soilLight: "#f3bd9b", water: "#7cc4d6", light: "255,226,160", dark: false },
    back(c, v) {
      const t = v.t;
      layer(c, v, "w1-sky", 0.04, sky);
      const fly = (b) => {
        const x = b.x - v.cam * b.f + Math.sin(t * 0.09 + b.a) * 16;
        if (Math.abs(x) > v.X + 62 * b.s) return;
        const y = b.y + Math.sin(t * 0.32 + b.a) * (5 + b.s * 7);
        c.globalAlpha = clamp(0.62 + b.s * 0.8);
        spr(c, v, "b" + b.p, x, y, 56, -66, 100, BP[b.p], b.s, b.s, Math.sin(t * 0.4 + b.a) * 0.025);
        const k = Math.sin(t * 0.9 + b.a * 3);
        if (k > 0.72) {
          c.globalAlpha = (k - 0.72) * 3;
          spr(c, v, "spark", x, y + 68 * b.s, 24, -24, 24, spark, b.s * 1.1);
        }
        c.globalAlpha = 1;
      };
      for (const b of BL) if (b.s < 0.36) fly(b);
      layer(c, v, "w1-far", 0.14, far, 380, 1e3);
      c.fillStyle = c.strokeStyle = "#6f3f58";
      c.lineWidth = 2.4;
      c.lineCap = "round";
      FACES.forEach(([x, y, h, b, f], i) => {
        const px = x - v.cam * f, fy = y - h * 0.62;
        if (Math.abs(px) > v.X + 40) return;
        const k = (t + i * 1.7) % 4.6;
        for (const d of [-1, 1]) {
          const shut = k < 0.28 && (i % 2 === 0 || d > 0);
          c.beginPath();
          if (shut) {
            c.moveTo(px + d * 9 - 4, fy);
            c.quadraticCurveTo(px + d * 9, fy + 4, px + d * 9 + 4, fy);
            c.stroke();
          } else {
            c.ellipse(px + d * 9, fy, 3, 4, 0, 0, TAU);
            c.fill();
          }
        }
      });
      for (const b of BL) if (b.s >= 0.36) fly(b);
      const hx = -480 - v.cam * 0.16 + Math.sin(t * 0.1) * 14, hy = 215 + Math.sin(t * 0.35 + 2) * 10;
      if (v.X > 400) spr(c, v, "heart", hx, hy, 96, -92, 132, heartBall, 1.05, 1.05, Math.sin(t * 0.4) * 0.025);
      const kx = 4 - v.cam * 0.13 + Math.sin(t * 0.22) * 7, ky = 232 + Math.sin(t * 0.42) * 9, kr = Math.sin(t * 0.35) * 0.022;
      layerCat(c, v, kx, ky, kr, t);
      layer(c, v, "w1-near", 0.32, near, 90, 1e3);
    },
    front(c, v) {
      const t = v.t, W = v.X + 30;
      for (let i = 0; i < 14; i++) {
        const x = (i * 283.7 + t * (9 + i % 4 * 4)) % (2 * W) - W, y = 940 - (i * 171 + t * (8 + i % 3 * 5)) % 860;
        c.globalAlpha = 0.3 + 0.3 * Math.sin(t * 1.3 + i * 2);
        spr(c, v, "mote", x, y + Math.sin(t * 0.6 + i) * 14, 10, -10, 10, mote, 0.6 + i % 4 * 0.25);
      }
      c.globalAlpha = 1;
    }
  };
  function layerCat(c, v, x, y, rot, t) {
    c.save();
    c.translate(x, y);
    c.rotate(rot);
    spr(c, v, "cat", 0, 0, 180, -190, 232, cat);
    const k = t % 6, a = k < 1.5 ? Math.sin(k / 1.5 * Math.PI) * (0.85 + 0.15 * Math.sin(t * 31)) : 0;
    if (a > 0.02) {
      c.globalAlpha = a;
      spr(c, v, "cglow", 0, 0, 142, -160, 210, catGlow);
      c.globalAlpha = 1;
      c.fillStyle = "#ffb347";
      c.beginPath();
      c.moveTo(-8, 180);
      c.quadraticCurveTo(-12, 164, 0, 178 - 38 * a);
      c.quadraticCurveTo(12, 164, 8, 180);
      c.fill();
      c.fillStyle = "#fff6c8";
      c.beginPath();
      c.moveTo(-4, 180);
      c.quadraticCurveTo(-6, 170, 0, 178 - 20 * a);
      c.quadraticCurveTo(6, 170, 4, 180);
      c.fill();
    }
    const b = t % 3.7 < 0.16 || a > 0.3;
    c.strokeStyle = c.fillStyle = "#5a3044";
    c.lineWidth = 5.5;
    c.lineCap = "round";
    for (const d of [-1, 1]) {
      const ex = d * 52;
      c.beginPath();
      if (b) {
        c.moveTo(ex - 17, 4);
        c.quadraticCurveTo(ex, -15, ex + 17, 4);
        c.stroke();
      } else {
        c.ellipse(ex, -2, 15, 18, 0, 0, TAU);
        c.fill();
        c.fillStyle = "#fff";
        c.beginPath();
        c.arc(ex - 5, -9, 5.6, 0, TAU);
        c.arc(ex + 5, 5, 2.8, 0, TAU);
        c.fill();
        c.fillStyle = "#5a3044";
      }
    }
    c.restore();
  }
})();
