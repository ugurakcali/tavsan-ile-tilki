(() => {
  const { rng, lerp, clamp, TAU, vgrad, glow, hills, wave, circle, oval, rr, heart, cloud, layer } = P;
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
  const EX = 0, EY = 404, ER = 138, smooth = (q) => q * q * (3 - 2 * q);
  let S;
  P.tazelenince(() => {
    S = null;
  });
  const RAB = { p: [[0, 0], [-13, -20], [-25, -30], [-12, -82], [-35, -35], [-47, -84], [-46, -26], [-76, 8], [-98, 44], [-112, 48], [-104, 68], [-42, 74], [-30, 36], [-12, 14]], e: [-24, -8] };
  const FOX = { p: [[0, 0], [22, -16], [27, -52], [40, -30], [58, -50], [56, -8], [80, 22], [96, 50], [124, 34], [134, -12], [148, 40], [116, 74], [40, 74], [34, 34], [18, 15]], e: [28, -4] };
  const pathOf = (p) => {
    const q = new Path2D();
    p.forEach((a, i) => q[i ? "lineTo" : "moveTo"](a[0], a[1]));
    q.closePath();
    return q;
  };
  function planet(g) {
    const R = ER;
    g.translate(180, 180);
    glow(g, 0, 0, 180, "110,190,255", 0.75);
    glow(g, 0, 0, 176, "190,140,255", 0.35);
    g.save();
    g.beginPath();
    g.arc(0, 0, R, 0, TAU);
    g.clip();
    let q = g.createRadialGradient(-50, -60, 10, 0, 0, R * 1.05);
    q.addColorStop(0, "#a8f0ff");
    q.addColorStop(0.35, "#4fb8f2");
    q.addColorStop(0.75, "#2f6fd6");
    q.addColorStop(1, "#2c3fa6");
    g.fillStyle = q;
    g.fillRect(-R, -R, 2 * R, 2 * R);
    g.lineWidth = 1;
    for (let i = -5; i < 6; i++) {
      g.strokeStyle = "rgba(255,255,255,.08)";
      g.beginPath();
      g.ellipse(0, i * 26, R, 9, 0, 0, Math.PI);
      g.stroke();
    }
    const blob = (x, y, r2, seed, sx = 1) => {
      const f = wave(seed, r2 * 0.32, 0.55);
      g.beginPath();
      for (let a = 0; a <= TAU + 0.01; a += 0.1) g.lineTo(x + Math.cos(a) * (r2 + f(a) * Math.sin(a / 2)) * sx, y + Math.sin(a) * (r2 + f(a) * Math.sin(a / 2)));
      g.closePath();
    };
    const lands = [[-118, -52, 30, 1, 0.7], [-104, 62, 34, 2, 0.8], [100, -92, 30, 3, 1.1], [122, 8, 26, 4, 0.6], [70, 104, 26, 5, 1.4], [-30, -128, 26, 6, 2.2], [-20, 134, 20, 8, 2.4]];
    for (const l of lands) {
      g.lineWidth = 10;
      g.strokeStyle = "rgba(150,245,240,.35)";
      blob(...l);
      g.stroke();
      g.fillStyle = vgrad(g, l[1] - 40, l[1] + 40, [[0, "#a9e58c"], [1, "#3fae8a"]]);
      g.fill();
    }
    const hx = -4, hy = -2, hs = 76;
    g.lineJoin = "round";
    for (const [w, a] of [[26, 0.14], [16, 0.22], [8, 0.38]]) {
      g.lineWidth = w;
      g.strokeStyle = `rgba(170,250,240,${a})`;
      g.fillStyle = "rgba(0,0,0,0)";
      heart(g, hx, hy, hs);
      g.stroke();
    }
    g.fillStyle = vgrad(g, -70, 66, [[0, "#ffc3d6"], [0.45, "#ff8fb4"], [1, "#e8629d"]]);
    heart(g, hx, hy, hs);
    g.save();
    g.clip();
    const r = rng(3);
    for (let i = 0; i < 46; i++) {
      g.fillStyle = ["rgba(255,226,170,.4)", "rgba(255,240,245,.3)", "rgba(205,70,140,.2)", "rgba(170,235,170,.35)"][i % 4];
      oval(g, hx - 80 + r() * 160, hy - 60 + r() * 120, 4 + r() * 13, 2 + r() * 5, (r() - 0.5) * 0.7);
    }
    g.fillStyle = "#fff4f8";
    for (let i = 0; i < 9; i++) {
      const x = hx - 50 + r() * 34 + i % 2 * 62, y = hy - 32 + r() * 34;
      g.beginPath();
      g.moveTo(x - 6, y + 5);
      g.lineTo(x, y - 5);
      g.lineTo(x + 6, y + 5);
      g.fill();
    }
    g.strokeStyle = "rgba(120,225,255,.9)";
    g.lineWidth = 2.2;
    g.beginPath();
    g.moveTo(-30, -24);
    g.quadraticCurveTo(-10, -6, -14, 12);
    g.quadraticCurveTo(-10, 30, -2, 52);
    g.stroke();
    g.restore();
    q = g.createRadialGradient(-62, -66, R * 0.72, -40, -44, R * 1.52);
    q.addColorStop(0, "rgba(26,14,84,0)");
    q.addColorStop(0.38, "rgba(26,14,84,.45)");
    q.addColorStop(1, "rgba(20,10,70,.93)");
    g.fillStyle = q;
    g.fillRect(-R, -R, 2 * R, 2 * R);
    const city = (x, y, n, sp) => {
      glow(g, x, y, sp * 1.5, "255,190,90", 0.5);
      for (let i = 0; i < n; i++) {
        const a = r() * TAU, d = r() * r() * sp;
        g.fillStyle = r() < 0.5 ? "#fff0b8" : "#ffc766";
        circle(g, x + Math.cos(a) * d, y + Math.sin(a) * d * 0.7, 0.5 + r() * 0.9);
      }
    };
    [[52, 14, 34, 16], [34, 38, 26, 13], [62, -14, 24, 12], [14, 50, 18, 10], [118, 8, 26, 13], [72, 102, 34, 18], [98, 78, 16, 12], [104, -48, 16, 10], [44, 116, 14, 9], [-6, 128, 14, 10]].forEach((a) => city(...a));
    g.strokeStyle = "rgba(255,214,130,.35)";
    g.lineWidth = 0.8;
    g.beginPath();
    g.moveTo(62, -14);
    g.lineTo(52, 14);
    g.lineTo(34, 38);
    g.lineTo(14, 50);
    g.stroke();
    g.lineWidth = 12;
    g.strokeStyle = "rgba(150,225,255,.22)";
    g.beginPath();
    g.arc(0, 0, R - 4, 0, TAU);
    g.stroke();
    g.lineWidth = 5;
    g.strokeStyle = "rgba(210,248,255,.75)";
    g.beginPath();
    g.arc(1, 1, R, 2.7, 5.3);
    g.stroke();
    g.restore();
  }
  const clouds = (g) => {
    const r = rng(14);
    for (let i = 0; i < 15; i++) {
      g.fillStyle = `rgba(255,255,255,${0.4 + r() * 0.35})`;
      const x = 30 + i * 41, y = 24 + r() * 235, w = 16 + r() * 22;
      if (y > 90 && y < 200 && i % 3) continue;
      g.beginPath();
      g.roundRect(x - w * 1.2, y, w * 2.4, 6, 3);
      g.roundRect(x - w * 0.5, y + 4, w * 2.2, 5, 2.5);
      for (const [a, b] of [[-0.5, 6], [0.1, 9], [0.6, 6]]) {
        g.moveTo(x + a * w + b, y + 2);
        g.arc(x + a * w, y + 2, b, 0, TAU);
      }
      g.fill();
    }
  };
  function rocket(g, a = "#ff7fa8") {
    g.fillStyle = a;
    for (const s of [-1, 1]) {
      g.beginPath();
      g.moveTo(s * 9, 6);
      g.quadraticCurveTo(s * 23, 14, s * 20, 31);
      g.quadraticCurveTo(s * 14, 24, s * 7, 23);
      g.fill();
    }
    const q = g.createLinearGradient(-14, 0, 14, 0);
    q.addColorStop(0, "#ffffff");
    q.addColorStop(0.6, "#efe6ff");
    q.addColorStop(1, "#a99be0");
    g.fillStyle = q;
    g.beginPath();
    g.moveTo(0, -34);
    g.bezierCurveTo(18, -16, 17, 10, 9, 25);
    g.lineTo(-9, 25);
    g.bezierCurveTo(-17, 10, -18, -16, 0, -34);
    g.fill();
    g.fillStyle = a;
    g.beginPath();
    g.moveTo(0, -34);
    g.quadraticCurveTo(9, -26, 11.5, -16);
    g.quadraticCurveTo(0, -12, -11.5, -16);
    g.quadraticCurveTo(-9, -26, 0, -34);
    g.fill();
    g.fillStyle = "#8d7bd0";
    circle(g, 0, -3, 7.4);
    g.fillStyle = "#8fe9ff";
    circle(g, 0, -3, 5.4);
    g.fillStyle = "rgba(255,255,255,.85)";
    oval(g, -1.8, -5, 2, 1.3, -0.6);
    g.fillStyle = a;
    heart(g, 0, 13, 4.2);
    g.fillStyle = "#7566bd";
    rr(g, -7, 24, 14, 4, 2);
  }
  function ringed(g, x, y, r, c, rot) {
    glow(g, x, y, r * 2.3, c[3], 0.35);
    g.save();
    g.translate(x, y);
    g.rotate(rot);
    const ring = (a, b) => {
      for (const [k, w, col] of [[1.95, 0.1, "rgba(255,226,190,.55)"], [1.72, 0.16, "rgba(255,190,214,.85)"], [1.48, 0.1, "rgba(205,190,255,.7)"]]) {
        g.lineWidth = r * w;
        g.strokeStyle = col;
        g.beginPath();
        g.ellipse(0, 0, r * k, r * k * 0.27, 0, a, b);
        g.stroke();
      }
    };
    ring(Math.PI, TAU);
    g.save();
    g.beginPath();
    g.arc(0, 0, r, 0, TAU);
    g.clip();
    g.fillStyle = vgrad(g, -r, r, [[0, c[0]], [0.5, c[1]], [1, c[2]]]);
    g.fillRect(-r, -r, 2 * r, 2 * r);
    for (let i = -3; i < 4; i++) {
      g.fillStyle = i % 2 ? "rgba(255,255,255,.16)" : "rgba(120,40,130,.12)";
      oval(g, 0, i * r * 0.3, r * 1.1, r * 0.1);
    }
    const q = g.createRadialGradient(-r * 0.4, -r * 0.45, r * 0.3, 0, 0, r * 1.15);
    q.addColorStop(0, "rgba(255,255,255,.35)");
    q.addColorStop(0.4, "rgba(255,255,255,0)");
    q.addColorStop(1, "rgba(50,16,100,.65)");
    g.fillStyle = q;
    g.fillRect(-r, -r, 2 * r, 2 * r);
    g.restore();
    ring(0, Math.PI);
    g.restore();
  }
  function crystal(g, x, y, s, col, seed) {
    const r = rng(seed);
    glow(g, x, y - 18 * s, 62 * s, col[3], 0.5);
    for (let i = 0; i < 6; i++) {
      const o = [-2.4, 2.4, -1.5, 1.5, -0.5, 0.6][i], h = s * (54 - Math.abs(o) * 13 + r() * 10), w = s * (8 - Math.abs(o)), a = o * 0.2;
      g.save();
      g.translate(x + o * 7 * s, y + 3 * s);
      g.rotate(a);
      g.fillStyle = vgrad(g, -h, 0, [[0, col[0]], [1, col[1]]]);
      g.beginPath();
      g.moveTo(-w, 0);
      g.lineTo(-w, -h * 0.72);
      g.lineTo(0, -h);
      g.lineTo(w, -h * 0.72);
      g.lineTo(w, 0);
      g.fill();
      g.fillStyle = "rgba(255,255,255,.4)";
      g.beginPath();
      g.moveTo(-w, 0);
      g.lineTo(-w, -h * 0.72);
      g.lineTo(0, -h);
      g.lineTo(-w * 0.2, -h * 0.66);
      g.lineTo(-w * 0.2, 0);
      g.fill();
      g.fillStyle = col[2];
      g.beginPath();
      g.moveTo(w, 0);
      g.lineTo(w, -h * 0.72);
      g.lineTo(w * 0.35, -h * 0.6);
      g.lineTo(w * 0.35, 0);
      g.fill();
      g.restore();
    }
  }
  const CY = ["#eaffff", "#5fd8f2", "rgba(50,110,210,.4)", "120,235,255"], PK = ["#fff0fa", "#ff84c0", "rgba(170,50,150,.4)", "255,140,205"], AM = ["#fffbe0", "#ffc26a", "rgba(210,100,70,.4)", "255,205,120"];
  function crater(g, x, y, w, hi, lo) {
    const h = w * 0.3;
    g.fillStyle = hi;
    oval(g, x, y, w, h);
    g.fillStyle = vgrad(g, y - h, y + h, [[0, lo], [1, hi]]);
    oval(g, x, y + h * 0.1, w * 0.84, h * 0.76);
    g.fillStyle = "rgba(255,255,255,.13)";
    oval(g, x, y + h * 0.42, w * 0.5, h * 0.25);
    g.strokeStyle = "rgba(255,240,255,.5)";
    g.lineWidth = Math.max(1, w * 0.035);
    g.beginPath();
    g.ellipse(x, y, w * 0.97, h * 0.95, 0, 0.3, Math.PI - 0.3);
    g.stroke();
  }
  const sky = (g, { x0, x1 }) => {
    g.fillStyle = vgrad(g, 0, 700, [[0, "#0d0830"], [0.35, "#241356"], [0.7, "#4a2584"], [1, "#9a58b0"]]);
    g.fillRect(x0, 0, x1 - x0, 1010);
    const D = {}, r = rng(77), put = (c, x, y, w, h, a) => {
      D[c] = D[c] || dot(c);
      g.globalAlpha = a;
      g.drawImage(D[c], x - w, y - h, w * 2, h * 2);
    };
    const f = wave(5, 60, 260), band = (x) => 330 - x * 0.22 + f(x);
    g.globalCompositeOperation = "lighter";
    const W = x1 - x0;
    for (let i = 0; i < W * 0.42; i++) {
      const x = lerp(x0 - 60, x1 + 60, r()), o = (r() + r() + r() - 1.5) * 200, s = 26 + r() * 85, k = Math.abs(o) / 200;
      put(k < 0.22 ? "255,150,190" : k < 0.55 ? r() < 0.6 ? "200,70,210" : "110,80,240" : r() < 0.5 ? "40,110,220" : "40,170,200", x, band(x) + o, s * (1 + r()), s * 0.72, (0.05 + r() * 0.09) * (1.1 - k * 0.5));
    }
    g.globalCompositeOperation = "source-over";
    for (let i = 0; i < W * 0.1; i++) {
      const x = lerp(x0, x1, r()), o = 26 + (r() - 0.5) * 90, s = 12 + r() * 36;
      put("26,8,64", x, band(x) + o + Math.sin(x / 60) * 26, s * 2.3, s, 0.22 + r() * 0.2);
    }
    g.globalCompositeOperation = "lighter";
    for (let i = 0; i < W * 0.1; i++) {
      const x = lerp(x0, x1, r()), o = (r() - 0.5) * 130;
      put("255,215,190", x, band(x) + o, 8 + r() * 24, 6 + r() * 14, 0.12 + r() * 0.16);
    }
    g.globalCompositeOperation = "source-over";
    g.globalAlpha = 1;
    for (let i = 0; i < W * 1.7; i++) {
      const x = lerp(x0, x1, r()), y = i % 3 ? r() * 640 : band(x) + (r() + r() - 1) * 170;
      g.fillStyle = ["rgba(255,255,255,", "rgba(255,214,236,", "rgba(190,226,255,", "rgba(255,240,196,"][i % 4] + (0.3 + r() * 0.7) + ")";
      circle(g, x, y, 0.45 + Math.pow(r(), 6) * 2.1);
    }
    for (let i = 0; i < W / 90; i++) {
      const x = lerp(x0, x1, r()), y = 30 + r() * 450, s = 5 + r() * 8;
      glow(g, x, y, s * 1.6, "220,220,255", 0.6);
      g.fillStyle = "#fff";
      for (const a of [0, 1]) {
        g.beginPath();
        g.moveTo(x - (a ? s : 0.9), y - (a ? 0.9 : s));
        g.quadraticCurveTo(x, y, x + (a ? s : 0.9), y - (a ? 0.9 : s));
        g.lineTo(x + (a ? s : 0.9), y + (a ? 0.9 : s));
        g.quadraticCurveTo(x, y, x - (a ? s : 0.9), y + (a ? 0.9 : s));
        g.fill();
      }
    }
  };
  const orbs = (g) => {
    ringed(g, -172, 300, 19, ["#ffe0b0", "#ffae8a", "#d96a9c", "255,190,150"], -0.38);
    ringed(g, 610, 250, 92, ["#ffe2b8", "#ffa98f", "#cf5f9f", "255,170,150"], -0.32);
    ringed(g, -900, 330, 44, ["#d6fff2", "#79d6dc", "#5a7fd0", "130,230,230"], 0.3);
    for (const [x, y, r, a, b, c] of [[-520, 210, 48, "#d9c6ff", "#8f78e0", "180,150,255"], [186, 262, 11, "#c8fff0", "#5fc4d8", "130,240,230"], [980, 420, 34, "#ffd3e8", "#d66fb4", "255,150,210"], [330, 430, 20, "#c8fff0", "#5fb0d8", "130,230,240"], [-330, 470, 13, "#ffe6b8", "#ef9a7a", "255,200,140"]]) {
      glow(g, x, y, r * 2.4, c, 0.4);
      g.fillStyle = vgrad(g, y - r, y + r, [[0, a], [1, b]]);
      circle(g, x, y, r);
      g.save();
      g.beginPath();
      g.arc(x, y, r, 0, TAU);
      g.clip();
      const q = rng(r);
      g.fillStyle = "rgba(80,40,140,.2)";
      for (let i = 0; i < 7; i++) oval(g, x + (q() - 0.5) * r * 1.6, y + (q() - 0.5) * r * 1.6, r * (0.1 + q() * 0.16), r * (0.08 + q() * 0.1));
      g.fillStyle = "rgba(45,18,100,.42)";
      g.beginPath();
      g.arc(x, y, r * 1.1, 0, TAU);
      g.arc(x - r * 0.42, y - r * 0.42, r * 1.12, 0, TAU, true);
      g.fill("evenodd");
      g.restore();
    }
  };
  function peaks(g, x0, x1, base, hgt, step, seed, a, b, c) {
    const r = rng(seed);
    for (let x = x0 - 80; x < x1 + 120; x += step * (0.55 + r() * 0.8)) {
      const mid = Math.abs(x) < 130 ? 0.5 : 1, h = hgt * (0.5 + r() * 0.6) * mid, w = step * (0.75 + r() * 0.5), y = base - h, s = x < 0 ? 1 : -1;
      const P2 = () => {
        g.beginPath();
        g.moveTo(x - w, base + 50);
        g.bezierCurveTo(x - w * 0.5, base - h * 0.15, x - w * 0.34, y, x, y);
        g.bezierCurveTo(x + w * 0.34, y, x + w * 0.5, base - h * 0.15, x + w, base + 50);
      };
      P2();
      g.fillStyle = vgrad(g, y, base + 40, [[0, a], [0.55, b], [1, c]]);
      g.fill();
      g.save();
      g.clip();
      const q = g.createLinearGradient(x - s * w * 0.7, 0, x + s * w * 0.5, 0);
      q.addColorStop(0, "rgba(70,34,140,.55)");
      q.addColorStop(0.55, "rgba(90,46,160,.12)");
      q.addColorStop(1, "rgba(255,236,255,.3)");
      g.fillStyle = q;
      g.fillRect(x - w, y - 5, w * 2, h + 60);
      for (let i = 0; i < 3; i++) crater(g, x + (r() - 0.5) * w * 0.8, y + h * (0.35 + r() * 0.6), w * (0.05 + r() * 0.09), "rgba(250,220,250,.4)", "rgba(110,66,170,.7)");
      for (const l of [12, 6, 2.5]) {
        g.lineWidth = l;
        g.strokeStyle = "rgba(214,246,255,.13)";
        P2();
        g.stroke();
      }
      g.restore();
    }
  }
  const far = (g, { x0, x1 }) => {
    peaks(g, x0, x1, 600, 120, 120, 4, "#c9a4e6", "#9670c8", "#8a64bd");
    g.fillStyle = vgrad(g, 480, 640, [[0, "rgba(255,170,220,0)"], [1, "rgba(255,176,222,.42)"]]);
    g.fillRect(x0, 480, x1 - x0, 160);
    peaks(g, x0, x1, 636, 84, 100, 9, "#f2c6ea", "#c391da", "#a77acb");
    const f = wave(3, 12, 120);
    hills(g, x0, x1, (x) => 622 + f(x), vgrad(g, 610, 800, [[0, "#edc4ec"], [0.4, "#b78cd8"], [1, "#8a68c0"]]));
    const r = rng(23);
    for (let x = x0; x < x1; x += 60 + r() * 90) crater(g, x, 650 + r() * 44, 15 + r() * 26, "#f7d8f4", "#9c74ca");
    for (const [x, y, s] of [[166, 624, 1], [-470, 626, 1.4], [820, 622, 1.3]]) {
      glow(g, x, y - 12, 50 * s, "150,240,255", 0.4);
      for (const [d, q] of [[-22, 0.7], [0, 1], [24, 0.6]]) {
        const R = 20 * q * s;
        g.fillStyle = vgrad(g, y - R, y, [[0, "rgba(226,255,255,.95)"], [1, "rgba(110,190,240,.9)"]]);
        g.beginPath();
        g.arc(x + d * s, y, R, Math.PI, 0);
        g.fill();
        g.fillStyle = "#ffe39a";
        for (const k of [-0.45, 0, 0.45]) circle(g, x + d * s + k * R, y - R * 0.32, R * 0.12);
        g.fillStyle = "rgba(255,255,255,.8)";
        oval(g, x + d * s - R * 0.4, y - R * 0.66, R * 0.2, R * 0.1, -0.6);
        g.fillStyle = "#7f62bd";
        rr(g, x + d * s - R * 1.05, y - 2, R * 2.1, 5 * s, 2.5 * s);
      }
    }
    for (const [x, y, s, c] of [[-158, 596, 1, "#ff7fa8"], [390, 590, 1.35, "#6fc7ee"], [-640, 590, 1.3, "#ffa86f"], [1e3, 594, 1.1, "#ff7fa8"]]) {
      g.fillStyle = "rgba(80,44,140,.35)";
      oval(g, x, y + 34 * s, 26 * s, 5 * s);
      g.save();
      g.translate(x, y);
      g.scale(s, s);
      rocket(g, c);
      g.restore();
    }
  };
  const near = (g, { x0, x1 }) => {
    const f = wave(19, 15, 150), top = (x) => 712 - 30 * clamp((Math.abs(x) - 110) / 220) + f(x) * 0.7, r = rng(51);
    const cr = [[-206, 1, CY, 5], [200, 0.95, PK, 6], [-330, 1.5, PK, 7], [360, 1.7, CY, 8], [560, 1.1, AM, 9], [-560, 1.3, AM, 10], [-780, 1.7, CY, 11], [760, 1.5, PK, 12], [980, 1.6, CY, 13], [-1020, 1.4, PK, 14], [1220, 1.4, AM, 15], [-1240, 1.5, CY, 16]];
    for (const [x, s, c, k] of cr) crystal(g, x, top(x) + 6, s, c, k);
    hills(g, x0, x1, top, vgrad(g, 670, 1e3, [[0, "#e6bdf0"], [0.18, "#b48be0"], [0.55, "#8264c6"], [1, "#5e48a6"]]), 1010);
    for (let x = x0; x < x1; x += 90 + r() * 120) {
      const y = 750 + r() * 200;
      crater(g, x, y, 26 + r() * 46, "rgba(226,190,246,.5)", "rgba(96,66,170,.6)");
    }
    for (let i = 0; i < (x1 - x0) / 6; i++) {
      const x = lerp(x0, x1, r()), y = top(x) + 6 + r() * 260;
      g.fillStyle = `rgba(255,236,255,${0.12 + r() * 0.3})`;
      oval(g, x, y, 1 + r() * 3, 0.7 + r() * 1.2);
    }
    for (const [x, s, c] of cr) {
      g.globalAlpha = 0.4;
      glow(g, x, top(x) + 16, 70 * s, c[3], 0.5);
      g.globalAlpha = 1;
    }
  };
  function init() {
    S = {
      w: dot("255,255,255"),
      y: dot("255,220,140"),
      p: dot("255,150,205"),
      c: dot("150,230,255"),
      rab: pathOf(RAB.p),
      fox: pathOf(FOX.p),
      earth: mk(360, 360, 1.4, planet),
      cloud: mk(640, 280, 1, clouds),
      clip: new Path2D(),
      rocket: mk(60, 90, 1.5, (g) => {
        g.translate(30, 40);
        rocket(g);
      }),
      flame: mk(30, 60, 1, (g) => {
        g.fillStyle = vgrad(g, 0, 58, [[0, "#fffbd8"], [0.3, "#ffd061"], [0.7, "rgba(255,110,150,.7)"], [1, "rgba(255,110,200,0)"]]);
        g.beginPath();
        g.moveTo(5, 0);
        g.quadraticCurveTo(2, 26, 15, 58);
        g.quadraticCurveTo(28, 26, 25, 0);
        g.fill();
      }),
      trail: mk(160, 10, 1, (g) => {
        const q = g.createLinearGradient(0, 0, 160, 0);
        q.addColorStop(0, "rgba(190,200,255,0)");
        q.addColorStop(1, "#fff");
        g.fillStyle = q;
        g.beginPath();
        g.moveTo(0, 5);
        g.lineTo(155, 2.6);
        g.arc(155, 5, 2.4, -1.5, 1.5);
        g.fill();
      }),
      len: 0
    };
    S.clip.arc(EX, EY, ER, 0, TAU);
    for (const o of [RAB, FOX]) {
      let L = 0;
      o.p.forEach((a, i) => {
        const b = o.p[(i + 1) % o.p.length];
        L += Math.hypot(a[0] - b[0], a[1] - b[1]);
      });
      o.L = L;
    }
  }
  function figure(c, o, path, x, y, col, rgb, draw, fill, t) {
    c.save();
    c.translate(x, y);
    c.scale(1.04, 1.04);
    if (draw > 0) {
      c.fillStyle = `rgba(${rgb},${0.3 * fill})`;
      c.fill(path);
      c.setLineDash([o.L * draw, o.L]);
      c.lineJoin = "round";
      c.strokeStyle = `rgba(${rgb},.3)`;
      c.lineWidth = 5;
      c.stroke(path);
      c.strokeStyle = col;
      c.lineWidth = 1.5;
      c.stroke(path);
      c.setLineDash([]);
    }
    c.globalCompositeOperation = "lighter";
    const st = (p, s, i) => {
      const q = s * (1 + 0.25 * Math.sin(t * 2.3 + i * 1.9));
      c.globalAlpha = 0.55 + 0.45 * clamp(draw * 2);
      c.drawImage(S.w, p[0] - q, p[1] - q, q * 2, q * 2);
    };
    o.p.forEach((p, i) => st(p, 7 + i * 5 % 4 + (i ? 0 : 3), i));
    st(o.e, 7, 3);
    c.restore();
  }
  WORLDS[7] = {
    name: "Ay",
    place: "Gökyüzü",
    music: 7,
    theme: { ink: "#34206b", accent: "#ff86bd", accent2: "#69d3f2", paper: "#fbf2ff", top: "#ecc9f4", topLight: "#fff0ff", topDark: "#bd8fdd", soil: "#8968c6", soilDark: "#5f45a2", soilLight: "#ad8ce0", water: "#5fb9ee", light: "255,214,245", dark: true },
    back(c, v) {
      if (!S) init();
      const t = v.t, X = v.X, cam = v.cam;
      layer(c, v, "w7-sky", 0.03, sky, 0, 1e3);
      c.globalCompositeOperation = "lighter";
      for (let i = 0; i < 16; i++) {
        const a = 0.5 + 0.5 * Math.sin(t * (0.9 + i % 5 * 0.35) + i * 2.4), s = 4 + a * 8;
        c.globalAlpha = a * 0.85;
        c.drawImage(S[i % 3 ? "w" : "c"], (i * 0.618 % 1 * 2 - 1) * X - s, 30 + i * i * 41 % 480 - s, s * 2, s * 2);
      }
      for (let i = 0; i < 2; i++) {
        const T = 5.5 + i * 3.7, n = Math.floor(t / T + i * 0.4), l = (t / T + i * 0.4) % 1 * (5 - i * 1.6);
        if (l < 1) {
          c.save();
          c.translate(((n * 377 + i * 240) % 1e3 / 500 - 1) * X * 0.9 + l * 260 - 100, 50 + n * 131 % 240 + l * 120);
          c.rotate(0.43);
          c.globalAlpha = Math.sin(l * Math.PI);
          c.drawImage(S.trail, -160, -5);
          c.restore();
        }
      }
      c.globalAlpha = 1;
      c.globalCompositeOperation = "source-over";
      layer(c, v, "w7-orbs", 0.06, orbs, 100, 540);
      c.save();
      c.translate(-cam * 0.07, Math.sin(t * 0.25) * 3);
      c.drawImage(S.earth, EX - 180, EY - 180, 360, 360);
      c.save();
      c.clip(S.clip);
      const dx = t * 4 % 640;
      c.globalAlpha = 0.62;
      c.drawImage(S.cloud, EX - ER - dx, EY - 140);
      if (dx > 640 - 2 * ER) c.drawImage(S.cloud, EX - ER - dx + 640, EY - 140);
      c.restore();
      c.globalCompositeOperation = "lighter";
      for (let i = 0; i < 7; i++) {
        const q = [[52, 14], [34, 38], [62, -14], [118, 8], [72, 102], [98, 78], [104, -48]][i], a = 0.45 + 0.55 * Math.sin(t * 1.7 + i * 2.2), s = 12;
        if (a > 0) {
          c.globalAlpha = a * 0.8;
          c.drawImage(S.y, EX + q[0] - s, EY + q[1] - s, s * 2, s * 2);
        }
      }
      c.restore();
      const p = (t + 7) % 30, dr = clamp((p - 2) / 4.5) * clamp((29.5 - p) / 2), near2 = smooth(clamp((p - 6) / 5)) * (1 - smooth(clamp((p - 27) / 3))), gap = 34 * (1 - near2) + 1, cy = 172 + Math.sin(t * 0.5) * 3, cx = -10 - cam * 0.05, kiss = clamp((p - 10.6) / 1.2) * clamp((28 - p) / 1.5);
      const nod = Math.sin(t * 1.3) * 1.5 * kiss;
      figure(c, RAB, S.rab, cx - gap, cy + nod, "#ffe3f1", "255,176,214", dr, clamp((p - 5) / 2) * dr, t);
      figure(c, FOX, S.fox, cx + gap, cy - nod, "#ffe0b8", "255,150,84", dr, clamp((p - 5) / 2) * dr, t + 2);
      if (kiss > 0) {
        c.globalCompositeOperation = "lighter";
        const s = 34 + Math.sin(t * 3) * 6;
        c.globalAlpha = kiss * 0.75;
        c.drawImage(S.p, cx - s, cy - s, s * 2, s * 2);
        c.globalCompositeOperation = "source-over";
        c.fillStyle = "#ffd3e6";
        for (let i = 0; i < 3; i++) {
          const l = (t * 0.28 + i / 3) % 1;
          c.globalAlpha = kiss * Math.sin(l * Math.PI);
          heart(c, cx + Math.sin(l * 6 + i * 2) * 7, cy - 14 - l * 62, 3 + l * 4);
        }
      }
      c.globalAlpha = 1;
      c.globalCompositeOperation = "source-over";
      {
        const W = X + 120, l = (t * 0.045 + 0.3) % 1, x = -W + l * 2 * W, y = 560 - Math.sin(l * Math.PI) * 250 - 40, a = Math.atan2(-Math.cos(l * Math.PI) * Math.PI * 250, 2 * W) + Math.PI / 2;
        c.save();
        c.translate(x, y);
        c.rotate(a);
        c.scale(0.62, 0.62);
        const f = 38 + Math.sin(t * 30) * 7;
        c.drawImage(S.flame, -10, 26, 20, f);
        c.drawImage(S.rocket, -30, -40, 60, 90);
        c.restore();
      }
      layer(c, v, "w7-far", 0.2, far, 430, 1e3);
      layer(c, v, "w7-near", 0.45, near, 580, 1e3);
      c.globalCompositeOperation = "lighter";
      for (let i = 0; i < 12; i++) {
        const l = (t * 0.07 + i * 0.37) % 1, x = (i * 0.7549 % 1 * 2 - 1) * X - cam * 0.45, s = 5 + i % 3 * 2;
        c.globalAlpha = Math.sin(l * Math.PI) * 0.7;
        c.drawImage(S[["c", "p", "y"][i % 3]], x + Math.sin(t * 0.6 + i) * 12 - s, 700 - l * 150 - s, s * 2, s * 2);
      }
      c.globalAlpha = 1;
      c.globalCompositeOperation = "source-over";
    },
    front(c, v) {
      if (!S) init();
      const X = v.X + 20, n = X > 600 ? 26 : 15;
      c.globalCompositeOperation = "lighter";
      for (let i = 0; i < n; i++) {
        const x = ((i * 271.3 + v.t * (5 + i % 4 * 2) - v.cam * 0.6) % (2 * X) + 2 * X) % (2 * X) - X, y = ((i * 173.7 - v.t * (6 + i % 5 * 2)) % 1040 + 1040) % 1040 - 20, s = 3 + i % 4 * 1.6;
        c.globalAlpha = 0.28 + 0.25 * Math.sin(v.t + i * 2);
        c.drawImage(S[["w", "p", "c"][i % 3]], x - s, y - s, s * 2, s * 2);
      }
      c.globalAlpha = 1;
      c.globalCompositeOperation = "source-over";
    }
  };
})();
