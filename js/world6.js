(() => {
  const { rng, lerp, clamp, TAU, vgrad, glow, hills, wave, circle, oval, rr, layer } = P;
  const mk = (w, h, k, paint) => {
    const c = document.createElement("canvas");
    c.width = Math.ceil(w * k);
    c.height = Math.ceil(h * k);
    const g = c.getContext("2d");
    g.scale(k, k);
    paint(g);
    return c;
  };
  const dot = (col) => mk(64, 64, 1, (g) => glow(g, 32, 32, 32, col, 1));
  const LAKE = 592;
  let S;
  P.tazelenince(() => {
    S = null;
  });
  function ray(stops) {
    const W = 48, H = 256, c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const g = c.getContext("2d"), im = g.createImageData(W, H);
    for (let y = 0; y < H; y++) {
      const u = 1 - y / (H - 1);
      const a = u < 0.1 ? Math.pow(u / 0.1, 1.6) : Math.pow(1 - (u - 0.1) / 0.9, 1.7);
      let i = 0;
      while (i < stops.length - 2 && u > stops[i + 1][0]) i++;
      const [p, A] = stops[i], [q, B] = stops[i + 1], k = clamp((u - p) / (q - p));
      for (let x = 0; x < W; x++) {
        const d = (x - W / 2 + 0.5) / (W / 2), n = (y * W + x) * 4;
        im.data[n] = lerp(A[0], B[0], k);
        im.data[n + 1] = lerp(A[1], B[1], k);
        im.data[n + 2] = lerp(A[2], B[2], k);
        im.data[n + 3] = 255 * a * (0.87 + 0.13 * Math.sin(x * 1.1)) * Math.pow(Math.max(0, 1 - d * d), 2);
      }
    }
    g.putImageData(im, 0, 0);
    return c;
  }
  const DW = 460, DH = 560, DK = 1, OX = 170, OY = 548, DS = 0.9;
  function limb(g, x0, y0, x1, y1, a, b) {
    const d = Math.atan2(y1 - y0, x1 - x0) + Math.PI / 2, c = Math.cos(d), s = Math.sin(d);
    g.beginPath();
    g.moveTo(x0 + c * a, y0 + s * a);
    g.lineTo(x1 + c * b, y1 + s * b);
    g.arc(x1, y1, b, d, d + Math.PI, true);
    g.lineTo(x0 - c * a, y0 - s * a);
    g.arc(x0, y0, a, d + Math.PI, d, true);
    g.fill();
  }
  function bodyPath(g) {
    g.beginPath();
    g.moveTo(-104, -226);
    g.bezierCurveTo(-84, -258, -40, -250, -4, -243);
    g.bezierCurveTo(34, -240, 58, -252, 72, -276);
    g.bezierCurveTo(84, -298, 88, -318, 97, -338);
    g.bezierCurveTo(108, -350, 128, -342, 128, -322);
    g.bezierCurveTo(124, -292, 122, -262, 114, -232);
    g.bezierCurveTo(108, -196, 88, -172, 58, -166);
    g.bezierCurveTo(24, -156, -26, -158, -52, -172);
    g.bezierCurveTo(-72, -164, -92, -166, -102, -182);
    g.bezierCurveTo(-112, -198, -112, -214, -104, -226);
    g.closePath();
  }
  const paintBody = (g) => {
    g.translate(OX, OY);
    g.fillStyle = "#f4fffb";
    g.beginPath();
    g.moveTo(-98, -236);
    g.quadraticCurveTo(-132, -238, -128, -204);
    g.quadraticCurveTo(-116, -204, -100, -212);
    g.fill();
    bodyPath(g);
    g.fillStyle = vgrad(g, -340, -150, [[0, "#ffffff"], [0.3, "#d9fff2"], [0.62, "#8ff3e2"], [1, "#86a4ff"]]);
    g.fill();
    g.save();
    g.clip();
    glow(g, 0, -140, 110, "110,90,240", 0.55);
    glow(g, -92, -170, 60, "120,110,250", 0.4);
    g.strokeStyle = vgrad(g, -340, -185, [[0, "rgba(255,255,255,.34)"], [0.6, "rgba(255,255,255,.3)"], [1, "rgba(255,255,255,0)"]]);
    for (const w of [22, 13, 6]) {
      g.lineWidth = w;
      bodyPath(g);
      g.stroke();
    }
    const r = rng(5);
    g.lineWidth = 1.6;
    g.lineCap = "round";
    for (let i = 0; i < 34; i++) {
      const k = r(), x = lerp(116, 96, k) + r() * 10 - 6, y = lerp(-292, -190, k);
      g.strokeStyle = `rgba(255,255,255,${0.25 + r() * 0.4})`;
      g.beginPath();
      g.moveTo(x, y);
      g.quadraticCurveTo(x + 2, y + 10, x - 5, y + 20);
      g.stroke();
    }
    for (let i = 0; i < 26; i++) {
      g.fillStyle = `rgba(255,255,255,${0.5 + r() * 0.5})`;
      const x = -92 + r() * 130;
      circle(g, x, -238 + r() * 34 + Math.abs(x) * 0.05, 1.6 + r() * 2.6);
    }
    for (let i = 0; i < 50; i++) {
      g.fillStyle = "rgba(255,255,255,.9)";
      circle(g, -100 + r() * 220, -330 + r() * 170, 0.5 + r());
    }
    g.restore();
  };
  const HK = 1.5, HW = 330, HH = 290, HX = 165, HY = 245;
  const tips = [];
  function antler(g, s) {
    const r = rng(21), out = [];
    const br = (x, y, a, len, w, d) => {
      const bend = (r() - 0.5) * 0.5, mx = x + Math.cos(a) * len * 0.5, my = y + Math.sin(a) * len * 0.5, b = a + bend, ex = mx + Math.cos(b) * len * 0.55, ey = my + Math.sin(b) * len * 0.55;
      g.strokeStyle = d > 2 ? "#fff6de" : d > 1 ? "#ffeccc" : "#ffdfe6";
      g.lineWidth = w;
      g.lineCap = "round";
      g.beginPath();
      g.moveTo(s * x, y);
      g.quadraticCurveTo(s * mx, my, s * ex, ey);
      g.stroke();
      if (d <= 0) {
        out.push([s * ex, ey]);
        return;
      }
      const up = -Math.PI / 2;
      br(ex, ey, lerp(b, up, 0.25) - 0.5 - r() * 0.2, len * 0.74, w * 0.66, d - 1);
      br(ex, ey, lerp(b, up, 0.1) + 0.42 + r() * 0.2, len * 0.72, w * 0.66, d - 1);
      if (d > 1) br(mx, my, b + (r() < 0.5 ? -1 : 1) * 0.85, len * 0.5, w * 0.5, 0);
    };
    br(9, -30, -0.98, 52, 7.5, 3);
    return out;
  }
  const antlers = (g) => {
    g.translate(HX, HY);
    glow(g, 0, -110, 150, "255,190,225", 0.22);
    const all = [...antler(g, 1), ...antler(g, -1)], r = rng(9);
    all.forEach(([x, y], i) => {
      const c = [["255,170,214", "#ffc4e2"], ["255,226,150", "#ffeebb"], ["160,255,225", "#cffff0"]][i % 3], q = 3.6 + r() * 2.4, o = r() * 6;
      glow(g, x, y, 17, c[0], 0.7);
      g.fillStyle = c[1];
      for (let k = 0; k < 5; k++) oval(g, x + Math.cos(o + k * TAU / 5) * q * 0.85, y + Math.sin(o + k * TAU / 5) * q * 0.85, q * 0.72, q * 0.5, o + k * TAU / 5);
      g.fillStyle = "#fff";
      circle(g, x, y, q * 0.42);
      if (i % 2 === 0) tips.push([x, y]);
    });
  };
  const headSide = (g) => {
    g.translate(HX, HY);
    g.fillStyle = "#c4fff0";
    g.beginPath();
    g.moveTo(-10, -24);
    g.quadraticCurveTo(-46, -40, -50, -20);
    g.quadraticCurveTo(-34, -6, -8, -12);
    g.fill();
    g.fillStyle = "#ffc6e0";
    g.beginPath();
    g.moveTo(-14, -21);
    g.quadraticCurveTo(-38, -30, -42, -20);
    g.quadraticCurveTo(-30, -11, -12, -16);
    g.fill();
    g.beginPath();
    g.moveTo(-16, 6);
    g.bezierCurveTo(-22, -26, 0, -38, 20, -30);
    g.bezierCurveTo(38, -22, 48, -8, 62, 0);
    g.bezierCurveTo(70, 8, 64, 20, 52, 20);
    g.bezierCurveTo(34, 20, 22, 20, 12, 22);
    g.bezierCurveTo(-2, 24, -12, 18, -16, 6);
    g.fillStyle = vgrad(g, -36, 24, [[0, "#ffffff"], [0.6, "#dcfff4"], [1, "#a5f3ea"]]);
    g.fill();
    g.fillStyle = "#5b5bb8";
    oval(g, 62, 4, 6, 4.6, 0.5);
    g.strokeStyle = "#4d56ad";
    g.lineWidth = 2.6;
    g.lineCap = "round";
    g.beginPath();
    g.arc(21, -12, 6, 0.25, 2.7);
    g.stroke();
    g.beginPath();
    g.moveTo(26, -8);
    g.lineTo(30, -5);
    g.stroke();
    glow(g, 26, 6, 12, "255,150,200", 0.5);
  };
  const headFront = (g) => {
    g.translate(HX, HY);
    for (const s of [-1, 1]) {
      g.fillStyle = "#c4fff0";
      g.beginPath();
      g.moveTo(s * 14, -24);
      g.quadraticCurveTo(s * 50, -46, s * 58, -22);
      g.quadraticCurveTo(s * 40, -4, s * 14, -10);
      g.fill();
      g.fillStyle = "#ffc6e0";
      oval(g, s * 38, -21, 13, 5.5, s * -0.12);
    }
    g.beginPath();
    g.moveTo(0, -36);
    g.bezierCurveTo(28, -36, 28, -10, 20, 6);
    g.bezierCurveTo(16, 22, 14, 34, 0, 35);
    g.bezierCurveTo(-14, 34, -16, 22, -20, 6);
    g.bezierCurveTo(-28, -10, -28, -36, 0, -36);
    g.fillStyle = vgrad(g, -36, 35, [[0, "#ffffff"], [0.6, "#dcfff4"], [1, "#b0f6ee"]]);
    g.fill();
    g.fillStyle = "#5b5bb8";
    oval(g, 0, 25, 6.5, 4.6);
    g.strokeStyle = "#4d56ad";
    g.lineWidth = 2.6;
    g.lineCap = "round";
    for (const s of [-1, 1]) {
      g.beginPath();
      g.arc(s * 14, -8, 5.5, 0.35, Math.PI - 0.35);
      g.stroke();
      glow(g, s * 15, 6, 10, "255,150,200", 0.5);
    }
  };
  function init() {
    const G = [86, 255, 130], C = [40, 214, 170], V = [150, 96, 255], K = [255, 108, 200], M = [206, 255, 214];
    const off = document.createElement("canvas");
    off.width = DW * DK;
    off.height = DH * DK;
    const og = off.getContext("2d");
    S = {
      rays: [ray([[0, M], [0.12, G], [0.42, C], [0.72, V], [1, V]]), ray([[0, [255, 200, 230]], [0.1, K], [0.4, V], [1, [92, 80, 230]]]), ray([[0, M], [0.12, G], [0.5, [50, 205, 150]], [0.85, V], [1, V]])],
      off,
      og,
      fade: null,
      body: mk(DW, DH, DK, paintBody),
      ant: mk(HW, HH, HK, antlers),
      hs: mk(HW, HH, HK, headSide),
      hf: mk(HW, HH, HK, headFront),
      w: dot("255,255,255"),
      g: dot("150,255,210"),
      p: dot("255,180,225"),
      y: dot("255,214,130")
    };
    S.fade = vgrad(og, -190, 0, [[0, "#000"], [0.55, "rgba(0,0,0,.8)"], [1, "rgba(0,0,0,.12)"]]);
    S.leg = vgrad(og, -212, 0, [[0, "rgba(143,225,240,0)"], [0.12, "rgba(143,215,248,.35)"], [0.3, "#93c4ff"], [0.6, "#a9ddff"], [1, "#e2fbff"]]);
    S.legB = vgrad(og, -190, 0, [[0, "#6f86ea"], [1, "#a8b4ff"]]);
  }
  function deer(t, step, turn) {
    const g = S.og, bob = Math.sin(step * 2) * 2.2;
    g.setTransform(DK, 0, 0, DK, 0, 0);
    g.globalCompositeOperation = "source-over";
    g.clearRect(0, 0, DW, DH);
    g.save();
    g.translate(OX, OY);
    const leg = (x, hind, ph, w) => {
      const s = Math.sin(step + ph), up = Math.max(0, Math.cos(step + ph)), y = -186 + bob;
      const a = (hind ? 0.1 : 0.02) + s * 0.24, kx = x + Math.sin(a) * 88, ky = y + Math.cos(a) * 88, b = a - (hind ? 0.22 : 0.04) - up * 0.6, fx = kx + Math.sin(b) * 92, fy = Math.min(-4, ky + Math.cos(b) * 92);
      limb(g, x, y, kx, ky, w, 7.5);
      limb(g, kx, ky, fx, fy, 7.2, 4.6);
      g.beginPath();
      g.ellipse(fx + 3, fy, 8, 5, 0, 0, TAU);
      g.fill();
    };
    g.fillStyle = S.legB;
    leg(82, 0, Math.PI, 15);
    leg(-62, 1, 1.5 + Math.PI, 21);
    g.restore();
    g.drawImage(S.body, 0, bob, DW, DH);
    g.save();
    g.translate(OX, OY);
    g.fillStyle = S.leg;
    leg(66, 0, 0, 16);
    leg(-80, 1, 1.5, 24);
    const hx = 112, hy = -326 + bob * 1.4, tilt = Math.sin(t * 0.7) * 0.05 + 0.04 * Math.sin(step * 2) - turn * 0.06;
    g.translate(hx, hy);
    g.rotate(tilt);
    const img = (im, sx, a) => {
      g.globalAlpha = a;
      g.drawImage(im, -HX * sx, -HY, HW * sx, HH);
    };
    img(S.ant, lerp(0.86, 1, turn), 1);
    if (turn < 0.6) img(S.hs, lerp(1, 0.45, turn / 0.6), clamp((0.6 - turn) / 0.25));
    if (turn > 0.3) img(S.hf, lerp(0.7, 1, clamp((turn - 0.3) / 0.5)), clamp((turn - 0.3) / 0.25));
    g.restore();
    g.save();
    g.translate(OX, OY);
    g.globalCompositeOperation = "destination-in";
    g.fillStyle = S.fade;
    g.fillRect(-OX, -OY, DW, DH + 20);
    g.restore();
    return [hx, hy, tilt];
  }
  function pine(g, x, y, h, dark, mid, snow, seed) {
    const r = rng(seed), n = h > 120 ? 7 : 5;
    g.fillStyle = "#2a2350";
    g.fillRect(x - h * 0.022, y - h * 0.14, h * 0.044, h * 0.15);
    for (let i = 0; i < n; i++) {
      const k = i / n, w = h * (0.27 * Math.pow(1 - k, 0.9) + 0.03), yb = y - h * (0.08 + 0.8 * k), th = h * (0.3 - 0.1 * k), top = yb - th;
      const shape = (s, drop) => {
        g.beginPath();
        g.moveTo(x, top);
        g.quadraticCurveTo(x - w * 0.28 * s, yb - th * 0.32, x - w * s, yb - drop);
        const m = 6;
        for (let j = 0; j < m; j++) {
          const a = x - w * s + 2 * w * s * (j + 0.5) / m, b = x - w * s + 2 * w * s * (j + 1) / m;
          g.quadraticCurveTo(a, yb - drop + th * (0.2 + 0.1 * r()), b, yb - drop + (j === m - 1 ? 0 : th * 0.05));
        }
        g.quadraticCurveTo(x + w * 0.28 * s, yb - th * 0.32, x, top);
      };
      g.fillStyle = vgrad(g, top, yb + th * 0.2, [[0, mid], [1, dark]]);
      shape(1, 0);
      g.fill();
      g.save();
      g.globalAlpha = 0.95;
      g.fillStyle = vgrad(g, top, yb, [[0, snow], [1, "rgba(150,190,235,.55)"]]);
      g.translate(-w * 0.07, 0);
      shape(0.8, th * 0.2);
      g.fill();
      g.restore();
    }
  }
  function peak(g, x, y, w, h, seed, lit, shade, base) {
    const r = rng(seed), L = [], R = [], M = [];
    const n = 9;
    for (let i = 0; i <= n; i++) {
      const k = i / n, j = i && i < n ? 1 : 0;
      L.push([x - w * Math.pow(k, 1.12) + j * (r() - 0.5) * w * 0.07, y + h * k]);
      R.push([x + w * Math.pow(k, 1.08) + j * (r() - 0.5) * w * 0.07, y + h * k]);
      M.push([x + w * 0.1 * k + j * (i % 2 ? 1 : -1) * w * (0.05 + 0.07 * r()), y + h * k]);
    }
    const poly = (p) => {
      g.beginPath();
      p.forEach((q, i) => g[i ? "lineTo" : "moveTo"](...q));
      g.closePath();
    };
    g.lineJoin = "round";
    poly([...L, ...[...R].reverse()]);
    g.fillStyle = vgrad(g, y, y + h, [[0, lit], [1, base]]);
    g.fill();
    poly([...M, ...[...R].reverse()]);
    g.fillStyle = vgrad(g, y, y + h, [[0, shade], [1, base]]);
    g.fill();
    for (let i = 0; i < 9; i++) {
      const k = 0.22 + r() * 0.6, s = r() < 0.5 ? -1 : 1, cx = x + s * w * k * (0.25 + r() * 0.5), cy = y + h * k, q = w * (0.03 + 0.05 * r());
      g.fillStyle = s < 0 ? "rgba(60,70,150,.28)" : "rgba(190,225,255,.16)";
      g.beginPath();
      g.moveTo(cx, cy - q * 1.7);
      g.quadraticCurveTo(cx - q * 0.3, cy, cx - q, cy + q * 1.6);
      g.quadraticCurveTo(cx + q * 0.3, cy + q * 0.8, cx + q * 0.8, cy + q * 1.9);
      g.closePath();
      g.fill();
    }
  }
  function mountains(g, x0, x1) {
    const r = rng(66);
    for (let x = x0 - 60, i = 0; x < x1 + 160; x += 120 + r() * 70, i++) peak(g, x, 408 + r() * 60 + (Math.abs(x) < 130 ? 34 : 0), 150 + r() * 60, 200, 90 + i, "#7f9be0", "#3f4597", "#3a4a9a");
    g.fillStyle = vgrad(g, 430, 600, [[0, "rgba(96,190,200,0)"], [1, "rgba(110,205,205,.42)"]]);
    g.fillRect(x0, 430, x1 - x0, 170);
    for (let x = x0 - 100, i = 0; x < x1 + 200; x += 170 + r() * 90, i++) peak(g, x, 474 + r() * 44 + (Math.abs(x) < 140 ? 26 : 0), 170 + r() * 60, 150, 190 + i, "#a9c8f4", "#5461b4", "#5f8cc4");
  }
  function hut(g, x, y, s, wall) {
    glow(g, x, y - 14 * s, 74 * s, "255,176,90", 0.5);
    g.fillStyle = vgrad(g, y - 34 * s, y, [[0, wall], [1, "#3b1f3f"]]);
    rr(g, x - 26 * s, y - 32 * s, 52 * s, 34 * s, 3 * s);
    g.fillStyle = "rgba(0,0,0,.16)";
    for (let i = 1; i < 5; i++) g.fillRect(x - 26 * s, y - 32 * s + i * 7 * s, 52 * s, 1.2 * s);
    g.fillStyle = "#5b3048";
    g.fillRect(x + 11 * s, y - 62 * s, 8 * s, 20 * s);
    g.fillStyle = "#f2f8ff";
    rr(g, x + 9 * s, y - 65 * s, 12 * s, 5 * s, 2.5 * s);
    g.fillStyle = "#6b3148";
    g.beginPath();
    g.moveTo(x - 33 * s, y - 27 * s);
    g.lineTo(x, y - 58 * s);
    g.lineTo(x + 33 * s, y - 27 * s);
    g.fill();
    g.fillStyle = vgrad(g, y - 66 * s, y - 26 * s, [[0, "#ffffff"], [1, "#a9c6f2"]]);
    g.beginPath();
    g.moveTo(x - 37 * s, y - 25 * s);
    g.quadraticCurveTo(x - 16 * s, y - 50 * s, x, y - 65 * s);
    g.quadraticCurveTo(x + 16 * s, y - 50 * s, x + 37 * s, y - 25 * s);
    g.quadraticCurveTo(x + 31 * s, y - 20 * s, x + 27 * s, y - 28 * s);
    g.quadraticCurveTo(x + 10 * s, y - 42 * s, x, y - 50 * s);
    g.quadraticCurveTo(x - 10 * s, y - 42 * s, x - 27 * s, y - 28 * s);
    g.quadraticCurveTo(x - 31 * s, y - 20 * s, x - 37 * s, y - 25 * s);
    g.fill();
    g.fillStyle = "#ffd98a";
    circle(g, x, y - 36 * s, 4 * s);
    for (const d of [-15, 15]) {
      glow(g, x + d * s, y - 17 * s, 16 * s, "255,200,110", 0.8);
      g.fillStyle = vgrad(g, y - 24 * s, y - 11 * s, [[0, "#fff3bf"], [1, "#ffb85a"]]);
      rr(g, x + d * s - 5.5 * s, y - 24 * s, 11 * s, 12 * s, 2.5 * s);
      g.fillStyle = "#7a3c45";
      g.fillRect(x + d * s - 0.7 * s, y - 24 * s, 1.4 * s, 12 * s);
      g.fillRect(x + d * s - 5.5 * s, y - 18.6 * s, 11 * s, 1.3 * s);
    }
    g.fillStyle = "#8a4350";
    g.beginPath();
    g.roundRect(x - 5.5 * s, y - 20 * s, 11 * s, 22 * s, [5.5 * s, 5.5 * s, 0, 0]);
    g.fill();
    g.fillStyle = "#ffd98a";
    circle(g, x + 2.6 * s, y - 8 * s, 1.1 * s);
  }
  const sky = (g, { x0, x1 }) => {
    g.fillStyle = vgrad(g, 0, 640, [[0, "#0a0c33"], [0.3, "#171a5c"], [0.55, "#1f2f74"], [0.85, "#2f6d99"], [1, "#76bcc0"]]);
    g.fillRect(x0, 0, x1 - x0, 1010);
    const r = rng(6);
    for (let i = 0; i < 8; i++) glow(g, lerp(x0, x1, r()), r() * 330, 220 + r() * 160, ["98,60,200", "30,120,170", "160,60,170"][i % 3], 0.16);
    const n = (x1 - x0) * 0.75;
    for (let i = 0; i < n; i++) {
      const y = Math.pow(r(), 1.3) * 520, a = (0.3 + r() * 0.7) * (1 - y / 620);
      g.fillStyle = ["rgba(255,255,255,", "rgba(190,225,255,", "rgba(255,220,240,"][i % 3] + a + ")";
      circle(g, lerp(x0, x1, r()), y, 0.5 + Math.pow(r(), 5) * 2.2);
    }
  };
  const shore = (g, { x0, x1 }) => {
    g.save();
    g.beginPath();
    g.rect(x0, LAKE, x1 - x0, 410);
    g.clip();
    g.fillStyle = vgrad(g, LAKE, 760, [[0, "#8fdcd4"], [0.25, "#5b9fc6"], [0.6, "#4163ac"], [1, "#33408c"]]);
    g.fillRect(x0, LAKE, x1 - x0, 410);
    g.save();
    g.globalAlpha = 0.42;
    g.translate(0, LAKE * 2 - 8);
    g.scale(1, -1);
    mountains(g, x0, x1);
    g.restore();
    const r = rng(41);
    for (let i = 0; i < (x1 - x0) / 9; i++) {
      const y = LAKE + 6 + r() * r() * 130, w = 14 + r() * 80 * (y - LAKE) / 60;
      g.fillStyle = `rgba(215,255,248,${0.05 + r() * 0.16})`;
      oval(g, lerp(x0, x1, r()), y, w, 0.7 + r() * 1.6);
    }
    g.strokeStyle = "rgba(230,255,255,.26)";
    g.lineWidth = 1.1;
    for (let i = 0; i < (x1 - x0) / 60; i++) {
      let x = lerp(x0, x1, r()), y = LAKE + 18 + r() * 90;
      g.beginPath();
      g.moveTo(x, y);
      for (let k = 0; k < 4; k++) g.lineTo(x += 14 + r() * 22, y += (r() - 0.5) * 12);
      g.stroke();
    }
    g.restore();
    const f = wave(17, 9, 90), edge = (x) => LAKE - 8 - 26 * clamp((Math.abs(x) - 60) / 90) - f(x) * clamp((Math.abs(x) - 40) / 90);
    const R = rng(77);
    for (let x = x0; x < x1; x += 13 + R() * 22) if (Math.abs(x) > 64) pine(g, x, edge(x) + 8, 34 + R() * 46, "#22366f", "#3d68a0", "#d9f1ff", x | 0);
    hills(g, x0, x1, edge, vgrad(g, 550, 606, [[0, "#e9f8ff"], [0.6, "#a6c8ee"], [1, "#7ba9da"]]), LAKE + 3, 6);
    const huts = [[-128, 594, 1, "#a34d50"], [118, 592, 0.92, "#8a4a72"], [186, 590, 0.7, "#a3603f"], [-420, 592, 1.1, "#8a4a72"], [-560, 590, 0.8, "#a34d50"], [-820, 592, 1, "#a3603f"], [460, 592, 1.05, "#a34d50"], [610, 590, 0.8, "#8a4a72"], [900, 592, 1, "#a34d50"], [-1120, 592, 0.9, "#8a4a72"], [1180, 592, 0.9, "#a3603f"]];
    g.fillStyle = "rgba(220,250,250,.5)";
    for (let x = x0; x < x1; x += 70) oval(g, x, LAKE + 2, 70, 3);
    for (const [x, y, s, c] of huts) {
      hut(g, x, y, s, c);
      g.fillStyle = "#eefaff";
      oval(g, x, y + 2, 44 * s, 5 * s);
      for (const d of [-15, 15]) {
        const q = g.createLinearGradient(0, LAKE + 4, 0, LAKE + 74 * s);
        q.addColorStop(0, "rgba(255,206,120,.55)");
        q.addColorStop(1, "rgba(255,180,90,0)");
        g.fillStyle = q;
        rr(g, x + d * s - 5 * s, LAKE + 6, 10 * s, 70 * s, 5);
      }
    }
  };
  const near = (g, { x0, x1 }) => {
    const f = wave(31, 16, 170), top = (x) => 706 - 34 * clamp((Math.abs(x) - 120) / 240) + f(x) * 0.6;
    const r = rng(12);
    for (let x = x0 - 30; x < x1 + 60; x += 70 + r() * 120) {
      if (Math.abs(x) < 185) continue;
      const h = 130 + r() * 170;
      pine(g, x, top(x) + 10, h * (Math.abs(x) < 260 ? 0.8 : 1), "#1a2458", "#30578f", "#e4f6ff", x * 3 | 0);
    }
    hills(g, x0, x1, top, vgrad(g, 660, 900, [[0, "#e3f4ff"], [0.25, "#a9c9f0"], [0.7, "#6f92d2"], [1, "#5673ba"]]), 1010);
    const b = wave(8, 14, 130);
    hills(g, x0, x1, (x) => 768 + b(x), vgrad(g, 750, 1e3, [[0, "#c5defa"], [0.4, "#86a9e0"], [1, "#5a78c2"]]), 1010);
    for (let i = 0; i < 26; i++) {
      const x = -260 + i * 22, y = 742 + Math.sin(i * 0.35) * 9;
      g.fillStyle = "rgba(92,124,196,.38)";
      oval(g, x, y, 3, 1.7);
      oval(g, x + 5, y + 5, 3, 1.7);
      g.fillStyle = "rgba(92,124,196,.3)";
      if (i % 2) {
        oval(g, x, y + 17, 5.5, 2, 0.2);
        oval(g, x + 3, y + 23, 5.5, 2, 0.2);
        oval(g, x + 13, y + 20, 2.4, 1.6);
      }
    }
    for (let i = 0; i < (x1 - x0) / 60; i++) {
      const x = lerp(x0, x1, r()), y = 800 + r() * 170;
      g.fillStyle = "rgba(214,234,255,.07)";
      oval(g, x, y, 60 + r() * 90, 7 + r() * 9);
    }
    for (let i = 0; i < (x1 - x0) / 7; i++) {
      const x = lerp(x0, x1, r());
      g.fillStyle = `rgba(255,255,255,${0.3 + r() * 0.6})`;
      circle(g, x, top(x) + 6 + r() * 130, 0.6 + r() * 1.3);
    }
  };
  WORLDS[6] = {
    name: "Kuzey Işıkları",
    place: "Lapland",
    music: 6,
    theme: { ink: "#1d2459", accent: "#4fd6a8", accent2: "#ff8ec7", paper: "#f1f8ff", top: "#e6f5ff", topLight: "#ffffff", topDark: "#a6c6ee", soil: "#6b7fc4", soilDark: "#46549c", soilLight: "#91a5de", water: "#4fa6cf", light: "150,255,214", dark: true },
    back(c, v) {
      if (!S) init();
      const t = v.t, X = v.X;
      layer(c, v, "w6-sky", 0.04, sky, 0, 1e3);
      c.globalCompositeOperation = "lighter";
      for (let i = 0; i < 14; i++) {
        const a = 0.5 + 0.5 * Math.sin(t * (1 + i % 4 * 0.4) + i * 2.1), s = 5 + a * 8;
        c.globalAlpha = a * 0.8;
        c.drawImage(S.w, (i * 0.618 % 1 * 2 - 1) * X - s, 40 + i * i * 37 % 300 - s, s * 2, s * 2);
      }
      const curtain = (n, im, y0, amp, h, al, sp, k, dx2) => {
        const st = 2.5 * X / n, w = st * 3.4, z = 1 + 260 / (X + 200);
        for (let i = 0; i < n; i++) {
          const x = -1.25 * X + i * st, u = x * 62e-4 * z + k;
          const fx = x + Math.sin(u * 1.7 + t * sp) * 46 + Math.sin(u * 3.9 - t * sp * 1.4) * 17 - v.cam * dx2, y = y0 + Math.sin(u + t * sp * 0.8) * amp + Math.sin(u * 2.7 - t * sp) * amp * 0.35, f = 0.62 + 0.38 * Math.sin(u * 4.3 + t * sp * 2.6) * Math.sin(u * 1.3 - t * 0.2), hh = h * (0.8 + 0.3 * Math.sin(u * 2.1 + t * sp * 1.7));
          c.globalAlpha = al * f * (X < 400 ? 0.78 : 1);
          c.drawImage(im, fx - w / 2, y - hh, w, hh);
        }
      };
      const N = X > 600 ? 44 : 30;
      curtain(N - 8, S.rays[1], 300, 44, 290, 0.3, 0.21, 2.4, 0.05);
      curtain(N - 6, S.rays[2], 395, 30, 280, 0.26, 0.16, 5.1, 0.07);
      curtain(N, S.rays[0], 345, 52, 330, 0.42, 0.26, 0, 0.09);
      c.globalAlpha = 1;
      c.globalCompositeOperation = "source-over";
      layer(c, v, "w6-far", 0.16, (g, b) => mountains(g, b.x0, b.x1), 380, 640);
      const C = 56, p = (t + 9) % C / C, stop = clamp((p - 0.42) * 9) * clamp((0.72 - p) * 9), walk = p < 0.42 ? p / 0.42 * 0.5 : p > 0.72 ? 0.5 + (p - 0.72) / 0.28 * 0.36 : 0.5;
      const turn = ((q) => q * q * (3 - 2 * q))(stop), vis = clamp(p * 16) * clamp((1 - p) * 14), dx = -84 + walk * 100 - v.cam * 0.16, wk = walk * 36;
      const tick = Math.floor(t * 16);
      if (tick !== S.tick) {
        S.tick = tick;
        S.hd = deer(t, wk, turn);
      }
      const hd = S.hd, DY = LAKE + 4;
      c.globalCompositeOperation = "lighter";
      c.globalAlpha = 0.34 * vis;
      c.drawImage(S.g, dx - 250, DY - 500, 540, 560);
      c.drawImage(S.p, dx - 30, DY - 540, 300, 300);
      c.globalCompositeOperation = "source-over";
      c.globalAlpha = 0.8 * vis;
      c.drawImage(S.off, dx - OX * DS, DY - OY * DS, DW * DS, DH * DS);
      c.globalAlpha = 1;
      layer(c, v, "w6-shore", 0.16, shore, 500, 1e3);
      c.save();
      c.globalAlpha = 0.2 * vis;
      c.translate(0, DY + 2);
      c.scale(DS, -0.24);
      c.drawImage(S.off, dx / DS - OX, -OY, DW, DH);
      c.restore();
      c.globalCompositeOperation = "lighter";
      for (let i = 0; i < 9; i++) {
        const x = (i / 8 * 2 - 1) * X * 1.05, w = X * 0.34;
        c.globalAlpha = 0.1 + 0.07 * Math.sin(t * 0.5 + i * 1.7);
        c.drawImage(i % 3 === 1 ? S.p : S.g, x - w + Math.sin(t * 0.2 + i) * 30, LAKE - 34 + i % 2 * 20, w * 2, 110);
      }
      const co = Math.cos(hd[2]), si = Math.sin(hd[2]);
      for (let i = 0; i < 34; i++) {
        const q = tips[i % tips.length], l = (t * 0.13 + i * 0.618) % 1, tx = hd[0] + q[0] * co - q[1] * si, ty = hd[1] + q[0] * si + q[1] * co, s = (2.4 + i % 3 * 1.4) * (1 - l * 0.5) * 1.5;
        c.globalAlpha = vis * Math.min(1, l * 8) * (1 - l) * (0.6 + 0.4 * Math.sin(t * 5 + i));
        c.drawImage([S.y, S.p, S.w][i % 3], dx + tx * DS + Math.sin(l * 7 + i) * 16 - l * 26 - s, DY + ty * DS + l * l * 250 + l * 30 - s, s * 2, s * 2);
      }
      for (let i = 0; i < tips.length; i += 2) {
        const q = tips[i], a = 0.5 + 0.5 * Math.sin(t * 2 + i), s = 9 + a * 9;
        c.globalAlpha = vis * a * 0.7;
        c.drawImage(S.w, dx + (hd[0] + q[0] * co - q[1] * si) * DS - s, DY + (hd[1] + q[0] * si + q[1] * co) * DS - s, s * 2, s * 2);
      }
      c.globalAlpha = 1;
      c.globalCompositeOperation = "source-over";
      layer(c, v, "w6-near", 0.42, near, 380, 1e3);
    },
    front(c, v) {
      if (!S) init();
      const X = v.X + 20, n = X > 600 ? 46 : 28;
      for (let i = 0; i < n; i++) {
        const z = 0.5 + i * 7 % 10 / 10, x = ((i * 271.3 + v.t * 14 * z + Math.sin(v.t * 0.7 + i) * 24 - v.cam * z * 0.7) % (2 * X) + 2 * X) % (2 * X) - X, y = (i * 173.7 + v.t * 34 * z) % 1040 - 20, s = 2.6 + z * 3.4;
        c.globalAlpha = 0.35 + z * 0.3;
        c.drawImage(S.w, x - s, y - s, s * 2, s * 2);
      }
      c.globalAlpha = 1;
    }
  };
})();
