(() => {
  const { TAU, lerp, clamp, rng, vgrad, glow, circle, oval, rr, heart, wave, hills } = P;
  const KX = 85, HF = 0.18;
  const S = { h: 0, dpr: 1, X: 0, cam: 0 };
  const spr = (c, v, id, hw, y0, y1, f) => {
    S.h = v.h;
    S.dpr = v.dpr;
    S.X = hw;
    P.layer(c, S, "w2-" + id, 0, f, y0, y1);
  };
  const poly = (g, ...p) => {
    g.beginPath();
    for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]);
    g.closePath();
    g.fill();
  };
  const smooth = (a, b, x) => {
    x = clamp((x - a) / (b - a));
    return x * x * (3 - 2 * x);
  };
  const sunX = (X) => X > 500 ? -330 : -95;
  const maidX = (X) => X > 500 ? -470 : -186;
  function sky(g, { x0, x1 }, X) {
    const W = x1 - x0, r = rng(5), sx = sunX(X);
    g.fillStyle = vgrad(g, 0, 430, [[0, "#1d1b52"], [0.2, "#43317f"], [0.42, "#8a4793"], [0.62, "#d9658a"], [0.8, "#ff9a74"], [0.93, "#ffc98a"], [1, "#ffe6b0"]]);
    g.fillRect(x0, 0, W, 460);
    glow(g, sx, 350, 420, "255,190,110", 0.55);
    for (let i = 0; i < W / 9; i++) {
      const y = r() ** 1.6 * 250;
      g.fillStyle = `rgba(255,240,225,${(0.95 - y / 280) * (0.35 + r() * 0.65)})`;
      circle(g, x0 + r() * W, y, 0.5 + r() * 1.3);
    }
    glow(g, -140, 118, 90, "255,235,205", 0.35);
    g.fillStyle = "#fff0cf";
    g.beginPath();
    g.arc(-140, 118, 24, 0.5, 0.5 + Math.PI * 1.32);
    g.arc(-131, 111, 20.5, 0.5 + Math.PI * 1.22, 0.62, true);
    g.fill();
    glow(g, sx, 338, 150, "255,240,190", 0.9);
    g.fillStyle = vgrad(g, 290, 390, [[0, "#fffbe0"], [1, "#ffb765"]]);
    circle(g, sx, 338, 47);
    const cl = (x, y, s, a) => {
      g.globalAlpha = a;
      g.fillStyle = vgrad(g, y - s * 1.3, y + s * 0.6, [[0, "#7d4a9a"], [0.55, "#e0759a"], [1, "#ffd09a"]]);
      g.save();
      g.translate(x, y);
      g.scale(1.5, 0.62);
      g.translate(-x, -y);
      P.cloud(g, x, y, s);
      g.restore();
      g.globalAlpha = a * 0.5;
      g.fillStyle = "#ffe2b0";
      oval(g, x, y + s * 0.3, s * 2.4, s * 0.05);
      g.globalAlpha = 1;
    };
    for (const [x, y, s, a] of [[-215, 218, 34, 0.8], [190, 182, 36, 0.75], [10, 262, 24, 0.6], [-60, 60, 20, 0.3], [215, 70, 22, 0.3]]) cl(x, y, s, a);
    for (let x = 330; x < 1500; x += 150 + r() * 120) {
      cl(x, 90 + r() * 190, 24 + r() * 34, 0.4 + r() * 0.4);
      cl(-x - 30, 90 + r() * 180, 24 + r() * 34, 0.4 + r() * 0.4);
    }
    g.fillStyle = "rgba(255,214,160,.35)";
    for (let i = 0; i < W / 40; i++) oval(g, x0 + r() * W, 290 + r() * 90, 40 + r() * 90, 1 + r() * 2.4);
  }
  const minare = (g, x, y, h, w) => {
    rr(g, x - w / 2, y - h, w, h, 1);
    g.fillRect(x - w, y - h * 0.72, w * 2, 2.5);
    g.fillRect(x - w * 0.9, y - h * 0.5, w * 1.8, 2.2);
    poly(g, x - w * 0.75, y - h, x, y - h - w * 4.2, x + w * 0.75, y - h);
  };
  function cami(g, x, y, s, a, b, n = 4) {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    g.fillStyle = vgrad(g, -100, 0, [[0, a], [1, b]]);
    const dome = (dx, dy, r) => {
      g.beginPath();
      g.ellipse(dx, dy, r, r * 0.86, 0, Math.PI, TAU);
      g.fill();
      g.fillRect(dx - 0.7, dy - r * 0.86 - r * 0.28, 1.4, r * 0.3);
    };
    minare(g, -62, 0, 104, 5);
    minare(g, 62, 0, 104, 5);
    if (n > 2) {
      minare(g, -86, 0, 80, 4.4);
      minare(g, 86, 0, 80, 4.4);
    }
    g.fillRect(-56, -26, 112, 28);
    g.fillRect(-36, -44, 72, 20);
    dome(0, -44, 32);
    dome(-34, -26, 17);
    dome(34, -26, 17);
    for (let i = -3; i < 4; i++) dome(i * 24, -14, 9);
    g.fillRect(-84, -14, 168, 16);
    g.fillStyle = "rgba(255,222,150,.9)";
    for (let i = -6; i < 7; i++) rr(g, i * 11 - 1.6, -10, 3.2, 7, 1.6);
    for (let i = -4; i < 5; i++) rr(g, i * 7.4 - 1, -40, 2, 6, 1);
    for (let i = -4; i < 5; i++) if (Math.abs(i) > 1) rr(g, i * 11 - 1.2, -23, 2.4, 6, 1.2);
    g.strokeStyle = "rgba(255,205,150,.65)";
    g.lineWidth = 1.6;
    g.beginPath();
    g.ellipse(0, -44, 31, 26.5, 0, Math.PI * 1.03, Math.PI * 1.45);
    g.stroke();
    g.restore();
  }
  const BR = { l: -690, r: -158, top: 262, deck: 362 };
  const cable = (x) => x < BR.l ? lerp(BR.top, BR.deck, clamp((BR.l - x) / 190)) : x > BR.r ? lerp(BR.top, BR.deck, clamp((x - BR.r) / 210)) : BR.deck - 8 - (BR.deck - 8 - BR.top) * ((x - (BR.l + BR.r) / 2) / ((BR.r - BR.l) / 2)) ** 2;
  function far(g, { x0, x1 }, X) {
    const W = x1 - x0, r = rng(21), sx = sunX(X), w1 = wave(3, 26, 190), w2 = wave(8, 20, 120);
    hills(g, x0, x1, (x) => 352 + w1(x) + 26 * smooth(300, 0, Math.abs(x + 330)), vgrad(g, 300, 410, [[0, "#c0688f"], [1, "#f5a089"]]));
    const h2 = (x) => 376 + w2(x) * 0.8 - 40 * smooth(60, 420, x) - 46 * smooth(-800, -1100, x) + 40 * smooth(420, 100, Math.abs(x + 420));
    const gr = vgrad(g, 310, 415, [[0, "#8c4f8d"], [1, "#d87a8b"]]);
    cami(g, 198, h2(198) + 8, 0.92, "#84498c", "#c56d8d", 2);
    cami(g, 560, h2(560) + 8, 1.5, "#7a4488", "#bd668b");
    cami(g, 930, h2(930) + 8, 1.05, "#84498c", "#c56d8d", 2);
    cami(g, 1240, h2(1240) + 8, 1.35, "#7a4488", "#bd668b");
    cami(g, -1080, h2(-1080) + 8, 1.2, "#84498c", "#c56d8d");
    hills(g, x0, x1, h2, gr);
    for (let x = x0; x < x1; x += 7 + r() * 9) {
      const y = h2(x) + 4 + r() * 16;
      if (y > 404) continue;
      g.fillStyle = `rgba(${120 + r() * 60 | 0},70,140,.55)`;
      g.fillRect(x, y - 9, 9, 14);
      g.fillStyle = `rgba(255,${205 + r() * 40 | 0},140,${0.5 + r() * 0.5})`;
      g.fillRect(x + 2, y - 5, 1.8, 2.4);
      if (r() > 0.5) g.fillRect(x + 5.4, y - 4, 1.8, 2.4);
    }
    g.fillStyle = vgrad(g, 402, 700, [[0, "#ffd59c"], [0.12, "#fba684"], [0.4, "#c9698c"], [0.75, "#7d4588"], [1, "#4c2f74"]]);
    g.fillRect(x0, 402, W, 300);
    glow(g, sx, 410, 230, "255,226,150", 0.7);
    for (let i = 0; i < W * 0.5; i++) {
      const y = 404 + r() ** 1.5 * 260, k = (y - 400) / 260;
      g.fillStyle = r() > 0.45 ? `rgba(255,220,170,${0.1 + r() * 0.22})` : `rgba(90,45,120,${0.05 + r() * 0.13})`;
      oval(g, x0 + r() * W, y, 5 + k * 34 * r(), 0.6 + k * 1.5);
    }
    for (let i = 0; i < 90; i++) {
      const k = r();
      g.fillStyle = `rgba(255,244,200,${0.75 - k * 0.5})`;
      oval(g, sx + (r() - 0.5) * (40 + k * 130), 405 + k * 230, 5 + r() * 22, 0.8 + k * 1.6);
    }
    g.strokeStyle = "#6b3b7e";
    g.lineWidth = 5;
    g.beginPath();
    g.moveTo(BR.l - 260, BR.deck + 2);
    g.quadraticCurveTo((BR.l + BR.r) / 2, BR.deck - 6, BR.r + 330, BR.deck + 2);
    g.stroke();
    g.strokeStyle = "rgba(255,190,150,.8)";
    g.lineWidth = 1.2;
    g.beginPath();
    g.moveTo(BR.l - 260, BR.deck - 1);
    g.quadraticCurveTo((BR.l + BR.r) / 2, BR.deck - 9, BR.r + 330, BR.deck - 1);
    g.stroke();
    g.strokeStyle = "rgba(107,59,126,.55)";
    g.lineWidth = 0.9;
    g.beginPath();
    for (let x = BR.l - 180; x < BR.r + 200; x += 13) {
      g.moveTo(x, cable(x));
      g.lineTo(x, BR.deck - 2);
    }
    g.stroke();
    g.strokeStyle = "#7a4488";
    g.lineWidth = 2.4;
    g.beginPath();
    for (let x = BR.l - 190; x <= BR.r + 210; x += 4) g.lineTo(x, cable(x));
    g.stroke();
    for (const x of [BR.l, BR.r]) {
      g.fillStyle = vgrad(g, 255, 410, [[0, "#6b3b7e"], [1, "#a9588a"]]);
      rr(g, x - 9, 256, 5, 152, 2);
      rr(g, x + 4, 256, 5, 152, 2);
      g.fillRect(x - 7, 262, 14, 5);
      g.fillRect(x - 7, 300, 14, 4);
      g.fillRect(x - 7, 338, 14, 4);
      g.fillStyle = "rgba(255,196,150,.75)";
      g.fillRect(x - 9, 258, 1.4, 146);
      g.fillRect(x + 4, 258, 1.4, 146);
    }
    g.save();
    g.translate(maidX(X), 474);
    g.scale(1.06, 1.06);
    g.fillStyle = "rgba(80,40,110,.35)";
    oval(g, 0, 9, 44, 5);
    g.fillStyle = vgrad(g, -4, 12, [[0, "#a5718b"], [1, "#6a4078"]]);
    g.beginPath();
    g.ellipse(0, 6, 34, 9, 0, Math.PI, TAU);
    g.fill();
    g.fillStyle = "#f6d9bf";
    rr(g, -25, -17, 32, 18, 1);
    g.fillStyle = "#c45c58";
    poly(g, -28, -16, -21, -25, 4, -25, 10, -16);
    g.fillStyle = (() => {
      const a = g.createLinearGradient(2, 0, 20, 0);
      a.addColorStop(0, "#fff1d8");
      a.addColorStop(1, "#c78d96");
      return a;
    })();
    g.fillRect(3, -48, 16, 49);
    g.fillStyle = "#8d5872";
    g.fillRect(0, -50, 22, 3);
    g.fillStyle = "#ffe9b5";
    g.fillRect(5, -60, 12, 10);
    g.fillStyle = "#8b4a63";
    g.fillRect(8.4, -60, 1.2, 10);
    g.fillRect(12.8, -60, 1.2, 10);
    g.fillStyle = vgrad(g, -76, -59, [[0, "#5b4a7d"], [1, "#8d6a94"]]);
    g.beginPath();
    g.moveTo(2, -59);
    g.quadraticCurveTo(9, -64, 11, -76);
    g.quadraticCurveTo(13, -64, 20, -59);
    g.fill();
    g.fillRect(10.5, -86, 1, 12);
    g.fillStyle = "#ffd98a";
    for (const x of [-21, -13, -5]) rr(g, x, -12, 4, 6, 2);
    rr(g, 9, -40, 4, 7, 2);
    rr(g, 9, -24, 4, 7, 2);
    glow(g, 11, -54, 34, "255,220,140", 0.7);
    g.fillStyle = "rgba(255,225,165,.35)";
    for (let i = 0; i < 9; i++) oval(g, 8 + (r() - 0.5) * 8, 16 + i * 7, 10 - i * 0.6, 1.3);
    g.restore();
  }
  const WALL = [["#f4a08a", "#d0707f"], ["#f7cf95", "#d99a7e"], ["#8fc0c0", "#6b8ba6"], ["#e98ba0", "#b95f8c"], ["#f6e0c4", "#cfa196"], ["#a99ad0", "#7d6bab"], ["#f0b46f", "#c97a63"], ["#9fcaa0", "#6f9791"]];
  function house(g, x, y, w, h, r) {
    const [a, b] = WALL[r() * WALL.length | 0], roof = r();
    const q = g.createLinearGradient(x, 0, x + w, 0);
    q.addColorStop(0, a);
    q.addColorStop(1, b);
    g.fillStyle = q;
    g.fillRect(x, y - h, w, h + 40);
    g.fillStyle = "rgba(75,35,95,.18)";
    g.fillRect(x + w - 4, y - h, 4, h + 40);
    g.fillStyle = "rgba(80,35,90,.22)";
    g.fillRect(x, y - h, w, 3.5);
    g.fillStyle = vgrad(g, y - h - 15, y - h + 1, [[0, "#ee8465"], [1, "#a8434f"]]);
    if (roof < 0.6) poly(g, x - 3, y - h + 1, x + 6, y - h - 13, x + w - 6, y - h - 13, x + w + 3, y - h + 1);
    else poly(g, x - 3, y - h + 1, x + w / 2, y - h - 17, x + w + 3, y - h + 1);
    g.fillStyle = "rgba(255,205,150,.55)";
    if (roof < 0.6) rr(g, x + 6, y - h - 14, w - 12, 1.8, 1);
    if (r() > 0.55) {
      g.fillStyle = "#8b4058";
      g.fillRect(x + w * 0.68, y - h - 20, 5, 11);
      g.fillStyle = "#c06a66";
      g.fillRect(x + w * 0.68 - 1, y - h - 21, 7, 2.4);
    }
    const n = w > 38 ? 3 : 2, step = w / n;
    if (r() > 0.5) {
      g.fillStyle = b;
      rr(g, x + w * 0.22, y - h + 8, w * 0.56, 22, 2);
      g.fillStyle = "rgba(255,235,205,.35)";
      g.fillRect(x + w * 0.22, y - h + 8, w * 0.56, 2);
    }
    for (let j = 0; j < h / 19 - 0.5; j++) for (let i = 0; i < n; i++) {
      const wx = x + step * (i + 0.5), wy = y - h + 12 + j * 19, on = r() > 0.38;
      g.fillStyle = "rgba(255,240,220,.6)";
      rr(g, wx - 4.4, wy - 1.4, 8.8, 12.4, 1.5);
      g.fillStyle = on ? "#ffe08e" : "#6d5287";
      rr(g, wx - 3.2, wy, 6.4, 10, 1.2);
      g.fillStyle = on ? "rgba(190,100,70,.5)" : "rgba(255,180,170,.3)";
      g.fillRect(wx - 0.5, wy, 1, 10);
      if (on) {
        g.fillStyle = "rgba(255,214,120,.16)";
        circle(g, wx, wy + 5, 9);
      }
    }
  }
  const tree = (g, x, y, s, c, r) => {
    for (let i = 0; i < 26; i++) {
      const a = r() * TAU, d = Math.sqrt(r()) * s, dy = Math.sin(a) * d * 0.8;
      g.fillStyle = dy < -s * 0.2 ? c[2] : dy < s * 0.25 ? c[1] : c[0];
      circle(g, x + Math.cos(a) * d, y - s * 0.8 + dy, s * (0.2 + r() * 0.16));
    }
  };
  const cypress = (g, x, y, h) => {
    const q = g.createLinearGradient(x - 7, 0, x + 7, 0);
    q.addColorStop(0, "#6e7a78");
    q.addColorStop(0.5, "#3f4f68");
    q.addColorStop(1, "#2f3558");
    g.fillStyle = q;
    g.beginPath();
    g.moveTo(x, y - h);
    g.bezierCurveTo(x + 10, y - h * 0.5, x + 9, y, x, y);
    g.bezierCurveTo(x - 9, y, x - 10, y - h * 0.5, x, y - h);
    g.fill();
  };
  const ERG = ["#a83f7f", "#de6aa0", "#ffa9c2"], YES = ["#3f4a68", "#5f7577", "#9aa37d"];
  function row(g, { x0, x1 }, k) {
    const r = rng(90 + k * 17), base = [578, 622, 664][k], L = [-128, -172, -212][k];
    const lift = (x) => (x > 0 ? 66 * smooth(300, 640, x) : 74 * smooth(-820, -1120, x)) * (1 - k * 0.42) - 8 * Math.sin(x / 90 + k);
    const land = (x) => x > L || x < -800 - k * -30;
    const seg = (a, b) => {
      g.beginPath();
      g.moveTo(a, base + 60);
      for (let x = a; x <= b; x += 6) g.lineTo(x, base - 26 - lift(x) + 40 * Math.max(smooth(a + 40, a, x) * (a > x0 ? 1 : 0), smooth(b - 40, b, x) * (b < x1 ? 1 : 0)));
      g.lineTo(b, base + 60);
      g.fill();
    };
    g.fillStyle = vgrad(g, base - 110, base + 40, [[0, "#7c5a80"], [1, "#583a70"]]);
    seg(L - 8, x1 + 6);
    if (x0 < -800) seg(x0, -770 + k * 30);
    for (let x = x0 - 10; x < x1; ) {
      const w = 28 + r() * 20, h = 42 + r() * 24;
      if (land(x) && land(x + w)) {
        const y = base - lift(x + w / 2), t = r();
        if (t < 0.14) {
          tree(g, x + w / 2, y - 6, 22, r() > 0.35 ? ERG : YES, r);
        } else {
          if (t > 0.84) cypress(g, x - 1, y - 20, 62 + r() * 22);
          house(g, x, y, w, h, r);
        }
      }
      x += w + (r() > 0.7 ? 5 : 1);
    }
    for (let x = x0; x < x1; x += 60 + r() * 130) if (land(x - 20) && land(x + 20)) tree(g, x, base - lift(x) + 6, 10 + r() * 7, r() > 0.4 ? ERG : YES, r);
  }
  function tower(g) {
    const x = KX, cyl = (w, a, b, c) => {
      const q = g.createLinearGradient(x - w, 0, x + w, 0);
      q.addColorStop(0, a);
      q.addColorStop(0.28, "#fff0d2");
      q.addColorStop(0.55, b);
      q.addColorStop(1, c);
      return q;
    };
    glow(g, x, 235, 190, "255,205,130", 0.45);
    g.fillStyle = cyl(40, "#ffc894", "#dba788", "#875578");
    poly(g, x - 37, 268, x + 37, 268, x + 42, 600, x - 42, 600);
    const r = rng(4);
    for (let y = 274; y < 590; y += 9) for (let i = -4 + (y / 9 & 1) * 0.5; i < 4; i++) {
      const t = r();
      g.fillStyle = t > 0.55 ? `rgba(255,238,205,${0.05 + r() * 0.22})` : `rgba(120,65,95,${0.04 + r() * 0.16})`;
      const a = Math.sin(i / 4.6 * 1.5) * 38;
      rr(g, x + a, y, Math.max(2, 9 * Math.cos(i / 4.6 * 1.4)), 7.4, 1.5);
    }
    g.fillStyle = "rgba(110,55,95,.35)";
    g.fillRect(x - 38, 268, 76, 7);
    g.fillStyle = "rgba(255,240,210,.55)";
    g.fillRect(x - 39, 330, 78, 2.6);
    g.fillStyle = "rgba(110,55,95,.25)";
    g.fillRect(x - 39, 333, 78, 3);
    const win = (a, y, w, h) => {
      g.fillStyle = "#8a5570";
      rr(g, x + a - w / 2 - 1.8, y - 1.8, w + 3.6, h + 2.6, w / 2 + 2);
      g.fillStyle = "#ffdf8c";
      rr(g, x + a - w / 2, y, w, h, w / 2);
      glow(g, x + a, y + h / 2, 16, "255,215,130", 0.5);
    };
    win(-20, 290, 6, 14);
    win(0, 290, 7, 15);
    win(20, 290, 6, 14);
    win(-14, 350, 6, 13);
    win(12, 350, 6, 13);
    win(0, 408, 7, 14);
    g.fillStyle = cyl(47, "#f0b58c", "#c48d80", "#6f4570");
    poly(g, x - 38, 270, x - 47, 256, x + 47, 256, x + 38, 270);
    rr(g, x - 48, 250, 96, 7, 2);
    g.fillStyle = cyl(38, "#ffcf9d", "#e0ac8c", "#8c5a7b");
    g.fillRect(x - 38, 200, 76, 50);
    for (const a of [-29, -15.5, 0, 15.5, 29]) {
      const w = 10 - Math.abs(a) * 0.13;
      g.fillStyle = "#7c4a68";
      rr(g, x + a - w / 2 - 1.5, 208, w + 3, 34, 7);
      g.fillStyle = vgrad(g, 209, 242, [[0, "#ffbf63"], [1, "#fff0b4"]]);
      rr(g, x + a - w / 2, 210, w, 32, 6);
      g.fillStyle = "rgba(140,75,80,.6)";
      g.fillRect(x + a - 0.5, 210, 1, 32);
    }
    g.strokeStyle = "#6f4570";
    g.lineWidth = 1.2;
    g.beginPath();
    for (let a = -46; a <= 46; a += 5.1) {
      g.moveTo(x + a, 238);
      g.lineTo(x + a, 250);
    }
    g.moveTo(x - 47, 238);
    g.lineTo(x + 47, 238);
    g.stroke();
    g.fillStyle = cyl(45, "#e08a86", "#7a6396", "#40376e");
    g.fillRect(x - 43, 195, 86, 6);
    g.beginPath();
    g.moveTo(x - 45, 197);
    g.quadraticCurveTo(x - 16, 158, x, 108);
    g.quadraticCurveTo(x + 16, 158, x + 45, 197);
    g.fill();
    g.strokeStyle = "rgba(50,35,90,.25)";
    g.lineWidth = 1;
    g.beginPath();
    for (const a of [-28, -14, 0, 14, 28]) {
      g.moveTo(x, 112);
      g.quadraticCurveTo(x + a * 0.4, 158, x + a, 196);
    }
    g.stroke();
    g.strokeStyle = "rgba(255,214,170,.9)";
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(x - 43, 195);
    g.quadraticCurveTo(x - 15.5, 158, x - 0.6, 112);
    g.stroke();
    g.fillStyle = "#ffd98a";
    g.fillRect(x - 1, 90, 2, 20);
    circle(g, x, 104, 3.4);
    circle(g, x, 96, 2.2);
    g.beginPath();
    g.arc(x, 84, 5, 0.4, 4.6);
    g.arc(x + 1.6, 83, 4, 4.4, 0.6, true);
    g.fill();
  }
  const FUR = [[0, "#e0b490"], [0.4, "#b48f86"], [1, "#77597a"]], STR = "rgba(78,50,82,.62)";
  function fur(g, n, x, y, w, h, dir, seed) {
    const r = rng(seed);
    g.lineCap = "round";
    for (let i = 0; i < n; i++) {
      const a = x + r() * w, b = y + r() * h, d = dir(a, b) + (r() - 0.5) * 0.7, l = 5 + r() * 8;
      g.strokeStyle = r() > 0.5 ? `rgba(255,226,190,${0.1 + r() * 0.2})` : `rgba(80,45,85,${0.06 + r() * 0.14})`;
      g.lineWidth = 0.7 + r();
      g.beginPath();
      g.moveTo(a, b);
      g.lineTo(a + Math.cos(d) * l, b + Math.sin(d) * l);
      g.stroke();
    }
  }
  function bodyPath(g) {
    g.beginPath();
    g.moveTo(-140, 245);
    g.bezierCurveTo(-180, 120, -110, 30, -10, 18);
    g.bezierCurveTo(60, 8, 110, 24, 145, 62);
    g.bezierCurveTo(200, 110, 200, 200, 180, 245);
    g.closePath();
  }
  const stripe = (g, x, y, x2, y2, bend, w) => {
    const mx = (x + x2) / 2 + bend, my = (y + y2) / 2;
    g.beginPath();
    g.moveTo(x, y);
    g.quadraticCurveTo(mx + w, my, x2, y2);
    g.quadraticCurveTo(mx - w, my, x, y);
    g.fill();
  };
  function body(g) {
    bodyPath(g);
    g.save();
    g.clip();
    g.fillStyle = vgrad(g, 10, 245, FUR);
    g.fillRect(-190, 0, 400, 250);
    glow(g, -90, 60, 170, "255,196,140", 0.5);
    g.fillStyle = STR;
    for (let i = 0; i < 11; i++) {
      const x = -112 + i * 28;
      stripe(g, x, 8 + Math.abs(i - 5) * 5, x + (i - 5) * 9, 175 + i % 2 * 30, (i - 5) * 9, 9 + i % 3 * 2);
    }
    fur(g, 900, -170, 10, 370, 230, (x) => Math.PI / 2 - x / 260, 3);
    g.fillStyle = vgrad(g, 130, 245, [[0, "rgba(70,35,90,0)"], [1, "rgba(60,30,85,.6)"]]);
    g.fillRect(-190, 100, 400, 150);
    g.restore();
    g.strokeStyle = "rgba(255,221,170,.9)";
    g.lineWidth = 3.4;
    g.lineCap = "round";
    g.beginPath();
    g.moveTo(-134, 128);
    g.bezierCurveTo(-118, 62, -76, 28, -10, 19.5);
    g.bezierCurveTo(50, 11, 96, 22, 130, 48);
    g.stroke();
    g.save();
    g.translate(72, 14);
    g.rotate(0.16);
    g.fillStyle = "#c7b3cc";
    poly(g, 8, -6, 25, -5, 10, 1);
    g.fillStyle = "#fff4e6";
    oval(g, 0, -6, 13, 8);
    circle(g, -10, -15, 6);
    g.fillStyle = "#b7a4c4";
    oval(g, 4, -8, 10, 5, 0.15);
    g.fillStyle = "#ffa24d";
    poly(g, -15, -16, -23, -13, -15, -12.5);
    g.strokeStyle = "#5a3a5c";
    g.lineWidth = 1.2;
    g.beginPath();
    g.arc(-11.5, -16, 1.8, 0.2, 2.9);
    g.stroke();
    g.restore();
  }
  function arm(g) {
    const p = () => {
      g.beginPath();
      g.moveTo(-62, 28);
      g.bezierCurveTo(0, 0, 60, 8, 92, 0);
      g.bezierCurveTo(122, -8, 142, 10, 138, 30);
      g.bezierCurveTo(134, 52, 104, 50, 84, 50);
      g.bezierCurveTo(30, 56, -4, 74, -40, 74);
      g.bezierCurveTo(-78, 74, -84, 40, -62, 28);
      g.closePath();
    };
    g.save();
    g.translate(0, 7);
    g.fillStyle = "rgba(80,35,85,.35)";
    p();
    g.fill();
    g.restore();
    p();
    g.save();
    g.clip();
    g.fillStyle = vgrad(g, -4, 76, [[0, "#dcb091"], [0.55, "#a98383"], [1, "#76587a"]]);
    g.fillRect(-70, -10, 220, 95);
    g.fillStyle = STR;
    for (const x of [14, 38, 62]) stripe(g, x, -4, x - 8, 48, 6, 7);
    fur(g, 260, -60, -2, 190, 78, () => 0.1, 8);
    g.fillStyle = "#fff0dc";
    g.beginPath();
    g.moveTo(98, -10);
    g.quadraticCurveTo(88, 24, 98, 60);
    g.lineTo(150, 60);
    g.lineTo(150, -10);
    g.fill();
    g.fillStyle = vgrad(g, 18, 54, [[0, "rgba(180,105,140,0)"], [1, "rgba(180,105,140,.5)"]]);
    g.fillRect(86, 18, 64, 40);
    g.restore();
    g.strokeStyle = "rgba(150,95,115,.7)";
    g.lineWidth = 2;
    g.lineCap = "round";
    g.beginPath();
    for (const y of [15, 27]) {
      g.moveTo(138, y);
      g.quadraticCurveTo(128, y - 1, 121, y + 2);
    }
    g.stroke();
    g.strokeStyle = "rgba(255,226,180,.75)";
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(20, 9);
    g.quadraticCurveTo(64, 8, 92, 1.4);
    g.quadraticCurveTo(116, -4, 129, 7);
    g.stroke();
  }
  function paw(g) {
    g.fillStyle = "rgba(70,30,85,.35)";
    oval(g, -92, 72, 38, 20);
    g.fillStyle = vgrad(g, 44, 88, [[0, "#fff3e2"], [1, "#d9a9a8"]]);
    oval(g, -96, 66, 37, 20);
    g.strokeStyle = "rgba(150,95,115,.7)";
    g.lineWidth = 2;
    g.lineCap = "round";
    g.beginPath();
    for (const x of [-108, -94]) {
      g.moveTo(x, 84);
      g.quadraticCurveTo(x + 1, 76, x + 3, 72);
    }
    g.stroke();
  }
  function ear(g) {
    g.fillStyle = vgrad(g, -52, 14, [[0, "#8a6a7c"], [1, "#c79f8c"]]);
    g.beginPath();
    g.moveTo(-30, 12);
    g.bezierCurveTo(-28, -20, -18, -46, -9, -52);
    g.bezierCurveTo(4, -48, 24, -20, 30, 12);
    g.fill();
    g.fillStyle = vgrad(g, -40, 10, [[0, "#d9758c"], [1, "#ffb9ae"]]);
    g.beginPath();
    g.moveTo(-17, 10);
    g.bezierCurveTo(-17, -14, -12, -34, -7, -38);
    g.bezierCurveTo(3, -32, 15, -12, 18, 10);
    g.fill();
    g.strokeStyle = "rgba(255,238,215,.75)";
    g.lineWidth = 1.6;
    g.lineCap = "round";
    g.beginPath();
    for (const a of [-10, -3, 4]) {
      g.moveTo(a, 10);
      g.lineTo(a * 0.7 - 3, -14);
    }
    g.stroke();
    g.strokeStyle = "rgba(255,220,170,.9)";
    g.lineWidth = 2.4;
    g.beginPath();
    g.moveTo(-29, 8);
    g.bezierCurveTo(-27, -20, -18, -44, -10, -50.5);
    g.stroke();
  }
  const headPath = (g) => {
    g.beginPath();
    g.moveTo(0, -60);
    g.bezierCurveTo(52, -62, 84, -28, 86, 8);
    g.bezierCurveTo(88, 46, 48, 62, 0, 62);
    g.bezierCurveTo(-48, 62, -88, 46, -86, 8);
    g.bezierCurveTo(-84, -28, -52, -62, 0, -60);
  };
  function head(g) {
    g.save();
    g.translate(6, 9);
    g.fillStyle = "rgba(70,30,85,.32)";
    headPath(g);
    g.fill();
    g.restore();
    headPath(g);
    g.save();
    g.clip();
    g.fillStyle = vgrad(g, -60, 62, [[0, "#dcb08f"], [0.6, "#c39a89"], [1, "#a07b85"]]);
    g.fillRect(-90, -64, 180, 130);
    glow(g, -60, -20, 110, "255,208,155", 0.6);
    fur(g, 420, -88, -60, 176, 122, (x, y) => Math.atan2(y - 10, x), 6);
    g.fillStyle = STR;
    for (const s of [-1, 1]) {
      stripe(g, s * 10, -62, s * 9, -24, s * 2, 5);
      stripe(g, s * 27, -60, s * 22, -26, s * 5, 5);
      for (const [y, l] of [[-2, 26], [14, 30], [30, 22]]) {
        g.beginPath();
        g.moveTo(s * 92, y - 5);
        g.quadraticCurveTo(s * 76, y - 4, s * (90 - l), y + 3);
        g.quadraticCurveTo(s * 76, y + 5, s * 92, y + 6);
        g.fill();
      }
    }
    stripe(g, 0, -62, 0, -30, 0, 4);
    g.fillStyle = "#fff1de";
    oval(g, -18, 30, 27, 21);
    oval(g, 18, 30, 27, 21);
    oval(g, 0, 50, 22, 16);
    g.beginPath();
    g.moveTo(-9, 16);
    g.quadraticCurveTo(0, -30, 9, 16);
    g.fill();
    g.fillStyle = "rgba(255,120,125,.38)";
    oval(g, -55, 27, 14, 9);
    oval(g, 55, 27, 14, 9);
    g.restore();
    g.strokeStyle = "rgba(255,226,180,.9)";
    g.lineWidth = 3;
    g.lineCap = "round";
    g.beginPath();
    g.moveTo(-85, 4);
    g.bezierCurveTo(-82, -28, -52, -60, -4, -58.6);
    g.stroke();
    g.fillStyle = "#ef7f8d";
    g.beginPath();
    g.moveTo(-8, 12);
    g.quadraticCurveTo(0, 8.5, 8, 12);
    g.quadraticCurveTo(6, 20, 0, 21);
    g.quadraticCurveTo(-6, 20, -8, 12);
    g.fill();
    g.fillStyle = "rgba(255,255,255,.6)";
    oval(g, -2.5, 13, 2.6, 1.3);
    g.strokeStyle = "#6a3f58";
    g.lineWidth = 2.6;
    g.beginPath();
    g.moveTo(-15, 28);
    g.quadraticCurveTo(-7, 36, 0, 27);
    g.quadraticCurveTo(7, 36, 15, 28);
    g.moveTo(0, 21);
    g.lineTo(0, 27);
    g.stroke();
    g.fillStyle = "rgba(120,70,90,.5)";
    for (const s of [-1, 1]) for (const [a, b] of [[20, 27], [27, 32], [19, 35]]) circle(g, s * a, b, 1.2);
    g.strokeStyle = "rgba(255,250,240,.85)";
    g.lineWidth = 1.3;
    g.beginPath();
    for (const s of [-1, 1]) for (const [a, b] of [[12, -6], [27, 3], [40, 14]]) {
      g.moveTo(s * 30, 25 + a * 0.2);
      g.quadraticCurveTo(s * 66, 14 + a * 0.6, s * 100, a + b);
    }
    g.stroke();
  }
  const lid = (c, x, y) => {
    c.beginPath();
    c.moveTo(x - 17, y - 1);
    c.quadraticCurveTo(x, y + 13, x + 17, y - 1);
    c.moveTo(x - 14, y + 2);
    c.lineTo(x - 19, y + 6);
    c.moveTo(x + 14, y + 2);
    c.lineTo(x + 19, y + 6);
  };
  function tail(c, t) {
    const sw = Math.sin(t * 1.1), fl = Math.sin(t * 1.1 - 0.9), pts = [[268, 512], [292, 594], [205, 606 + sw * 3], [150, 602 + sw * 5], [104 + sw * 5, 590 + fl * 6], [84 + fl * 8, 556 + fl * 9]];
    const q = (u) => {
      const n = pts.length - 1, a = pts.map((p) => p.slice());
      for (let k = n; k > 0; k--) for (let i = 0; i < k; i++) {
        a[i][0] += (a[i + 1][0] - a[i][0]) * u;
        a[i][1] += (a[i + 1][1] - a[i][1]) * u;
      }
      return a[0];
    };
    const Q = [];
    for (let i = 0; i <= 22; i++) Q.push(q(i / 22));
    const line = (w, col, dy, a = 0, b = 22) => {
      c.lineWidth = w;
      c.strokeStyle = col;
      c.beginPath();
      for (let i = a; i <= b; i++) c.lineTo(Q[i][0], Q[i][1] + dy);
      c.stroke();
    };
    c.lineCap = c.lineJoin = "round";
    line(35, "rgba(60,25,75,.3)", 7);
    line(34, "#80607c", 1.5);
    line(28, "#a98385", -1);
    line(15, "#cfa38c", -5);
    c.lineCap = "butt";
    for (let i = 3; i < 19; i += 3) line(32, "rgba(78,50,82,.55)", 0, i, i + 1);
    c.lineCap = "round";
    line(30, "#fff0dc", 0, 20, 22);
    line(4, "rgba(255,228,185,.6)", -13, 6, 18);
  }
  function near(g, { x0, x1 }) {
    row(g, { x0, x1 }, 2);
    const r = rng(71), W = x1 - x0;
    g.fillStyle = vgrad(g, 666, 1e3, [[0, "#643c80"], [0.1, "#6c3f80"], [0.4, "#452e70"], [1, "#241d50"]]);
    g.fillRect(x0, 672, W, 330);
    const quay = (a, b) => {
      g.fillStyle = vgrad(g, 658, 678, [[0, "#f0bd9c"], [0.3, "#b57f8b"], [1, "#63407a"]]);
      rr(g, a, 660, b - a, 17, 5);
      for (let x = a + 24; x < b - 10; x += 62) {
        g.fillStyle = "#4b3166";
        g.fillRect(x - 1, 634, 2, 27);
        g.fillStyle = "#fff0b8";
        circle(g, x, 632, 3.4);
        glow(g, x, 632, 26, "255,214,130", 0.6);
        for (let i = 0; i < 9; i++) {
          g.fillStyle = `rgba(255,214,140,${0.42 - i * 0.042})`;
          oval(g, x + (r() - 0.5) * 6, 684 + i * 11, 7 + r() * 8, 1.6);
        }
      }
    };
    quay(-222, x1 + 10);
    if (x0 < -800) quay(x0 - 10, -712);
    for (let x = x0; x < x1; x += 13 + r() * 16) if (x > -205 || x < -730) {
      g.fillStyle = `rgba(${["255,190,140", "255,150,160", "190,170,230", "255,220,160"][r() * 4 | 0]},${0.05 + r() * 0.07})`;
      for (let i = 0; i < 6; i++) oval(g, x + (r() - 0.5) * 8, 682 + i * 13, 9 + r() * 7, 3);
    }
    for (let i = 0; i < W * 0.3; i++) {
      const y = 680 + r() * 300;
      g.fillStyle = `rgba(255,190,190,${0.03 + r() * 0.07})`;
      oval(g, x0 + r() * W, y, 14 + r() * 40, 1 + r() * 1.4);
    }
  }
  function ferry(g) {
    g.fillStyle = "rgba(40,20,70,.3)";
    oval(g, 0, 3, 94, 6);
    g.fillStyle = "#3c2d5e";
    g.beginPath();
    g.moveTo(-88, -20);
    g.quadraticCurveTo(-82, 0, -70, 2);
    g.lineTo(72, 2);
    g.quadraticCurveTo(88, -4, 98, -24);
    g.closePath();
    g.fill();
    g.fillStyle = "#e06a62";
    g.beginPath();
    g.moveTo(-81, -4);
    g.lineTo(-70, 2);
    g.lineTo(72, 2);
    g.lineTo(82, -4);
    g.fill();
    g.fillStyle = vgrad(g, -54, -14, [[0, "#fff3df"], [1, "#e4b7ac"]]);
    g.beginPath();
    g.moveTo(-89, -26);
    g.lineTo(99, -30);
    g.lineTo(93, -14);
    g.lineTo(-86, -14);
    g.fill();
    rr(g, -70, -42, 136, 24, 4);
    rr(g, -56, -57, 100, 18, 4);
    rr(g, 22, -70, 24, 16, 4);
    g.fillStyle = "#c0716f";
    rr(g, -74, -43, 144, 3, 1.5);
    rr(g, -60, -59, 108, 3, 1.5);
    rr(g, 18, -72, 32, 3, 1.5);
    g.fillStyle = "#ffd877";
    for (let x = -62; x < 60; x += 11) rr(g, x, -37, 7.4, 8, 2);
    for (let x = -50; x < 40; x += 11) rr(g, x, -53, 7.4, 8, 2);
    rr(g, 26, -66, 7, 7, 1.5);
    rr(g, 35, -66, 7, 7, 1.5);
    g.fillStyle = "rgba(255,190,160,.5)";
    g.fillRect(-86, -21, 178, 1.4);
    g.fillStyle = "#f4b548";
    g.beginPath();
    g.moveTo(-26, -58);
    g.lineTo(-23, -88);
    g.lineTo(-5, -88);
    g.lineTo(-6, -58);
    g.fill();
    g.fillStyle = "#3c2d5e";
    rr(g, -24.5, -91, 21, 8, 2);
    g.fillStyle = "#e2574f";
    heart(g, -14.5, -72, 5.4);
    g.strokeStyle = "rgba(80,45,100,.8)";
    g.lineWidth = 1;
    g.beginPath();
    g.moveTo(34, -72);
    g.lineTo(34, -92);
    g.moveTo(34, -90);
    g.lineTo(96, -30);
    g.moveTo(34, -90);
    g.lineTo(-86, -28);
    g.stroke();
    glow(g, 0, -36, 100, "255,214,130", 0.28);
    g.fillStyle = "#ffe9ad";
    for (let i = 0; i < 9; i++) circle(g, lerp(34, 96, i / 8), lerp(-90, -30, i / 8) + 3 * Math.sin(i / 8 * 3.1), 1.5);
  }
  const dalga = (() => {
    const r = rng(12);
    return Array.from({ length: 46 }, () => [r(), r(), r(), r()]);
  })();
  const yaprak = (() => {
    const r = rng(44);
    return Array.from({ length: 11 }, () => [r(), r(), r(), r()]);
  })();
  WORLDS[2] = {
    name: "İstanbul Akşamı",
    place: "Türkiye",
    music: 2,
    theme: { ink: "#4a2556", accent: "#f0647a", accent2: "#ffb75e", paper: "#fff3e2", top: "#ee8a68", topLight: "#ffc08c", topDark: "#bd5560", soil: "#8f5577", soilDark: "#5f3762", soilLight: "#b9788b", water: "#8a5aa8", light: "255,214,140", dark: true },
    back(c, v) {
      const { X, t, cam } = v, hx = -cam * HF;
      P.layer(c, v, "w2-gok", 0.03, (g, b) => sky(g, b, X), 0, 460);
      P.layer(c, v, "w2-uzak", 0.1, (g, b) => far(g, b, X), 170, 702);
      c.save();
      c.translate(-cam * 0.1, 0);
      for (let j = 0; j < 3; j++) {
        c.fillStyle = ["#fff2b8", "#ffc7e0", "#ffdb8a"][j];
        c.globalAlpha = 0.6 + 0.4 * Math.sin(t * 2.2 + j * 2.1);
        c.beginPath();
        for (let x = -870 + j * 14; x < 50; x += 42) if (Math.abs(x) < X + 40) {
          const y = cable(x);
          c.moveTo(x + 2.3, y);
          c.arc(x, y, 2.3, 0, TAU);
        }
        c.fill();
      }
      c.fillStyle = "#ffe9b8";
      const sx = sunX(X);
      for (let i = 0; i < 26; i++) {
        const [a, b, d, e2] = dalga[i], y = 410 + a * 225, al = Math.sin(t * (1 + d) + e2 * 9);
        if (al < 0) continue;
        c.globalAlpha = al * 0.7;
        oval(c, i < 14 ? sx + (b - 0.5) * (50 + a * 150) : (b - 0.5) * 2 * X, y, 5 + a * 20 * al, 1 + a);
      }
      c.globalAlpha = 1;
      c.restore();
      martilar(c, t, X, cam);
      const br = Math.sin(t * 1.35), tw = t % 7.3, twitch = tw < 0.55 ? Math.sin(tw * 34) * 0.16 * (1 - tw / 0.55) : 0;
      c.save();
      c.translate(90 + hx, 580);
      c.scale(1 + br * 6e-3, 1 + br * 0.018);
      c.translate(0, -245);
      spr(c, v, "govde", 205, -8, 250, body);
      c.restore();
      P.layer(c, v, "w2-kule", HF, (g, b) => {
        row(g, b, 0);
        tower(g);
      }, 60, 640);
      c.save();
      c.translate(hx, 0);
      c.save();
      c.translate(0, 470 + br * 0.8);
      spr(c, v, "kol", 150, -14, 92, arm);
      spr(c, v, "pati", 150, 20, 100, paw);
      c.restore();
      c.save();
      c.translate(-42, 460 - br * 2.6);
      c.rotate(-0.05 + br * 8e-3);
      for (const s of [-1, 1]) {
        c.save();
        c.translate(s * 50, -40);
        c.rotate(s * 0.2 + (s > 0 ? twitch : -twitch * 0.25));
        c.scale(s, 1);
        spr(c, v, "kulak" + s, 34, -56, 16, ear);
        c.restore();
      }
      spr(c, v, "kafa", 104, -66, 74, head);
      const e = t % 13, op = smooth(5.2, 5.7, e) * (1 - smooth(8, 8.4, e));
      c.strokeStyle = "#56304e";
      c.lineWidth = 3.4;
      c.lineCap = "round";
      lid(c, -36, 0);
      if (op < 0.3) {
        c.moveTo(19, -1);
        c.quadraticCurveTo(36, 12, 53, -1);
        c.moveTo(50, 1);
        c.lineTo(55, 5);
      }
      c.stroke();
      if (op >= 0.3) {
        c.fillStyle = "#56304e";
        oval(c, 36, 1, 18.5, 15.5 * op);
        c.fillStyle = "#c4dc6c";
        oval(c, 36, 1.6, 15.6, 13 * op);
        c.fillStyle = "#ffe98a";
        oval(c, 36, 6, 10, 7 * op);
        c.fillStyle = "#2f1a3a";
        oval(c, 36 + Math.sin(t * 1.7) * 3, 1.6, 6.4, 11 * op);
        c.fillStyle = "#fff";
        circle(c, 40, -3.5 * op, 3 * op);
        circle(c, 32, 6 * op, 1.4);
      } else {
        const b = 0.5 - 0.5 * br;
        c.globalAlpha = 0.55;
        c.fillStyle = "#fff";
        circle(c, 13, 25 + b * 3, 3 + b * 9);
        c.globalAlpha = 0.9;
        oval(c, 10 - b * 2, 22, 1.6 + b, 1 + b);
        c.globalAlpha = 1;
      }
      c.restore();
      c.restore();
      P.layer(c, v, "w2-sira1", HF, (g, b) => row(g, b, 1), 480, 684);
      P.layer(c, v, "w2-on", HF, near, 540, 1e3);
      c.save();
      c.translate(hx, 0);
      tail(c, t);
      c.restore();
      c.fillStyle = "#ffd9a8";
      for (let i = 26; i < 46; i++) {
        const [a, b, d, e2] = dalga[i], al = Math.sin(t * (0.8 + d) + e2 * 9);
        if (al < 0) continue;
        c.globalAlpha = al * 0.4;
        oval(c, (b - 0.5) * 2.2 * X + hx, 686 + a * 130, 8 + 20 * al * d, 1.6);
      }
      c.globalAlpha = 1;
      const span = 2 * X + 420, fx = (t * 13 + X * 0.55) % span - X - 210, fy = 700 + Math.sin(t * 1.2) * 2;
      c.save();
      c.translate(fx, fy);
      c.rotate(Math.sin(t * 0.9) * 0.012);
      spr(c, v, "vapur", 106, -140, 12, ferry);
      c.restore();
      for (let i = 0; i < 8; i++) {
        const k = (t * 0.13 + i / 8) % 1;
        c.globalAlpha = Math.min(1, k * 8) * (1 - k) * 0.85;
        c.fillStyle = i & 1 ? "#ffd3dc" : "#fff0ea";
        heart(c, fx - 14 - k * 74 + Math.sin(k * 9 + i) * 7, fy - 96 - k * 165, 4 + k * 13);
      }
      c.globalAlpha = 1;
    },
    front(c, v) {
      const { X, t, cam } = v;
      c.fillStyle = "#ffb3cc";
      for (const [a, b, d, e] of yaprak) {
        const k = (t * (0.035 + d * 0.03) + a) % 1, x = ((b * 2 * X + t * 16 + e * 60 - cam * 0.9) % (2 * X + 40) + 2 * X + 40) % (2 * X + 40) - X - 20 + Math.sin(t + e * 9) * 16;
        c.globalAlpha = 0.75 * Math.sin(k * Math.PI);
        oval(c, x, k * 1e3, 5 + d * 2.5, 2 + 2.4 * Math.abs(Math.sin(t * 1.6 + e * 9)), t * 0.8 + e * 6);
      }
      c.globalAlpha = 1;
    }
  };
  function martilar(c, t, X, cam) {
    c.fillStyle = "#fff1e6";
    for (let i = 0; i < 6; i++) {
      const s = 7 + i % 3 * 4, W = 2 * X + 120, x = ((i * 173 + t * (11 + i * 2)) % W + W) % W - X - 60 - cam * 0.12, y = 150 + i * 67 % 150 + Math.sin(t * 0.6 + i * 2) * 14, f = Math.sin(t * (3 + i * 0.3) + i) * (Math.sin(t * 0.4 + i) > -0.2 ? 1 : 0.15);
      c.globalAlpha = 0.9;
      c.beginPath();
      c.moveTo(x, y);
      c.quadraticCurveTo(x - s, y - s * (0.7 + f * 0.5), x - s * 2.2, y - s * f * 0.9);
      c.quadraticCurveTo(x - s, y - s * (0.35 + f * 0.4), x, y + s * 0.35);
      c.quadraticCurveTo(x + s, y - s * (0.35 + f * 0.4), x + s * 2.2, y - s * f * 0.9);
      c.quadraticCurveTo(x + s, y - s * (0.7 + f * 0.5), x, y);
      c.fill();
    }
    c.globalAlpha = 1;
  }
})();
