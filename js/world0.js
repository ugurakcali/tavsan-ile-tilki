(() => {
  const { layer, rng, lerp, clamp, TAU, vgrad, glow, hills, wave, circle, oval, rr, heart } = P;
  const sv = { X: 0, cam: 0, h: 0, dpr: 1 };
  function spr(c, v, id, x, y, hw, y0, y1, paint, sx = 1, sy = sx, rot = 0) {
    sv.h = v.h;
    sv.dpr = v.dpr;
    sv.X = hw;
    c.save();
    c.translate(x, y);
    if (rot) c.rotate(rot);
    c.scale(sx, sy);
    layer(c, sv, "w0-" + id, 0, paint, y0, y1);
    c.restore();
  }
  const pick = (r, a) => a[r() * a.length | 0];
  function pine(g, x, y, h, c0, c1, r) {
    const w = h * 0.23, n = 7;
    g.fillStyle = c0;
    g.fillRect(x - h * 0.015, y - h * 0.2, h * 0.03, h * 0.24);
    for (let i = 0; i < n; i++) {
      const k = i / n, yy = y - h * 0.1 - h * 0.8 * k, ww = w * (1 - k * 0.86) * (0.92 + r() * 0.16), hh = h * 0.25 * (1 - k * 0.35);
      const q = g.createLinearGradient(x - ww, 0, x + ww, 0);
      q.addColorStop(0, c1);
      q.addColorStop(0.6, c0);
      q.addColorStop(1, c0);
      g.fillStyle = q;
      g.beginPath();
      g.moveTo(x, yy - hh);
      g.quadraticCurveTo(x + ww * 0.3, yy - hh * 0.3, x + ww, yy);
      for (let j = 3; j >= -3; j--) g.quadraticCurveTo(x + ww * (j + 0.5) / 3.5, yy + hh * 0.16, x + ww * (j - 0.5) / 3.5, yy + (j % 2 ? 0 : hh * 0.06));
      g.quadraticCurveTo(x - ww * 0.3, yy - hh * 0.3, x, yy - hh);
      g.fill();
    }
  }
  function leaves(g, x, y, rx, ry, cols, r, n = 70, s = 0.2) {
    for (let i = 0; i < n; i++) {
      const k = i / n, a = r() * TAU, d = Math.sqrt(r()) * (1 - k * 0.25);
      const px = x + Math.cos(a) * rx * d - rx * 0.16 * k, py = y + Math.sin(a) * ry * d - ry * 0.3 * k;
      g.fillStyle = cols[Math.min(cols.length - 1, k * cols.length | 0)];
      const q = Math.min(rx, ry) * s * (1.5 - k) * (0.7 + r() * 0.6);
      oval(g, px, py, q * 1.15, q * 0.85, r() * 3);
    }
  }
  const GR = ["#2f6f4c", "#3f8653", "#57a05a", "#7cbb62", "#a6d26c", "#d3e681"];
  function tree(g, x, y, h, r, cols = GR) {
    g.strokeStyle = "#7a5539";
    g.lineCap = "round";
    g.lineWidth = h * 0.08;
    g.beginPath();
    g.moveTo(x, y + 4);
    g.quadraticCurveTo(x + h * 0.04, y - h * 0.3, x, y - h * 0.55);
    g.stroke();
    leaves(g, x, y - h * 0.68, h * 0.33, h * 0.32, cols, r, 46, 0.3);
  }
  function fern(g, x, y, s, c, r) {
    g.strokeStyle = c;
    g.lineCap = "round";
    for (let i = 0; i < 7; i++) {
      const a = -Math.PI / 2 + (i - 3) * 0.38 + (r() - 0.5) * 0.15, L = s * (1 - Math.abs(i - 3) * 0.1);
      for (let k = 0.12; k < 1; k += 0.09) {
        const px = x + Math.cos(a) * L * k, py = y + Math.sin(a) * L * k + L * 0.35 * k * k, q = s * 0.17 * (1.05 - k);
        g.lineWidth = s * 0.035;
        g.beginPath();
        g.moveTo(px - q * Math.sin(a) * -1, py - q * 0.5);
        g.lineTo(px, py);
        g.lineTo(px + q * Math.sin(a) * -1, py - q * 0.5);
        g.stroke();
      }
    }
  }
  const MC = [["#ff9db0", "#e0567f", "#8d2f63", "255,170,190"], ["#8ff0e0", "#37b3b4", "#1c6a86", "140,255,230"], ["#ffd38a", "#f2934e", "#b2503f", "255,214,140"], ["#d9b8ff", "#9a74df", "#563d9c", "215,180,255"]];
  function shroom(g, x, y, h, w, ci, r, tilt = 0) {
    const [a, b, c, lt] = MC[ci], cy = y - h;
    g.save();
    g.translate(x, y);
    g.rotate(tilt);
    g.translate(-x, -y);
    glow(g, x, cy, w * 2, lt, 0.5);
    const s = g.createLinearGradient(x - w * 0.22, 0, x + w * 0.22, 0);
    s.addColorStop(0, "#fffbe6");
    s.addColorStop(0.55, "#f0dcc0");
    s.addColorStop(1, "#b99a92");
    g.fillStyle = s;
    g.beginPath();
    g.moveTo(x - w * 0.13, cy);
    g.quadraticCurveTo(x - w * 0.1, y - h * 0.4, x - w * 0.24, y + 6);
    g.quadraticCurveTo(x, y + 14, x + w * 0.24, y + 6);
    g.quadraticCurveTo(x + w * 0.1, y - h * 0.4, x + w * 0.13, cy);
    g.fill();
    g.fillStyle = c;
    oval(g, x, cy, w * 0.93, w * 0.2);
    const u = g.createRadialGradient(x, cy, 0, x, cy, w * 0.9);
    u.addColorStop(0, `rgba(${lt},1)`);
    u.addColorStop(1, `rgba(${lt},.12)`);
    g.fillStyle = u;
    oval(g, x, cy + w * 0.02, w * 0.84, w * 0.15);
    g.strokeStyle = "rgba(255,255,255,.35)";
    g.lineWidth = 1.2;
    for (let i = -7; i <= 7; i++) {
      g.beginPath();
      g.moveTo(x + i * w * 0.02, cy - 2);
      g.lineTo(x + i * w * 0.115, cy + w * 0.15 * Math.sqrt(Math.max(0, 1 - (i / 7.6) ** 2)));
      g.stroke();
    }
    g.fillStyle = s;
    oval(g, x, cy + w * 0.16, w * 0.19, w * 0.06);
    const cap = () => {
      g.beginPath();
      g.moveTo(x - w, cy + w * 0.04);
      g.bezierCurveTo(x - w * 0.98, cy - w * 0.55, x - w * 0.45, cy - w * 0.86, x, cy - w * 0.86);
      g.bezierCurveTo(x + w * 0.45, cy - w * 0.86, x + w * 0.98, cy - w * 0.55, x + w, cy + w * 0.04);
      g.quadraticCurveTo(x, cy - w * 0.22, x - w, cy + w * 0.04);
    };
    const q = g.createRadialGradient(x - w * 0.4, cy - w * 0.65, w * 0.05, x, cy - w * 0.2, w * 1.15);
    q.addColorStop(0, a);
    q.addColorStop(0.5, b);
    q.addColorStop(1, c);
    cap();
    g.fillStyle = q;
    g.fill();
    g.save();
    cap();
    g.clip();
    for (const [px, py, pr] of [[-0.55, -0.3, 0.12], [-0.15, -0.6, 0.15], [0.32, -0.42, 0.13], [0.68, -0.2, 0.09], [0.02, -0.27, 0.08], [-0.8, -0.08, 0.06], [0.42, -0.7, 0.06]]) {
      g.fillStyle = `rgba(${lt},.35)`;
      oval(g, x + px * w, cy + py * w, pr * w * 1.35, pr * w * 1.1, px);
      g.fillStyle = "rgba(255,252,235,.92)";
      oval(g, x + px * w, cy + py * w, pr * w, pr * w * 0.8, px);
    }
    g.strokeStyle = "rgba(255,255,225,.65)";
    g.lineWidth = w * 0.06;
    g.beginPath();
    g.ellipse(x, cy + w * 0.02, w * 0.97, w * 0.85, 0, Math.PI * 1.08, Math.PI * 1.5);
    g.stroke();
    g.restore();
    g.restore();
  }
  function win(g, x, y, s) {
    glow(g, x, y, s * 3.4, "255,214,120", 0.55);
    g.fillStyle = "#5a3a2c";
    rr(g, x - s * 1.2, y - s * 1.45, s * 2.4, s * 2.8, s * 1.2);
    g.fillStyle = vgrad(g, y - s, y + s, [[0, "#fff6c2"], [1, "#ffb957"]]);
    rr(g, x - s * 0.88, y - s * 1.12, s * 1.76, s * 2.15, s * 0.88);
    g.fillStyle = "#6b4531";
    g.fillRect(x - s * 0.09, y - s * 1.1, s * 0.18, s * 2.1);
    g.fillRect(x - s * 0.85, y - s * 0.1, s * 1.7, s * 0.18);
    g.fillStyle = "#8b5d3f";
    rr(g, x - s * 1.45, y + s * 1.15, s * 2.9, s * 0.42, s * 0.2);
    const r = rng(x * 7 | 0);
    for (let i = 0; i < 7; i++) {
      g.fillStyle = pick(r, ["#ff8fa8", "#ffd76a", "#fff3e2", "#76b35a"]);
      circle(g, x - s * 1.2 + i * s * 0.4, y + s * (1.02 + r() * 0.2), s * 0.24);
    }
  }
  function houseTree(g, x, y, w, sd, dir) {
    const r = rng(sd), top = -40;
    const q = g.createLinearGradient(x - w, 0, x + w, 0);
    q.addColorStop(0, dir < 0 ? "#75563f" : "#c99a63");
    q.addColorStop(0.5, "#92683f");
    q.addColorStop(1, dir < 0 ? "#cfa067" : "#614638");
    const body = () => {
      g.beginPath();
      g.moveTo(x - w * 1.5, y + 30);
      g.bezierCurveTo(x - w * 0.85, y - 20, x - w * 0.72, y - 130, x - w * 0.66, 330);
      g.bezierCurveTo(x - w * 0.62, 200, x - w * 0.7, 90, x - w * 0.9, top);
      g.lineTo(x + w * 0.9, top);
      g.bezierCurveTo(x + w * 0.7, 90, x + w * 0.62, 200, x + w * 0.66, 330);
      g.bezierCurveTo(x + w * 0.72, y - 130, x + w * 0.85, y - 20, x + w * 1.5, y + 30);
      g.closePath();
    };
    g.strokeStyle = "#83603f";
    g.lineCap = "round";
    for (const [yy, L, d] of [[215, 1.9, dir], [150, 1.7, -dir]]) {
      g.lineWidth = w * 0.2;
      g.beginPath();
      g.moveTo(x, yy + 40);
      g.quadraticCurveTo(x + d * w * 0.9, yy + 20, x + d * w * L, yy - 40);
      g.stroke();
    }
    body();
    g.fillStyle = q;
    g.fill();
    g.save();
    body();
    g.clip();
    for (let i = 0; i < 70; i++) {
      const px = x + (r() * 2 - 1) * w, py = r() * y, L = 40 + r() * 90;
      g.strokeStyle = pick(r, ["rgba(60,35,30,.22)", "rgba(255,220,160,.16)", "rgba(60,35,30,.13)"]);
      g.lineWidth = 2 + r() * 4;
      g.beginPath();
      g.moveTo(px, py);
      g.bezierCurveTo(px + 6, py + L * 0.3, px - 6, py + L * 0.6, px + (px - x) * 0.1, py + L);
      g.stroke();
    }
    leaves(g, x, y + 30, w * 1.5, 42, ["#4d7f45", "#6da552", "#a3cb62"], r, 60, 0.25);
    leaves(g, x - dir * w * 0.6, 360, w * 0.22, 110, ["#5b8f4a", "#82b455", "#b4d56c"], r, 34, 0.45);
    g.restore();
    const dy = y - 56, s = w * 0.3;
    glow(g, x, dy - s, s * 4, "255,205,120", 0.35);
    g.fillStyle = "#4d3029";
    rr(g, x - s * 1.18, dy - s * 2.5, s * 2.36, s * 2.8, s * 1.18);
    g.fillStyle = q;
    g.fillStyle = vgrad(g, dy - s * 2.3, dy, [[0, "#e8705e"], [1, "#b1434c"]]);
    rr(g, x - s * 0.92, dy - s * 2.22, s * 1.84, s * 2.5, s * 0.92);
    g.strokeStyle = "rgba(80,20,30,.3)";
    g.lineWidth = 1.5;
    for (const d of [-0.4, 0, 0.4]) {
      g.beginPath();
      g.moveTo(x + d * s, dy - s * 2.1);
      g.lineTo(x + d * s, dy + s * 0.25);
      g.stroke();
    }
    g.fillStyle = "#ffe9a0";
    heart(g, x, dy - s * 1.45, s * 0.3);
    circle(g, x + s * 0.6, dy - s * 0.8, s * 0.1);
    g.fillStyle = "#b98a5e";
    rr(g, x - s * 1.35, dy + s * 0.28, s * 2.7, s * 0.26, 4);
    win(g, x - w * 0.1, 410, w * 0.17);
    win(g, x + dir * w * 0.22, 290, w * 0.14);
    const by = 335, bx = x + dir * w * 0.62;
    g.fillStyle = "#6d4a35";
    rr(g, bx - w * 0.55, by, w * 1.1, 9, 4);
    g.strokeStyle = "#b08355";
    g.lineWidth = 3.5;
    for (let i = 0; i <= 6; i++) {
      g.beginPath();
      g.moveTo(bx - w * 0.5 + i * w * 0.166, by);
      g.lineTo(bx - w * 0.5 + i * w * 0.166, by - 24);
      g.stroke();
    }
    g.lineWidth = 5;
    g.beginPath();
    g.moveTo(bx - w * 0.53, by - 25);
    g.lineTo(bx + w * 0.53, by - 25);
    g.stroke();
    for (let i = 0; i < 6; i++) {
      const py = y - 60 - i * 34, px = x + dir * w * (0.86 - i * 0.02 + (i < 2 ? 0.08 : 0));
      g.fillStyle = "#7a4c3c";
      oval(g, px, py + 3, w * 0.2, 5);
      g.fillStyle = i % 2 ? "#ffc37c" : "#ff9d86";
      g.beginPath();
      g.ellipse(px, py + 2, w * 0.21, 11, 0, Math.PI, TAU);
      g.fill();
    }
    for (const [lx, ly, L] of [[x + dir * w * 1.55, 190, 46], [x - dir * w * 1.35, 130, 60]]) {
      g.strokeStyle = "#6d5138";
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(lx, ly);
      g.lineTo(lx, ly + L);
      g.stroke();
      glow(g, lx, ly + L + 12, 62, "255,205,110", 0.75);
      g.fillStyle = "#ffeeb0";
      rr(g, lx - 8, ly + L, 16, 22, 6);
      g.fillStyle = "#6d4a35";
      rr(g, lx - 10, ly + L - 4, 20, 6, 3);
      rr(g, lx - 9, ly + L + 20, 18, 5, 2);
    }
  }
  function sky(g, { x0, x1 }) {
    g.fillStyle = vgrad(g, 0, 1e3, [[0, "#5fb0a0"], [0.2, "#9fd6ae"], [0.4, "#f3eeb4"], [0.6, "#d4ebc0"], [1, "#a5d6bd"]]);
    g.fillRect(x0, 0, x1 - x0, 1e3);
    g.save();
    g.translate(-60, 200);
    g.scale(2.1, 1);
    glow(g, 0, 0, 430, "255,240,170", 0.95);
    g.restore();
    glow(g, -60, 175, 190, "255,255,236", 1);
    const r = rng(4);
    for (let x = x0 - 20; x < x1 + 60; x += 34 + r() * 46) {
      const w = 7 + r() * 15;
      g.fillStyle = `rgba(88,158,136,${0.1 + r() * 0.13})`;
      g.beginPath();
      g.moveTo(x - w * 0.7, 0);
      g.lineTo(x + w * 0.7, 0);
      g.lineTo(x + w * 1.1, 700);
      g.lineTo(x - w * 1.1, 700);
      g.fill();
    }
    let f = wave(3, 34, 150);
    for (let x = x0; x < x1 + 40; x += 22 + r() * 16) pine(g, x, 480 + f(x), 170 + r() * 130, "#9fcfae", "#c9e4b2", r);
    g.fillStyle = vgrad(g, 330, 560, [[0, "rgba(240,247,205,0)"], [1, "rgba(240,247,205,.85)"]]);
    g.fillRect(x0, 330, x1 - x0, 230);
    g.fillStyle = "rgba(240,247,205,.85)";
    g.fillRect(x0, 560, x1 - x0, 140);
  }
  function pines(g, { x0, x1 }) {
    const r = rng(9), f = wave(8, 26, 190);
    for (let x = x0; x < x1 + 40; x += 30 + r() * 26) {
      const c = clamp((Math.abs(x) - 90) / 330);
      pine(g, x, 560 + f(x), (120 + r() * 90) * (0.7 + c * 1.05), "#5fa88a", "#a3d194", r);
    }
    hills(g, x0, x1, (x) => 545 + f(x), vgrad(g, 520, 760, [[0, "#9ccf9b"], [1, "#c4e4bd"]]), 760);
    g.save();
    g.fillStyle = vgrad(g, 390, 620, [[0, "rgba(225,243,200,0)"], [1, "rgba(232,246,208,.8)"]]);
    g.fillRect(x0, 390, x1 - x0, 370);
    g.restore();
  }
  const back_ = (x) => {
    const k = clamp((x + 300) / 780);
    return 610 - 395 * Math.pow(Math.sin(Math.PI * Math.pow(k, 0.86)), 0.62);
  };
  function fur(g, r, n, area, cols, L) {
    g.lineCap = "round";
    for (let i = 0; i < n; i++) {
      const [x, y, a] = area(r);
      g.strokeStyle = pick(r, cols);
      g.lineWidth = 1.5 + r() * 2;
      const l = L * (0.6 + r() * 0.7);
      g.beginPath();
      g.moveTo(x, y);
      g.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + 2, y + Math.sin(a) * l * 0.5, x + Math.cos(a) * l, y + Math.sin(a) * l);
      g.stroke();
    }
  }
  function bearBody(g) {
    const r = rng(21), sh = () => {
      g.beginPath();
      g.moveTo(-300, 640);
      for (let x = -300; x <= 480; x += 6) g.lineTo(x, back_(x));
      g.lineTo(480, 640);
      g.closePath();
    };
    g.translate(-90, 0);
    const q = g.createRadialGradient(20, 230, 40, 120, 470, 420);
    q.addColorStop(0, "#d79f66");
    q.addColorStop(0.5, "#a87049");
    q.addColorStop(1, "#70504a");
    sh();
    g.fillStyle = q;
    g.fill();
    g.save();
    sh();
    g.clip();
    fur(g, r, 900, (r2) => {
      const x = -290 + r2() * 760, y = back_(x) + r2() * (640 - back_(x));
      return [x, y, 1.2 + (90 - x) * 2e-3 + r2() * 0.4];
    }, ["rgba(255,214,150,.22)", "rgba(80,45,45,.2)", "rgba(190,130,85,.4)"], 20);
    const q2 = g.createRadialGradient(300, 440, 20, 330, 520, 170);
    q2.addColorStop(0, "#c48c5b");
    q2.addColorStop(0.75, "#96644a");
    q2.addColorStop(1, "#7d5648");
    glow(g, 312, 530, 205, "70,40,45", 0.45);
    g.fillStyle = q2;
    oval(g, 332, 556, 145, 138);
    fur(g, r, 170, (r2) => {
      const a = r2() * TAU, d = Math.sqrt(r2());
      return [332 + Math.cos(a) * 125 * d, 556 + Math.sin(a) * 118 * d, 1.5 + r2() * 0.3];
    }, ["rgba(255,214,150,.25)", "rgba(80,45,45,.15)"], 18);
    for (let p = 0; p < 3; p++) for (let x = -285; x < 475; x += 7) {
      const d = (1 - p * 0.3) * (92 + 38 * Math.sin(x * 0.043) + 26 * Math.sin(x * 0.1 + 2)) * clamp((x + 320) / 150) * clamp((500 - x) / 130), n = 9;
      for (let i = 0; i < n; i++) {
        const y = back_(x) + d * i / n;
        g.fillStyle = pick(r, [["#4f8a4b", "#5a9450"], ["#74ab54", "#83b85a"], ["#a9cf66", "#c5df76", "#94c45e"]][p]);
        oval(g, x + r() * 8, y, 8 - p, 6 - p, r());
      }
    }
    for (let i = 0; i < 90; i++) {
      const x = -250 + r() * 690, y = back_(x) + 8 + r() * 60;
      g.fillStyle = pick(r, ["#fff6de", "#ffb7c5", "#ffe078", "#e2c5ff"]);
      for (let k = 0; k < 5; k++) circle(g, x + Math.cos(k * 1.257) * 2.6, y + Math.sin(k * 1.257) * 2.6, 2);
      g.fillStyle = "#ffb84d";
      circle(g, x, y, 1.6);
    }
    g.fillStyle = vgrad(g, 480, 640, [[0, "rgba(214,236,196,0)"], [1, "rgba(214,236,196,.75)"]]);
    g.fillRect(-300, 480, 800, 160);
    g.restore();
    g.strokeStyle = "rgba(255,250,190,.75)";
    g.lineWidth = 4;
    g.beginPath();
    for (let x = -260; x <= 220; x += 6) g.lineTo(x, back_(x) - 1);
    g.stroke();
  }
  function bearTrees(g) {
    const r = rng(33);
    g.translate(-90, 0);
    for (const [x2, h, k] of [[-118, 62, 0], [-70, 96, 1], [-30, 74, 0], [22, 92, 0], [188, 128, 1], [228, 96, 0], [272, 112, 1], [318, 82, 0], [358, 86, 1], [402, 60, 0], [152, 66, 0]]) {
      const y2 = back_(x2) + 8;
      if (k) pine(g, x2, y2, h, "#3f8460", "#9ccb6b", r);
      else tree(g, x2, y2, h, r, x2 % 4 ? GR : ["#b0567a", "#d9738c", "#f093a0", "#ffb7b5", "#ffdccb"]);
    }
    const x = 88, y = back_(88) + 6;
    glow(g, x, y - 24, 60, "255,215,130", 0.5);
    g.fillStyle = "#8a5b49";
    g.fillRect(x + 14, y - 74, 9, 24);
    g.fillStyle = "#fbe9c9";
    rr(g, x - 26, y - 42, 52, 44, 4);
    g.fillStyle = "rgba(160,100,80,.25)";
    g.fillRect(x + 8, y - 42, 18, 44);
    g.fillStyle = "#d9615c";
    g.beginPath();
    g.moveTo(x - 36, y - 38);
    g.quadraticCurveTo(x - 14, y - 52, x, y - 78);
    g.quadraticCurveTo(x + 14, y - 52, x + 36, y - 38);
    g.quadraticCurveTo(x, y - 46, x - 36, y - 38);
    g.fill();
    g.fillStyle = "#ffd070";
    circle(g, x + 13, y - 24, 6.5);
    g.fillStyle = "#93573f";
    rr(g, x - 15, y - 28, 16, 30, 8);
    g.fillStyle = "#fff2b8";
    heart(g, x, y - 56, 4.5);
  }
  function ear(g) {
    const q = g.createRadialGradient(-8, -14, 4, 0, 0, 44);
    q.addColorStop(0, "#dca56b");
    q.addColorStop(1, "#94613f");
    g.fillStyle = q;
    circle(g, 0, 0, 40);
    g.fillStyle = "#7d4d43";
    oval(g, 1, 5, 25, 25);
    g.fillStyle = "#e8a08d";
    oval(g, 2, 9, 20, 20);
    g.strokeStyle = "rgba(255,240,180,.7)";
    g.lineWidth = 3.5;
    g.lineCap = "round";
    g.beginPath();
    g.arc(0, 0, 38, 3.6, 5);
    g.stroke();
  }
  function bearHead(g) {
    const r = rng(41);
    for (const d of [-1, 1]) {
      const px = d * 112, q2 = g.createRadialGradient(px - 14, 556, 8, px, 580, 76);
      q2.addColorStop(0, "#d59d66");
      q2.addColorStop(1, "#8a5a43");
      g.fillStyle = q2;
      oval(g, px, 584, 74, 36, d * 0.06);
      g.fillStyle = "rgba(80,45,45,.35)";
      for (const k of [-1, 0, 1]) oval(g, px + k * 24, 606, 3.5, 12, k * 0.15);
    }
    const face = () => {
      g.beginPath();
      g.moveTo(0, 352);
      g.bezierCurveTo(86, 350, 142, 404, 148, 474);
      g.bezierCurveTo(153, 548, 86, 590, 0, 590);
      g.bezierCurveTo(-86, 590, -153, 548, -148, 474);
      g.bezierCurveTo(-142, 404, -86, 350, 0, 352);
    };
    g.save();
    g.translate(6, 492);
    g.scale(1, 0.72);
    glow(g, 0, 0, 190, "70,40,45", 0.85);
    g.restore();
    const q = g.createRadialGradient(-50, 395, 15, 0, 480, 185);
    q.addColorStop(0, "#ebb878");
    q.addColorStop(0.5, "#c98d5a");
    q.addColorStop(1, "#8d5b45");
    face();
    g.fillStyle = q;
    g.fill();
    g.save();
    face();
    g.clip();
    fur(g, r, 480, (r2) => {
      const a = r2() * TAU, d = Math.sqrt(r2());
      return [Math.cos(a) * 145 * d, 475 + Math.sin(a) * 118 * d, Math.atan2(Math.sin(a), Math.cos(a) * 1.3)];
    }, ["rgba(255,226,165,.26)", "rgba(95,55,45,.13)", "rgba(226,168,110,.4)"], 14);
    g.restore();
    for (const d of [-1, 1]) glow(g, d * 98, 510, 42, "255,128,120", 0.62);
    const m = g.createRadialGradient(-14, 505, 6, 0, 530, 72);
    m.addColorStop(0, "#fff0d2");
    m.addColorStop(1, "#e6bd8d");
    g.fillStyle = m;
    oval(g, 0, 532, 66, 47);
    g.fillStyle = "#54353a";
    g.beginPath();
    g.moveTo(-23, 503);
    g.quadraticCurveTo(0, 490, 23, 503);
    g.quadraticCurveTo(24, 520, 0, 529);
    g.quadraticCurveTo(-24, 520, -23, 503);
    g.fill();
    g.fillStyle = "rgba(255,255,255,.55)";
    oval(g, -8, 503, 7, 3.2, -0.2);
    g.strokeStyle = "#54353a";
    g.lineWidth = 4.2;
    g.lineCap = "round";
    g.beginPath();
    g.moveTo(0, 528);
    g.lineTo(0, 540);
    g.moveTo(-27, 540);
    g.quadraticCurveTo(-13, 556, 0, 540);
    g.quadraticCurveTo(13, 556, 27, 540);
    g.stroke();
    g.lineWidth = 5.5;
    for (const d of [-1, 1]) {
      g.beginPath();
      g.moveTo(d * 80, 466);
      g.quadraticCurveTo(d * 60, 486, d * 38, 468);
      g.stroke();
      g.lineWidth = 3.4;
      for (const [a, b] of [[78, 7], [67, 9], [56, 9]]) {
        g.beginPath();
        g.moveTo(d * a, 473 + (78 - a) * 0.2);
        g.lineTo(d * (a + 4), 473 + b);
        g.stroke();
      }
      g.lineWidth = 5.5;
      g.save();
      g.strokeStyle = "rgba(110,65,50,.5)";
      g.beginPath();
      g.moveTo(d * 72, 434);
      g.quadraticCurveTo(d * 58, 426, d * 44, 433);
      g.stroke();
      g.restore();
    }
    for (let p = 0; p < 3; p++) for (let x = -92; x < 94; x += 5) {
      const top = 352 + x * x * 43e-4, d = (1 - p * 0.28) * (22 + 13 * Math.cos(x * 0.11) + 7 * Math.sin(x * 0.24));
      for (let i = 0; i < 5; i++) {
        g.fillStyle = pick(r, [["#4f8a4b"], ["#74ab54", "#83b85a"], ["#a9cf66", "#c9e27a"]][p]);
        oval(g, x + r() * 5, top - 5 + d * i / 5, 7 - p, 5.5 - p);
      }
    }
    for (const [x, y, s, c] of [[-56, 361, 9, "#ffb3c6"], [-34, 352, 11, "#fff4df"], [-8, 350, 9, "#ffd970"], [30, 352, 11, "#ffb3c6"], [58, 362, 9, "#e2c8ff"]]) {
      g.fillStyle = c;
      for (let k = 0; k < 5; k++) circle(g, x + Math.cos(k * 1.257 - 1.57) * s * 0.62, y + Math.sin(k * 1.257 - 1.57) * s * 0.62, s * 0.5);
      g.fillStyle = "#f5a13d";
      circle(g, x, y, s * 0.36);
    }
    g.strokeStyle = "rgba(255,246,190,.7)";
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(-146, 462);
    g.bezierCurveTo(-140, 412, -118, 386, -98, 372);
    g.stroke();
  }
  function mid(g, { x0, x1 }) {
    const r = rng(12), f0 = wave(17, 16, 90), f = (x) => 606 + f0(x) - 20 * clamp((Math.abs(x) - 190) / 200);
    for (let x = x0; x < x1 + 60; x += 46 + r() * 40) if (Math.abs(x) > 225) leaves(g, x, f(x) - 6, 54 + r() * 30, 38 + r() * 34, ["#4b8d63", "#63a566", "#87bd6b", "#b4d678"], r, 40, 0.3);
    const T = x1 > 500 ? 400 : 274;
    for (const [x, w, s, d] of [[-T, 70, 3, 1], [T + 12, 76, 5, -1], [-860, 88, 7, 1], [850, 80, 9, -1], [-1290, 84, 11, 1], [1270, 86, 13, -1], [1650, 80, 15, -1], [-1640, 80, 17, 1]]) if (x > x0 - 160 && x < x1 + 160) houseTree(g, x, 612, w, s, d);
    hills(g, x0, x1, f, vgrad(g, 575, 780, [[0, "#a4cf6e"], [0.25, "#7fb870"], [1, "#a9d8b4"]]));
    for (let x = x0; x < x1; x += 6) {
      const y = f(x);
      g.strokeStyle = pick(r, ["#c3e07a", "#8fc267", "#6fae62"]);
      g.lineWidth = 2.4;
      g.lineCap = "round";
      g.beginPath();
      g.moveTo(x, y + 5);
      g.quadraticCurveTo(x + 1, y - 5, x + (r() - 0.5) * 11, y - 7 - r() * 9);
      g.stroke();
    }
    for (const x of [-T, T + 12, -860, 850, -1290, 1270]) if (x > x0 && x < x1) leaves(g, x, f(x) + 6, 105, 17, ["#5f9f57", "#86bd62", "#b4d873"], r, 46, 0.55);
    const M = [[-186, 78, 34, 1, -0.05], [-150, 40, 20, 0, 0.08], [196, 100, 40, 0, 0.05], [158, 48, 22, 3, -0.06], [-655, 215, 92, 2, -0.03], [-545, 118, 54, 0, 0.06], [-318, 60, 28, 3, 0.04], [640, 224, 98, 1, 0.03], [528, 125, 56, 3, -0.05], [326, 62, 28, 2, 0.06], [740, 80, 36, 0, 0], [-745, 90, 42, 3, 0.04], [-960, 210, 94, 0, -0.03], [-1080, 120, 54, 1, 0.05], [960, 180, 84, 2, 0.03], [1085, 236, 100, 0, -0.02], [-700 + 140, 60, 28, 1, 0], [1420, 180, 84, 3, 0.03], [-1450, 190, 86, 2, 0.02]];
    for (const [x, h, w, c, tl] of M) if (h < 90 || Math.min(Math.abs(Math.abs(x) - T), Math.abs(Math.abs(x) - 855)) > 95) shroom(g, x, f(x) + 12, h, w, c, r, tl);
    for (let x = x0; x < x1; x += 55 + r() * 60) if (Math.abs(x) > 130) fern(g, x, f(x) + 16, 34 + r() * 24, pick(r, ["#4f9560", "#69aa5e", "#8abf62"]), r);
    for (let x = x0; x < x1; x += 13 + r() * 20) {
      const y = f(x) + 8 + r() * 45, s = 2 + r() * 2;
      g.fillStyle = pick(r, ["#fff8e4", "#ffc2cf", "#ffe48c", "#e0ccff"]);
      for (let k = 0; k < 5; k++) circle(g, x + Math.cos(k * 1.257) * s, y + Math.sin(k * 1.257) * s, s * 0.75);
    }
    g.fillStyle = vgrad(g, 610, 800, [[0, "rgba(206,235,204,0)"], [0.6, "rgba(206,235,204,.85)"], [1, "rgba(196,230,206,1)"]]);
    g.fillRect(x0, 610, x1 - x0, 390);
    g.fillStyle = vgrad(g, 800, 1e3, [[0, "rgba(120,190,165,0)"], [1, "rgba(120,190,165,.7)"]]);
    g.fillRect(x0, 800, x1 - x0, 200);
  }
  function canopy(g, { x0, x1 }) {
    const r = rng(77);
    for (let x = x0; x < x1; x += 70 + r() * 80) {
      if (Math.abs(x) < 110) continue;
      const L = 60 + r() * 130;
      g.strokeStyle = "#4c8a5c";
      g.lineWidth = 2.5;
      g.beginPath();
      g.moveTo(x, 0);
      g.quadraticCurveTo(x + 14, L * 0.6, x + 4, L);
      g.stroke();
      for (let y = 30; y < L; y += 11) {
        g.fillStyle = pick(r, ["#57a05a", "#7cbb62", "#a6d26c"]);
        oval(g, x + 8 + (y / 11 % 2 | 0 ? 6 : -6), y, 7, 4, y % 2 ? 0.5 : -0.5);
      }
      if (r() < 0.6) {
        g.fillStyle = "#ffd1dd";
        for (let k = 0; k < 5; k++) circle(g, x + 4 + Math.cos(k * 1.257) * 5, L + Math.sin(k * 1.257) * 5, 4.2);
        g.fillStyle = "#ffcf5e";
        circle(g, x + 4, L, 3);
      }
    }
    for (let x = x0 - 30; x < x1 + 60; x += 42) {
      const c = clamp((Math.abs(x) - 40) / 260);
      leaves(g, x, -8, 62, 34 + 60 * c + r() * 18, ["#256552", "#317a57", "#46935a", "#6bb062", "#a3d06c"], r, 46, 0.26);
    }
  }
  function shafts(g) {
    const r = rng(5);
    for (let i = 0; i < 11; i++) {
      const a = -1.15 + i * 0.23 + (r() - 0.5) * 0.12, w = 0.025 + r() * 0.05, L = 760;
      const q = g.createRadialGradient(0, 0, 60, 0, 0, L);
      q.addColorStop(0, "rgba(255,246,185,0)");
      q.addColorStop(0.18, "rgba(255,246,185,.5)");
      q.addColorStop(1, "rgba(255,246,185,0)");
      g.fillStyle = q;
      for (const k of [1, 0.6]) {
        g.beginPath();
        g.moveTo(0, 0);
        g.lineTo(Math.sin(a - w * k) * L, Math.cos(a - w * k) * L);
        g.lineTo(Math.sin(a + w * k) * L, Math.cos(a + w * k) * L);
        g.globalAlpha = 0.5;
        g.fill();
      }
    }
  }
  const fly = (g) => {
    glow(g, 0, 0, 20, "255,240,130", 0.9);
    g.fillStyle = "#fffde0";
    circle(g, 0, 0, 3);
  };
  const puff = (g) => glow(g, 0, 0, 20, "255,255,255", 0.95);
  const leaf = (g) => {
    g.fillStyle = "#c9e070";
    g.beginPath();
    g.moveTo(-9, 0);
    g.quadraticCurveTo(0, -8, 9, 0);
    g.quadraticCurveTo(0, 7, -9, 0);
    g.fill();
    g.strokeStyle = "#8fb552";
    g.lineWidth = 1;
    g.beginPath();
    g.moveTo(-8, 0);
    g.lineTo(8, 0);
    g.stroke();
  };
  const FL = Array.from({ length: 34 }, (_, i) => {
    const r = rng(i * 31 + 5);
    return { x: i < 13 ? (r() * 2 - 1) * 260 : (r() * 2 - 1) * 1250, y: 170 + r() * 430, a: r() * 9, s: 0.5 + r() * 0.8, f: 0.2 + r() * 0.4 };
  });
  WORLDS[0] = {
    name: "Fısıltı Ormanı",
    place: "Hayal ülkesi",
    music: 0,
    theme: { ink: "#234a3e", accent: "#e8705e", accent2: "#f2b84b", paper: "#fdf8e4", top: "#7cbf5a", topLight: "#b9e07a", topDark: "#4b8f4c", soil: "#a9764f", soilDark: "#7a5140", soilLight: "#cb9a68", water: "#6cc9c4", light: "255,236,150", dark: false },
    back(c, v) {
      const t = v.t, br = Math.sin(t * 0.95), B = v.cam * 0.16, bx = -12 - B;
      layer(c, v, "w0-sky", 0.04, sky);
      layer(c, v, "w0-pine", 0.1, pines, 130, 760);
      const s = 1 + br * 0.022;
      spr(c, v, "btree", bx + 90, 640 + 395 * (1 - s) * 1, 400, -550, 0, (g) => {
        g.translate(0, -640);
        bearTrees(g);
      }, 1, 1, br * 8e-3);
      spr(c, v, "body", bx + 90, 640, 400, -440, 0, (g) => {
        g.translate(0, -640);
        bearBody(g);
      }, 1 + br * 6e-3, s);
      for (let i = 0; i < 3; i++) {
        const k = (t * 0.16 + i / 3) % 1;
        c.globalAlpha = 0.6 * Math.sin(k * Math.PI);
        spr(c, v, "puff", bx + 108 + Math.sin(k * 5 + i) * 8, 146 - k * 70 - br * 8, 20, -20, 20, puff, 0.4 + k * 0.9);
      }
      c.globalAlpha = 1;
      const hy = -br * 3.5, tw = t % 7 < 0.9 ? Math.sin(t % 7 * 21) * 0.22 * (1 - t % 7 / 0.9) : 0;
      spr(c, v, "ear", bx - 106, 392 + hy, 46, -44, 44, ear);
      spr(c, v, "ear", bx + 106, 392 + hy, 46, -44, 44, ear, -1, 1, tw);
      spr(c, v, "head", bx, hy, 196, 335, 625, bearHead);
      for (let i = 0; i < 4; i++) {
        const k = (t * 0.1512 + 0.25 + i * 0.045) % 1;
        if (k > 0.5) continue;
        const q = k * 2, d = i % 2 ? 1 : -1;
        c.globalAlpha = 0.75 * Math.sin(q * Math.PI);
        spr(c, v, "puff", bx + d * (16 + q * 78), 514 + Math.sin(q * 3) * 8 - q * 12 + hy, 20, -20, 20, puff, 0.35 + q * 1.1);
      }
      c.globalAlpha = 0.62 + 0.2 * Math.sin(t * 0.5);
      spr(c, v, "shaft", -60 - v.cam * 0.04, 150, 760, 0, 760, shafts, 1, 1, Math.sin(t * 0.13) * 0.05);
      c.globalAlpha = 1;
      layer(c, v, "w0-mid", 0.3, mid);
      for (const f of FL) {
        const x = f.x - v.cam * f.f + Math.sin(t * 0.5 * f.s + f.a) * 34;
        if (Math.abs(x) > v.X + 25) continue;
        c.globalAlpha = clamp(0.55 + 0.5 * Math.sin(t * 2.1 * f.s + f.a * 3), 0.05, 1);
        spr(c, v, "fly", x, f.y + Math.sin(t * 0.8 * f.s + f.a * 2) * 20, 21, -21, 21, fly, f.s);
      }
      c.globalAlpha = 1;
      layer(c, v, "w0-top", 0.45, canopy, 0, 250);
    },
    front(c, v) {
      const t = v.t, W = v.X + 40;
      for (let i = 0; i < 7; i++) {
        const k = (t * (0.045 + i * 4e-3) + i * 0.37) % 1, x = i * 397.3 % (2 * W) - W + Math.sin(t * 0.7 + i * 2) * 46;
        c.globalAlpha = 0.8 * Math.min(1, 6 * k, 5 * (1 - k));
        spr(c, v, "leaf", x, k * 1040 - 20, 12, -10, 10, leaf, 0.8 + i % 3 * 0.2, 0.8 + 0.3 * Math.sin(t * 2 + i), t * 0.8 + i);
      }
      for (let i = 0; i < 5; i++) {
        c.globalAlpha = 0.4 + 0.4 * Math.sin(t * 1.7 + i * 2);
        spr(c, v, "fly", Math.sin(t * 0.21 + i * 1.9) * v.X * 0.9, 560 + Math.sin(t * 0.37 + i * 3) * 230, 21, -21, 21, fly, 0.8);
      }
      c.globalAlpha = 1;
    }
  };
})();
