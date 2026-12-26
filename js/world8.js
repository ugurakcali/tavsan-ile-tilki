(() => {
  const { rng, lerp, clamp, TAU, vgrad, glow, hills, wave, circle, oval, rr, heart, layer } = P;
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
  const MY = 416, MR = 158, F = 0.5;
  const top = (x) => 700 + Math.pow(Math.max(0, Math.abs(x) - 130), 2) * 9e-5;
  const LAMP = [[66, 372, 50], [104, 362, 104], [142, 384, 44], [180, 388, 112], [226, 412, 60], [288, 392, 112], [342, 398, 62], [394, 414, 96]];
  let S;
  P.tazelenince(() => {
    S = null;
  });
  const sky = (g, { x0, x1 }) => {
    g.fillStyle = vgrad(g, 0, 700, [[0, "#0e1038"], [0.3, "#1f1c5c"], [0.58, "#46307f"], [0.8, "#8a4b92"], [1, "#d97f95"]]);
    g.fillRect(x0, 0, x1 - x0, 1010);
    const r = rng(88), W = x1 - x0, D = {}, put = (c, x, y, w, h, a) => {
      D[c] = D[c] || dot(c);
      g.globalAlpha = a;
      g.drawImage(D[c], x - w, y - h, w * 2, h * 2);
    };
    const f = wave(4, 34, 210), band = (x) => 250 - x * 0.2 + f(x);
    g.globalCompositeOperation = "lighter";
    for (let i = 0; i < W * 0.3; i++) {
      const x = lerp(x0 - 40, x1 + 40, r()), o = (r() + r() + r() - 1.5) * 150, s = 30 + r() * 70, k = Math.abs(o) / 150;
      put(k < 0.3 ? "255,180,190" : r() < 0.5 ? "150,90,220" : "70,90,210", x, band(x) + o, s * 1.8, s * 0.8, 0.016 + r() * 0.03 * (1.3 - k));
    }
    g.globalAlpha = 1;
    g.globalCompositeOperation = "source-over";
    for (let i = 0; i < W * 3.2; i++) {
      const x = lerp(x0, x1, r()), y = i % 2 ? Math.pow(r(), 1.2) * 600 : band(x) + (r() + r() + r() - 1.5) * 150, calm = Math.abs(x) < 240 && y > 70 && y < 255, a = (0.25 + r() * 0.75) * clamp(1.15 - y / 640);
      g.fillStyle = ["rgba(255,255,255,", "rgba(255,220,236,", "rgba(200,214,255,", "rgba(255,236,196,"][i % 4] + (calm ? a * 0.6 : a) + ")";
      circle(g, x, y, 0.4 + Math.pow(r(), 6) * (calm ? 0.7 : 2));
    }
  };
  const moon = (g) => {
    g.translate(320, 320);
    glow(g, 0, 0, 320, "255,214,190", 0.5);
    glow(g, 0, 0, 235, "255,240,214", 0.55);
    g.save();
    g.beginPath();
    g.arc(0, 0, MR, 0, TAU);
    g.clip();
    const q = g.createRadialGradient(-40, -46, 20, 0, 0, MR * 1.05);
    q.addColorStop(0, "#fffdf0");
    q.addColorStop(0.55, "#fff0cf");
    q.addColorStop(0.86, "#ffdcb4");
    q.addColorStop(1, "#ffcfae");
    g.fillStyle = q;
    g.fillRect(-MR, -MR, MR * 2, MR * 2);
    const r = rng(6), D = dot("226,160,150");
    for (const [x, y, w, h] of [[-62, -50, 62, 46], [-20, -84, 44, 26], [52, -58, 60, 40], [78, 4, 40, 50], [-88, 26, 40, 48], [-30, 6, 34, 26], [30, 60, 46, 26], [-40, 92, 40, 20]]) for (let i = 0; i < 9; i++) {
      g.globalAlpha = 0.16;
      const a = w * (0.5 + r() * 0.6), b = h * (0.5 + r() * 0.6);
      g.drawImage(D, x + (r() - 0.5) * w - a, y + (r() - 0.5) * h - b, a * 2, b * 2);
    }
    g.globalAlpha = 1;
    for (let i = 0; i < 26; i++) {
      const x = (r() - 0.5) * 270, y = (r() - 0.5) * 270, s = 3 + r() * r() * 14;
      g.fillStyle = "rgba(222,160,140,.24)";
      circle(g, x, y, s);
      g.fillStyle = "rgba(255,252,236,.5)";
      circle(g, x + s * 0.16, y + s * 0.18, s * 0.82);
    }
    g.restore();
    g.strokeStyle = "rgba(255,255,244,.6)";
    g.lineWidth = 2;
    g.beginPath();
    g.arc(0, 0, MR - 1, 2.4, 5.4);
    g.stroke();
  };
  function roundTree(g, x, y, s, a, b, seed) {
    const r = rng(seed);
    g.fillStyle = "#33275f";
    g.fillRect(x - 2.4 * s, y - 22 * s, 4.8 * s, 24 * s);
    for (let i = 0; i < 13; i++) {
      const k = i / 12, o = r() * TAU, d = (1 - k * 0.4) * 9 * s;
      g.fillStyle = i < 6 ? a : b;
      g.globalAlpha = i < 6 ? 1 : 0.55;
      circle(g, x + Math.cos(o) * d - k * 5 * s, y - 36 * s + Math.sin(o) * d * 0.9 - k * 7 * s, (14 - k * 8) * s);
    }
    g.globalAlpha = 1;
  }
  const far = (g, { x0, x1 }) => {
    const a = wave(2, 26, 210), b = wave(7, 22, 150), c = wave(13, 16, 190), r = rng(9), dip = (x) => 24 * Math.exp(-x * x / 26e3);
    hills(g, x0, x1, (x) => 566 + a(x) + dip(x), vgrad(g, 530, 680, [[0, "#6d4a9c"], [1, "#c27aa4"]]));
    for (let x = x0; x < x1; x += 9 + r() * 12) if (Math.abs(x) > 70) roundTree(g, x, 570 + a(x) + dip(x), 0.26 + r() * 0.22, "#65458f", "#8a5fae", x | 0);
    g.fillStyle = vgrad(g, 560, 660, [[0, "rgba(255,180,190,0)"], [1, "rgba(255,186,190,.5)"]]);
    g.fillRect(x0, 560, x1 - x0, 110);
    const H2 = (x) => 612 + b(x) + dip(x) * 0.7;
    for (let x = x0; x < x1; x += 20 + r() * 44) if (Math.abs(x) > 90) roundTree(g, x, H2(x) + 4, 0.5 + r() * 0.5, "#4a3a80", "#7a5aa6", x * 2 | 0);
    hills(g, x0, x1, H2, vgrad(g, 590, 720, [[0, "#6a58a4"], [1, "#a272ac"]]));
    for (const x of [-96, -70, 84, 60, -330, -356, -300, 520, 548, 574, -860, -830, 900, 930]) {
      const y = H2(x) + 12 + x * 7 % 9;
      glow(g, x, y - 3, 20, "255,196,110", 0.55);
      g.fillStyle = "#4c3778";
      rr(g, x - 6, y - 6, 12, 9, 1);
      g.fillStyle = "#7d4c80";
      g.beginPath();
      g.moveTo(x - 9, y - 5);
      g.lineTo(x, y - 13);
      g.lineTo(x + 9, y - 5);
      g.fill();
      g.fillStyle = "#ffd98c";
      rr(g, x - 2, y - 4, 4, 5, 1.6);
    }
    {
      const x = -668, y = H2(x) + 6;
      g.fillStyle = vgrad(g, y - 100, y, [[0, "#9a78bd"], [1, "#5a4289"]]);
      g.beginPath();
      g.moveTo(x - 12, y - 84);
      g.lineTo(x + 12, y - 84);
      g.lineTo(x + 21, y);
      g.lineTo(x - 21, y);
      g.fill();
      g.fillStyle = "#8c4470";
      g.beginPath();
      g.arc(x, y - 82, 15, Math.PI, 0);
      g.fill();
      g.fillStyle = "#ffd98c";
      rr(g, x - 4, y - 52, 8, 11, 4);
      glow(g, x, y - 47, 24, "255,200,120", 0.6);
      g.strokeStyle = "#e4c4e0";
      g.lineWidth = 2.4;
      for (let i = 0; i < 4; i++) {
        g.save();
        g.translate(x, y - 84);
        g.rotate(0.4 + i * TAU / 4);
        g.beginPath();
        g.moveTo(0, 0);
        g.lineTo(0, -54);
        g.stroke();
        g.fillStyle = "rgba(255,226,240,.6)";
        g.fillRect(1.5, -52, 11, 38);
        g.restore();
      }
    }
    g.fillStyle = vgrad(g, 600, 700, [[0, "rgba(255,170,180,0)"], [1, "rgba(250,176,190,.4)"]]);
    g.fillRect(x0, 600, x1 - x0, 110);
    const H3 = (x) => 662 + c(x) + 10 * Math.exp(-x * x / 2e4);
    hills(g, x0, x1, H3, vgrad(g, 640, 800, [[0, "#51589c"], [1, "#3b3b7c"]]));
    for (let x = x0; x < x1; x += 40 + r() * 90) if (Math.abs(x) > 170) roundTree(g, x, H3(x) + 6, 1 + r() * 1, "#34346f", "#5a5fa4", x * 5 | 0);
  };
  function leaves(g, x, y, rx, ry, seed, n) {
    const r = rng(seed);
    g.fillStyle = "#1c2a55";
    for (let i = 0; i < 16; i++) {
      const a = r() * TAU, d = 0.3 + r() * 0.5;
      circle(g, x + Math.cos(a) * rx * d, y + Math.sin(a) * ry * d, ry * (0.34 + r() * 0.24));
    }
    for (let i = 0; i < n; i++) {
      const a = r() * TAU, d = Math.sqrt(r()), px = Math.cos(a) * d, py = Math.sin(a) * d, li = clamp(0.42 - px * 0.34 - py * 0.5 + (r() - 0.5) * 0.5), c = li > 0.8 ? "#c9e6b4" : li > 0.6 ? "#7fbf9d" : li > 0.4 ? "#4a8f8c" : li > 0.2 ? "#326a80" : "#264770";
      g.fillStyle = c;
      g.globalAlpha = 0.85;
      const s = 3 + r() * 3.6;
      oval(g, x + px * rx * 1.04, y + py * ry * 1.04, s, s * 0.52, r() * 3.1);
    }
    g.globalAlpha = 1;
  }
  function tree(g) {
    const bx = 262, by = top(262) + 10;
    const br = (p, w0, w1) => {
      const N = 22, L = [], R = [];
      for (let i = 0; i <= N; i++) {
        const k = i / N, q = 1 - k, X = q * q * q * p[0] + 3 * q * q * k * p[2] + 3 * q * k * k * p[4] + k * k * k * p[6], Y = q * q * q * p[1] + 3 * q * q * k * p[3] + 3 * q * k * k * p[5] + k * k * k * p[7], dx = 3 * q * q * (p[2] - p[0]) + 6 * q * k * (p[4] - p[2]) + 3 * k * k * (p[6] - p[4]), dy = 3 * q * q * (p[3] - p[1]) + 6 * q * k * (p[5] - p[3]) + 3 * k * k * (p[7] - p[5]), l = Math.hypot(dx, dy) || 1, w = lerp(w0, w1, Math.pow(k, 0.8));
        L.push([X - dy / l * w, Y + dx / l * w]);
        R.push([X + dy / l * w, Y - dx / l * w]);
      }
      g.beginPath();
      [...L, ...R.reverse()].forEach((a, i) => g[i ? "lineTo" : "moveTo"](...a));
      g.closePath();
      g.fill();
    };
    leaves(g, 300, 330, 130, 74, 1, 700);
    leaves(g, 420, 372, 90, 56, 2, 420);
    const wood = g.createLinearGradient(200, 0, 330, 0);
    wood.addColorStop(0, "#b98aa0");
    wood.addColorStop(0.25, "#7d5580");
    wood.addColorStop(1, "#38275a");
    g.fillStyle = wood;
    g.beginPath();
    g.moveTo(bx - 84, by + 8);
    g.bezierCurveTo(bx - 40, by - 12, bx - 34, by - 60, bx - 32, by - 120);
    g.bezierCurveTo(bx - 32, by - 170, bx - 44, by - 200, bx - 52, by - 240);
    g.lineTo(bx + 52, by - 250);
    g.bezierCurveTo(bx + 34, by - 200, bx + 32, by - 160, bx + 36, by - 110);
    g.bezierCurveTo(bx + 42, by - 50, bx + 54, by - 14, bx + 104, by + 12);
    g.quadraticCurveTo(bx + 40, by + 2, bx + 22, by + 16);
    g.quadraticCurveTo(bx - 10, by - 2, bx - 26, by + 14);
    g.quadraticCurveTo(bx - 50, by, bx - 84, by + 8);
    g.fill();
    br([236, 480, 226, 410, 160, 366, 72, 376], 24, 4);
    br([240, 470, 226, 390, 210, 340, 190, 290], 20, 5);
    br([282, 470, 300, 400, 380, 380, 452, 416], 23, 4);
    br([270, 470, 280, 390, 290, 340, 320, 280], 20, 5);
    br([330, 408, 370, 380, 390, 350, 430, 330], 10, 3);
    br([160, 384, 140, 350, 130, 340, 112, 326], 7, 2.5);
    const r = rng(19);
    g.lineCap = "round";
    for (let i = 0; i < 34; i++) {
      const x = bx - 26 + r() * 54, y = by - 220 + r() * 190;
      g.strokeStyle = r() < 0.5 ? "rgba(40,22,70,.35)" : "rgba(255,214,214,.2)";
      g.lineWidth = 1 + r() * 1.6;
      g.beginPath();
      g.moveTo(x, y);
      g.quadraticCurveTo(x + (r() - 0.5) * 12, y + 16, x + (r() - 0.5) * 8, y + 26 + r() * 20);
      g.stroke();
    }
    g.fillStyle = "#9b6d86";
    oval(g, bx - 2, by - 128, 15, 19);
    g.fillStyle = "#2c1a45";
    oval(g, bx - 1, by - 127, 11, 15);
    glow(g, bx - 1, by - 122, 20, "255,190,100", 0.7);
    g.strokeStyle = "#e3b4a8";
    g.lineWidth = 2;
    g.save();
    g.translate(bx - 6, by - 78);
    heart(g, 0, 0, 0);
    g.beginPath();
    g.moveTo(0, 10);
    g.bezierCurveTo(-17, -1, -9, -13, 0, -4);
    g.bezierCurveTo(9, -13, 17, -1, 0, 10);
    g.stroke();
    g.restore();
    for (const [x, y, w, h, s, n] of [[118, 330, 66, 36, 4, 330], [196, 312, 84, 50, 5, 470], [264, 288, 96, 46, 6, 480], [356, 318, 88, 50, 7, 450], [452, 372, 72, 46, 8, 340], [84, 362, 38, 20, 9, 120], [402, 338, 60, 36, 10, 240]]) leaves(g, x, y, w, h, s, n);
  }
  function house(g, x, y, s) {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    glow(g, 0, -40, 130, "255,180,100", 0.42);
    g.fillStyle = "#6b4a78";
    g.beginPath();
    g.moveTo(-50, 6);
    g.quadraticCurveTo(-36, -2, -30, -16);
    g.lineTo(30, -16);
    g.quadraticCurveTo(38, -2, 54, 6);
    g.fill();
    let q = g.createLinearGradient(-36, 0, 38, 0);
    q.addColorStop(0, "#e9c6b4");
    q.addColorStop(0.4, "#fff0d6");
    q.addColorStop(1, "#c193a4");
    g.fillStyle = q;
    g.beginPath();
    g.moveTo(-26, -78);
    g.bezierCurveTo(-26, -46, -40, -26, -38, 2);
    g.quadraticCurveTo(0, 10, 40, 2);
    g.bezierCurveTo(42, -26, 27, -46, 27, -78);
    g.fill();
    g.fillStyle = "rgba(110,50,100,.32)";
    g.beginPath();
    g.moveTo(-28, -76);
    g.quadraticCurveTo(0, -52, 28, -76);
    g.lineTo(28, -86);
    g.lineTo(-28, -86);
    g.fill();
    g.fillStyle = "#7a4a6c";
    rr(g, 26, -134, 13, 34, 3);
    g.fillStyle = "#a56a80";
    rr(g, 23, -137, 19, 7, 3);
    g.fillStyle = "#ffdcc0";
    oval(g, 0, -74, 62, 13);
    q = g.createRadialGradient(-24, -122, 6, 0, -86, 84);
    q.addColorStop(0, "#ff9d92");
    q.addColorStop(0.45, "#e85a72");
    q.addColorStop(1, "#8c2f66");
    g.fillStyle = q;
    g.beginPath();
    g.moveTo(-68, -76);
    g.bezierCurveTo(-68, -118, -34, -142, 0, -142);
    g.bezierCurveTo(34, -142, 68, -118, 68, -76);
    g.bezierCurveTo(50, -66, -50, -66, -68, -76);
    g.fill();
    g.save();
    g.clip();
    for (const [a, b, c, d] of [[-34, -110, 11, 8], [36, -106, 11, 9], [-54, -84, 8, 6], [57, -84, 8, 7], [26, -80, 6, 4], [-26, -82, 6, 4]]) {
      g.fillStyle = "#ffe9dc";
      oval(g, a, b, c, d);
      g.fillStyle = "rgba(210,120,140,.3)";
      oval(g, a + 2, b + 2, c * 0.7, d * 0.6);
    }
    g.restore();
    const win = (a, b, w) => {
      glow(g, a, b, w * 3.4, "255,205,110", 0.8);
      g.fillStyle = "#8c5668";
      circle(g, a, b, w + 2.6);
      g.fillStyle = vgrad(g, b - w, b + w, [[0, "#fff6c4"], [1, "#ffb854"]]);
      circle(g, a, b, w);
      g.fillStyle = "#8c5668";
      g.fillRect(a - 0.8, b - w, 1.6, w * 2);
      g.fillRect(a - w, b - 0.8, w * 2, 1.6);
    };
    win(-20, -40, 7.5);
    win(24, -42, 7.5);
    win(-4, -108, 7);
    g.fillStyle = "#8a4a62";
    g.beginPath();
    g.roundRect(-11, -36, 25, 41, [12.5, 12.5, 2, 2]);
    g.fill();
    g.fillStyle = vgrad(g, -34, 4, [[0, "#c97a68"], [1, "#94505f"]]);
    g.beginPath();
    g.roundRect(-8.5, -33, 20, 37, [10, 10, 1, 1]);
    g.fill();
    g.fillStyle = "#ffd98c";
    heart(g, 1.5, -20, 3.8);
    circle(g, 8, -11, 1.4);
    g.fillStyle = "#4f7d80";
    for (let i = 0; i < 13; i++) oval(g, -36 + Math.sin(i * 1.3) * 3 + i * 0.5, 2 - i * 5.4, 4, 2.5, i);
    g.fillStyle = "#ffb3cf";
    for (const [a, b] of [[-36, -12], [-33, -34], [-29, -52]]) circle(g, a, b, 2.4);
    g.restore();
  }
  const home = (g, { x0, x1 }) => {
    const r = rng(31);
    for (const [x, s] of [[-430, 1.9], [-530, 2.1], [-760, 2], [-900, 2.8], [-1130, 2.4], [-1290, 3], [620, 2.2], [740, 2.9], [930, 2.2], [1080, 2.9], [1270, 2.4]]) {
      const y = top(x) + 8;
      g.fillStyle = "#33264f";
      g.beginPath();
      g.moveTo(x - 9 * s, y);
      g.quadraticCurveTo(x - 3 * s, y - 14 * s, x - 3 * s, y - 40 * s);
      g.lineTo(x + 3 * s, y - 40 * s);
      g.quadraticCurveTo(x + 3 * s, y - 14 * s, x + 10 * s, y);
      g.fill();
      leaves(g, x, y - 50 * s, 27 * s, 23 * s, x | 0, 190 * s | 0);
    }
    g.save();
    g.translate(-30, 0);
    tree(g);
    g.restore();
    house(g, -158, 704, 0.88);
    g.fillStyle = "#c99fae";
    for (let i = 0; i < 8; i++) {
      const x = -262 - i * 20, y = top(x) + 4;
      rr(g, x, y - 25, 6, 28, 3);
      if (i < 7) {
        g.fillStyle = "#a87c98";
        rr(g, x - 20, y - 18, 24, 3.6, 1.8);
        rr(g, x - 20, y - 9, 24, 3.6, 1.8);
        g.fillStyle = "#c99fae";
      }
    }
    const grassTop = vgrad(g, 696, 1e3, [[0, "#6fa08e"], [0.05, "#47807f"], [0.22, "#2f5a72"], [0.6, "#253c66"], [1, "#1c2650"]]);
    hills(g, x0, x1, top, grassTop, 1010, 4);
    g.lineWidth = 3;
    g.strokeStyle = "rgba(255,236,200,.42)";
    g.beginPath();
    for (let x = x0; x < x1; x += 6) g.lineTo(x, top(x) + 1.5);
    g.stroke();
    const D = dot("255,226,190");
    g.globalAlpha = 0.28;
    g.drawImage(D, -210, 640, 420, 170);
    g.globalAlpha = 0.4;
    g.drawImage(D, -270, 680, 190, 70);
    g.globalAlpha = 1;
    g.fillStyle = "rgba(255,220,196,.3)";
    g.beginPath();
    g.moveTo(-180, 707);
    g.bezierCurveTo(-176, 760, -60, 780, -90, 850);
    g.bezierCurveTo(-110, 910, 10, 940, 0, 1e3);
    g.lineTo(90, 1e3);
    g.bezierCurveTo(90, 930, -30, 900, -20, 850);
    g.bezierCurveTo(-10, 780, -140, 760, -162, 706);
    g.fill();
    for (let i = 0; i < 22; i++) {
      const k = i / 21, y = 716 + k * 280, x = lerp(-168, 34, k) + Math.sin(k * 7) * 26;
      g.fillStyle = "rgba(255,232,214,.32)";
      oval(g, x + (r() - 0.5) * 18 * (1 + k), y, 5 + k * 13, 2 + k * 5);
    }
    g.lineCap = "round";
    const n = (x1 - x0) * 1.9;
    for (let i = 0; i < n; i++) {
      const k = i / n, x = lerp(x0, x1, r()), mid = Math.abs(x) < 110, y = top(x) + 3 + k * k * 290, h = (5 + r() * 8) * (1 + k * 1.7) * (k < 0.12 && mid ? 0.55 : 1), b = (r() - 0.5) * h * 0.8;
      g.strokeStyle = k < 0.12 ? ["#8fbd9c", "#5f988c", "#b9d6a6"][i % 3] : ["rgba(95,152,148,.55)", "rgba(62,108,128,.7)", "rgba(130,184,160,.4)"][i % 3];
      g.lineWidth = 1.2 + k * 1.4;
      g.beginPath();
      g.moveTo(x, y);
      g.quadraticCurveTo(x, y - h * 0.6, x + b, y - h);
      g.stroke();
    }
    const m = (x1 - x0) / 7;
    for (let i = 0; i < m; i++) {
      const k = i / m, x = lerp(x0, x1, r());
      const y = top(x) + (k < 0.15 && Math.abs(x) < 120 ? 14 : 2) + k * 270, s = (1.7 + r() * 1.3) * (1 + k * 1.3), h = 7 * s * 0.8, c = ["#ffd1e4", "#fff1c4", "#cdbbff", "#ff9fbc", "#ffffff"][i * 7 % 5];
      g.strokeStyle = "#5f988c";
      g.lineWidth = 0.5 * s;
      g.beginPath();
      g.moveTo(x, y + h * 0.4);
      g.lineTo(x, y - h);
      g.stroke();
      g.globalAlpha = 0.92 - k * 0.25;
      g.fillStyle = c;
      if (i % 4 === 0) {
        for (let j = 0; j < 4; j++) circle(g, x + (j % 2 - 0.5) * s * 1.2, y - h - j * s * 1.1, s * (0.9 - j * 0.13));
      } else {
        for (let j = 0; j < 5; j++) oval(g, x + Math.cos(j * TAU / 5) * s, y - h + Math.sin(j * TAU / 5) * s * 0.8, s * 0.75, s * 0.6, j * TAU / 5);
        g.fillStyle = "#ffc65c";
        circle(g, x, y - h, s * 0.52);
      }
      g.globalAlpha = 1;
    }
    for (const [x, s] of [[-236, 0.5], [-112, 0.34], [330, 0.5], [170, 0.36], [-480, 0.6], [560, 0.6]]) {
      const y = top(x) + 6;
      g.fillStyle = "#ffe9d2";
      rr(g, x - 7 * s, y - 24 * s, 14 * s, 26 * s, 6 * s);
      g.fillStyle = "#e4627c";
      g.beginPath();
      g.ellipse(x, y - 22 * s, 22 * s, 20 * s, 0, Math.PI, 0);
      g.fill();
      g.fillStyle = "#fff0e6";
      circle(g, x - 8 * s, y - 31 * s, 3.4 * s);
      circle(g, x + 7 * s, y - 28 * s, 2.8 * s);
    }
  };
  const lampArt = (on) => (g) => {
    g.fillStyle = on ? "#8a4a5c" : "#4a3560";
    rr(g, 13, 6, 14, 5, 2);
    rr(g, 14, 42, 12, 4, 2);
    if (on) {
      const q = g.createRadialGradient(20, 28, 2, 20, 27, 20);
      q.addColorStop(0, "#fffbe0");
      q.addColorStop(0.45, "#ffdf85");
      q.addColorStop(1, "#ff9150");
      g.fillStyle = q;
    } else {
      const q = g.createLinearGradient(4, 0, 36, 0);
      q.addColorStop(0, "#b77f9b");
      q.addColorStop(0.4, "#8a5f90");
      q.addColorStop(1, "#513a72");
      g.fillStyle = q;
    }
    oval(g, 20, 26.5, 15.5, 17);
    g.strokeStyle = on ? "rgba(214,96,50,.4)" : "rgba(40,24,70,.35)";
    g.lineWidth = 1;
    for (const k of [15.5, 9, 3]) {
      g.beginPath();
      g.ellipse(20, 26.5, k, 17, 0, 0, TAU);
      g.stroke();
    }
    g.fillStyle = on ? "rgba(236,84,96,.85)" : "rgba(60,34,84,.5)";
    heart(g, 20, 26, 5);
    g.fillStyle = on ? "#ffc06a" : "#6b4a80";
    rr(g, 19, 45, 2, 9, 1);
  };
  function init() {
    S = {
      moon: mk(640, 640, 1.2, moon),
      w: dot("255,255,255"),
      y: dot("255,214,120"),
      o: dot("255,164,84"),
      g: dot("220,255,140"),
      p: dot("255,140,180"),
      off: mk(40, 56, 2.2, lampArt(false)),
      on: mk(40, 56, 2.2, lampArt(true)),
      hearts: ["255,96,146", "255,168,84", "255,176,206"].map((c) => mk(60, 60, 1.4, (g) => {
        glow(g, 30, 30, 30, c, 0.75);
        g.fillStyle = `rgb(${c})`;
        heart(g, 30, 30, 11);
        g.fillStyle = "rgba(255,255,255,.6)";
        oval(g, 24.5, 24.5, 3, 2, -0.6);
      })),
      smoke: dot("255,226,232")
    };
  }
  WORLDS[8] = {
    name: "Yuva",
    place: "Ev",
    music: 8,
    theme: { ink: "#2c2154", accent: "#ff8fa8", accent2: "#ffc65c", paper: "#fff4e4", top: "#6fae92", topLight: "#b5dca8", topDark: "#3f7d7c", soil: "#5b4a82", soilDark: "#3c2f63", soilLight: "#8069a6", water: "#5a86c9", light: "255,214,130", dark: true },
    back(c, v) {
      if (!S) init();
      const t = v.t, X = v.X, cam = v.cam, lit = clamp(v.lit || 0), hx = -cam * F;
      const add = () => c.globalCompositeOperation = "lighter", norm = () => {
        c.globalCompositeOperation = "source-over";
        c.globalAlpha = 1;
      };
      const spr = (im, x, y, s, a) => {
        c.globalAlpha = a;
        c.drawImage(im, x - s, y - s, s * 2, s * 2);
      };
      layer(c, v, "w8-sky", 0.03, sky, 0, 1e3);
      add();
      for (let i = 0; i < 18; i++) {
        const x = (i * 0.618 % 1 * 2 - 1) * X, y = 24 + i * i * 37 % 420, a = 0.5 + 0.5 * Math.sin(t * (0.8 + i % 5 * 0.3) + i * 2.4);
        spr(S.w, x, y, 3 + a * 7, a * (y > 70 && y < 255 && Math.abs(x) < 240 ? 0.35 : 0.85));
      }
      norm();
      {
        const b = Math.sin(t * 0.5) * 0.5 + 0.5;
        c.globalAlpha = 1;
        c.drawImage(S.moon, -320 - cam * 0.05, MY - 320, 640, 640);
        add();
        spr(S.o, -cam * 0.05, MY, 300 + b * 24, 0.1 + lit * 0.1);
        norm();
      }
      layer(c, v, "w8-far", 0.2, far, 480, 1e3);
      for (let i = 0; i < 5; i++) {
        const l = (t * 0.09 + i / 5) % 1;
        spr(S.smoke, -129 + hx + Math.sin(l * 5 + i) * 8 + l * 26, 578 - l * 92, 8 + l * 20, 0.34 * Math.sin(l * Math.PI));
      }
      norm();
      layer(c, v, "w8-home", F, home, 220, 1e3);
      c.lineWidth = 1.5;
      LAMP.forEach(([x, y, l], i) => {
        const k = clamp(lit * 8.4 - i), a = Math.sin(t * 0.9 + i * 1.3) * 0.05, px = x + hx;
        if (px < -X - 60 || px > X + 60) return;
        const lx = px - Math.sin(a) * (l + 26), ly = y + l + 26;
        if (k > 0) {
          add();
          spr(S.o, lx, ly, 78 + Math.sin(t * 2.1 + i) * 5, 0.34 * k);
          spr(S.y, lx, ly, 38, 0.4 * k);
          norm();
        }
        c.save();
        c.translate(px, y);
        c.rotate(a);
        c.strokeStyle = "rgba(232,196,214,.65)";
        c.beginPath();
        c.moveTo(0, 0);
        c.lineTo(0, l + 4);
        c.stroke();
        if (k < 1) c.drawImage(S.off, -20, l - 2, 40, 56);
        if (k > 0) {
          c.globalAlpha = k;
          c.drawImage(S.on, -20, l - 2, 40, 56);
        }
        c.restore();
      });
      add();
      if (lit > 0) {
        c.globalAlpha = lit * 0.26;
        c.drawImage(S.o, hx - 160, 470, 900, 440);
        c.globalAlpha = lit * 0.2;
        c.drawImage(S.o, -X * 1.4, 520, X * 2.8, 420);
        c.globalAlpha = lit * 0.12;
        c.drawImage(S.p, -X * 1.5, 100, X * 3, 800);
      }
      for (let i = 0; i < 24; i++) {
        const x = (i * 0.7549 % 1 * 2 - 1) * X * 1.02 + Math.sin(t * 0.4 + i * 1.7) * 34 + hx * 0.6, y = 610 + i * i * 29 % 210 + Math.sin(t * 0.6 + i * 2.3) * 22, a = Math.max(0, Math.sin(t * (1 + i % 4 * 0.2) + i * 2.1));
        if (a > 0.02) {
          spr(S.g, x, y, 13, a * 0.55);
          spr(S.w, x, y, 3.6, a);
        }
      }
      const ho = clamp((lit - 0.35) / 0.65);
      if (ho > 0) {
        norm();
        const n = X > 600 ? 34 : 20;
        for (let i = 0; i < n; i++) {
          const l = (t * (0.045 + i % 4 * 8e-3) + i * 0.618) % 1, x = (i * 271 % 1e3 / 500 - 1) * X * 0.95 + Math.sin(l * 6 + i) * 24, y = 740 - l * 640, s = 15 + i % 4 * 6;
          c.globalAlpha = ho * Math.min(1, l * 6) * clamp((1 - l) * 2.4) * (y < 260 && Math.abs(x) < 240 ? 0.5 : 1);
          c.drawImage(S.hearts[i % 3], x - s, y - s, s * 2, s * 2);
        }
      }
      norm();
    },
    front(c, v) {
      if (!S) init();
      const X = v.X + 20, n = X > 600 ? 16 : 9, t = v.t;
      c.globalCompositeOperation = "lighter";
      for (let i = 0; i < n; i++) {
        const x = ((i * 271.3 + t * (5 + i % 3 * 3) - v.cam * 0.7) % (2 * X) + 2 * X) % (2 * X) - X, y = 540 + i * 97 % 420 + Math.sin(t * 0.5 + i * 2) * 30, s = 7 + i % 3 * 5;
        c.globalAlpha = 0.1 + 0.24 * Math.max(0, Math.sin(t * 0.9 + i * 2));
        c.drawImage(S[i % 2 ? "y" : "g"], x - s, y - s, s * 2, s * 2);
      }
      c.globalAlpha = 1;
      c.globalCompositeOperation = "source-over";
    }
  };
})();
