window.Terrain = (() => {
  const { rng, TAU, circle, oval, rr, heart, lerp, clamp } = P;
  const CH = [null, ["#ff6f9c", "#ffc2d6", "#c93d70"], ["#ffb930", "#ffe6a3", "#cf7f12"], ["#2fc4bd", "#b0f3e8", "#138b8c"]];
  const SOL = "#ijt";
  const mix = (a, b, k) => {
    const f = (s) => [1, 3, 5].map((i) => parseInt(s.substr(i, 2), 16));
    const A = f(a), B = f(b);
    return "#" + A.map((v, i) => Math.round(lerp(v, B[i], k)).toString(16).padStart(2, "0")).join("");
  };
  function mask(L) {
    const h = L.H, edge = (x) => {
      let y = h - 1;
      while (y > 0 && SOL.includes(L.t[y - 1][x])) y--;
      return y;
    };
    const eL = edge(0), eR = edge(L.W - 1);
    return (x, y) => {
      if (y >= h) return true;
      if (y < 0) return false;
      if (x < 0) return y >= Math.min(h - 1, eL);
      if (x >= L.W) return y >= Math.min(h - 1, eR);
      return SOL.includes(L.t[y][x]);
    };
  }
  const DRIP = [[0.3, 0.16, 5], [0.22, 0.06, 2], [0.24, 0.03, 1], [0.28, 0.14, 3], [0.28, 0.12, 4], [0.36, 0.26, 2.3], [0.36, 0.16, 2.5], [0.24, 0.06, 2]];
  function paint(L, w, th, s, dpr) {
    const PX = 9, PT = 1, PB = 9, k = s * Math.min(dpr, 2), W = L.W + PX * 2, H = L.H + PT + PB;
    const el = document.createElement("canvas");
    el.width = Math.ceil(W * k);
    el.height = Math.ceil(H * k);
    const g = el.getContext("2d");
    g.scale(k, k);
    g.translate(PX, PT);
    const M = mask(L), r = rng(w * 97 + L.W * 13 + L.def.name.length), e = 0.012;
    const x0 = -PX, x1 = L.W + PX, y1 = L.H + PB;
    const at = (x, y) => y >= 0 && y < L.H && x >= 0 && x < L.W ? L.t[y][x] : "";
    const round = (x, y) => {
      const u = !M(x, y - 1), d = !M(x, y + 1), l = !M(x - 1, y), q = !M(x + 1, y), R = 0.3;
      return [u && l ? R : 0, u && q ? R : 0, d && q ? R : 0, d && l ? R : 0];
    };
    const body = new Path2D();
    for (let y = 0; y < y1; y++) for (let x = x0; x < x1; x++) if (M(x, y)) body.roundRect(x - e, y - e, 1 + 2 * e, 1 + 2 * e, round(x, y));
    const gr = g.createLinearGradient(0, 0, 0, L.H + 3);
    gr.addColorStop(0, th.soilLight);
    gr.addColorStop(0.45, th.soil);
    gr.addColorStop(1, th.soilDark);
    g.fillStyle = gr;
    g.fill(body);
    g.save();
    g.clip(body);
    for (let y = 0; y < y1; y++) for (let x = x0; x < x1; x++) if (M(x, y)) {
      const n = w === 2 ? 0 : 2;
      for (let i = 0; i < n; i++) {
        g.globalAlpha = 0.1 + r() * 0.16;
        g.fillStyle = r() < 0.5 ? th.soilLight : th.soilDark;
        oval(g, x + r(), y + r(), 0.06 + r() * 0.17, 0.05 + r() * 0.09, r() * 0.6 - 0.3);
      }
      if (w === 1) {
        g.globalAlpha = 0.16;
        g.fillStyle = th.soilDark;
        g.fillRect(x - 0.01, y + 0.35 + 0.06 * Math.sin(x), 1.02, 0.05);
        g.fillStyle = th.soilLight;
        g.fillRect(x - 0.01, y + 0.75 + 0.05 * Math.sin(x * 1.7), 1.02, 0.07);
      }
      if (w === 2) for (let j = 0; j < 2; j++) {
        const o = (y * 2 + j) % 2 * 0.25;
        for (let i = 0; i < 2; i++) {
          g.globalAlpha = 0.1 + r() * 0.2;
          g.fillStyle = r() < 0.55 ? th.soilLight : th.soilDark;
          rr(g, x + i * 0.5 + o - 0.23, y + j * 0.5 + 0.03, 0.46, 0.44, 0.09);
        }
      }
      if (w === 5 && r() < 0.5) {
        g.globalAlpha = 0.75;
        g.fillStyle = ["#5b2f25", "#ff8fb8", "#ffe08a", "#8fe0d0"][r() * 4 | 0];
        oval(g, x + 0.2 + r() * 0.6, y + 0.4 + r() * 0.4, 0.08, 0.065, r());
      }
      if (w === 3 && r() < 0.22) {
        g.globalAlpha = 0.5;
        g.fillStyle = "#ffd9c0";
        const a = x + 0.5, b = y + 0.6;
        g.beginPath();
        g.moveTo(a, b + 0.12);
        g.arc(a, b, 0.14, Math.PI, 0);
        g.closePath();
        g.fill();
      }
      if ((w === 6 || w === 7) && r() < 0.2) {
        g.globalAlpha = 0.55;
        g.fillStyle = w === 6 ? "#cfeaff" : "#ffd0f2";
        const a = x + 0.5, b = y + 0.6;
        g.beginPath();
        g.moveTo(a, b - 0.18);
        g.lineTo(a + 0.09, b);
        g.lineTo(a, b + 0.18);
        g.lineTo(a - 0.09, b);
        g.fill();
      }
      if (w === 0 && r() < 0.12) {
        g.globalAlpha = 0.4;
        g.strokeStyle = th.soilDark;
        g.lineWidth = 0.05;
        g.beginPath();
        g.moveTo(x + 0.2, y);
        g.quadraticCurveTo(x + 0.5, y + 0.5, x + 0.3, y + 0.9);
        g.stroke();
      }
    }
    g.globalAlpha = 1;
    for (let y = 0; y < y1; y++) for (let x = x0; x < x1; x++) if (M(x, y)) {
      if (!M(x - 1, y)) {
        g.fillStyle = th.soilLight;
        g.globalAlpha = 0.55;
        g.fillRect(x, y, 0.07, 1);
      }
      if (!M(x + 1, y)) {
        g.fillStyle = th.soilDark;
        g.globalAlpha = 0.5;
        g.fillRect(x + 0.88, y, 0.12, 1);
      }
      if (!M(x, y + 1)) {
        g.fillStyle = th.soilDark;
        g.globalAlpha = 0.6;
        g.fillRect(x, y + 0.86, 1, 0.14);
      }
    }
    g.restore();
    g.globalAlpha = 1;
    for (let y = 0; y < L.H; y++) for (let x = 0; x < L.W; x++) {
      const c = at(x, y);
      if (c === "i") {
        const q = g.createLinearGradient(0, y, 0, y + 1);
        q.addColorStop(0, "#d9f6ff");
        q.addColorStop(0.4, "#8fd2f5");
        q.addColorStop(1, "#5e9be0");
        g.fillStyle = q;
        const L0 = at(x - 1, y) !== "i", R0 = at(x + 1, y) !== "i";
        g.beginPath();
        g.roundRect(x - e, y - e, 1 + 2 * e, 1 + e, [L0 ? 0.16 : 0, R0 ? 0.16 : 0, 0, 0]);
        g.fill();
        g.fillStyle = "#fff";
        g.globalAlpha = 0.9;
        g.fillRect(x, y, 1 + e, 0.07);
        g.globalAlpha = 0.45;
        g.save();
        g.translate(x + 0.3 + r() * 0.3, y + 0.5);
        g.rotate(-0.7);
        rr(g, -0.22, -0.03, 0.44, 0.06, 0.03);
        rr(g, -0.1, 0.09, 0.24, 0.045, 0.02);
        g.restore();
        g.globalAlpha = 1;
      }
      if (c === "t") {
        const l = at(x - 1, y) === "t", q = at(x + 1, y) === "t";
        g.fillStyle = mix(th.soilDark, "#1a1030", 0.45);
        g.beginPath();
        g.roundRect(x - e, y + 0.1, 1 + 2 * e, 0.9 + e, [l ? 0 : 0.42, q ? 0 : 0.42, 0, 0]);
        g.fill();
        g.fillStyle = mix(th.soilDark, "#1a1030", 0.7);
        g.beginPath();
        g.roundRect(x + (l ? -e : 0.1), y + 0.24, 1 - (l ? 0 : 0.1) - (q ? 0 : 0.1) + (l ? e : 0) + (q ? e : 0), 0.78, [l ? 0 : 0.34, q ? 0 : 0.34, 0, 0]);
        g.fill();
        if (!l || !q) {
          g.fillStyle = th.accent2;
          g.globalAlpha = 0.9;
          const px = !l ? x + 0.14 : x + 0.86;
          [[0, 0.15], [0.16, 0.3], [-0.12, 0.32]].forEach(([a, b]) => circle(g, px + a * 0.35, y + b * 0.22 + 0.02, 0.05));
          g.globalAlpha = 1;
        }
      }
    }
    const cap = (y, a, b, flip) => {
      const [d, am, fr] = DRIP[w];
      g.save();
      if (flip) {
        g.translate(0, 2 * y + 1);
        g.scale(1, -1);
      }
      const shape = (dy, col) => {
        const l = M(a - 1, y) ? a : a - 0.09, q2 = M(b, y) ? b : b + 0.09;
        g.fillStyle = col;
        g.beginPath();
        g.moveTo(l, y + 0.1);
        if (l < a) g.quadraticCurveTo(l, y - 0.05, l + 0.2, y - 0.05);
        else g.lineTo(l, y - 0.05);
        if (q2 > b) {
          g.lineTo(q2 - 0.2, y - 0.05);
          g.quadraticCurveTo(q2, y - 0.05, q2, y + 0.1);
        } else {
          g.lineTo(q2, y - 0.05);
        }
        for (let x = q2; x >= l; x -= 0.06) {
          const t = Math.max(0, Math.sin(x * fr * 2.1 + w) * 0.6 + Math.sin(x * fr * 3.7 + 2) * 0.4 + 0.15);
          g.lineTo(x, y + dy + d * 0.75 + am * t - (l < a && x < l + 0.12 || q2 > b && x > q2 - 0.12 ? 0.1 : 0));
        }
        g.closePath();
        g.fill();
      };
      shape(0.07, th.topDark);
      const q = g.createLinearGradient(0, y - 0.05, 0, y + d + am);
      q.addColorStop(0, mix(th.top, th.topLight, 0.45));
      q.addColorStop(1, th.top);
      shape(0, q);
      g.fillStyle = th.topLight;
      g.globalAlpha = 0.9;
      rr(g, a + 0.06, y - 0.035, b - a - 0.12, 0.07, 0.035);
      g.globalAlpha = 1;
      g.restore();
    };
    for (const flip of w === 7 ? [0, 1] : [0]) for (let y = 0; y < L.H; y++) for (let x = x0; x < x1; x++) {
      const need = (i) => M(i, y) && !M(i, y + (flip ? 1 : -1)) && !"ij".includes(at(i, y) || "-") && !(flip && y === L.H - 1);
      if (!need(x)) continue;
      let b = x;
      while (b < x1 && need(b)) b++;
      cap(y, x, b, flip);
      x = b;
    }
    for (let y = 0; y < L.H; y++) for (let x = x0; x < x1; x++) if (M(x, y) && !M(x, y - 1) && !"ij".includes(at(x, y) || "-")) {
      const up = at(x, y - 1), inn = x >= 0 && x < L.W;
      if (inn && !".RFO".includes(up)) continue;
      if (inn && (L.lifts.some((l) => l.x === x) || L.winds.some((l) => l.x === x) || L.start.some((p) => p[0] === x) || L.crates0.some((p) => p[0] === x))) continue;
      const n = inn ? r() < 0.55 ? 1 : 0 : 1 + (r() * 2 | 0);
      for (let i = 0; i < n; i++) decor(g, w, x + 0.15 + r() * 0.7, y - 0.02, (inn ? 0.8 : 1.15) * (0.75 + r() * 0.5), r, th, inn);
    }
    return { el, draw(c) {
      c.drawImage(el, -PX, -PT, W, H);
    }, y1 };
  }
  function decor(g, w, x, y, s, r, th, inn) {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    const k = r();
    const blade = (dx, h, c, b = 0.1) => {
      g.fillStyle = c;
      g.beginPath();
      g.moveTo(dx - 0.04, 0);
      g.quadraticCurveTo(dx, -h * 0.6, dx + b, -h);
      g.quadraticCurveTo(dx + 0.05, -h * 0.5, dx + 0.04, 0);
      g.fill();
    };
    const flower = (fx, fy, c, m, q = 0.06) => {
      g.fillStyle = c;
      for (let i = 0; i < 5; i++) circle(g, fx + Math.cos(i * TAU / 5) * q, fy + Math.sin(i * TAU / 5) * q, q * 0.72);
      g.fillStyle = m;
      circle(g, fx, fy, q * 0.6);
    };
    if (w === 0) {
      if (k < 0.5) {
        blade(-0.08, 0.22, th.topDark, -0.08);
        blade(0, 0.3, th.top);
        blade(0.08, 0.2, th.topLight, 0.1);
      } else if (k < 0.8) {
        g.strokeStyle = th.topDark;
        g.lineWidth = 0.03;
        g.beginPath();
        g.moveTo(0, 0);
        g.lineTo(0, -0.24);
        g.stroke();
        flower(0, -0.28, ["#fff", "#ffb3c9", "#ffe27a"][r() * 3 | 0], "#f7a93b");
      } else {
        g.fillStyle = "#fff3dc";
        rr(g, -0.06, -0.2, 0.12, 0.22, 0.05);
        g.fillStyle = "#f0705f";
        g.beginPath();
        g.arc(0, -0.18, 0.17, Math.PI, 0);
        g.closePath();
        g.fill();
        g.fillStyle = "#fff";
        circle(g, -0.06, -0.25, 0.032);
        circle(g, 0.06, -0.23, 0.025);
      }
    } else if (w === 1) {
      if (k < 0.55) {
        blade(-0.05, 0.22, "#b9a05c", -0.1);
        blade(0.02, 0.3, "#d3bb6e", 0.05);
        blade(0.08, 0.2, "#a88c50", 0.12);
      } else {
        g.fillStyle = th.soilDark;
        g.globalAlpha = 0.8;
        oval(g, 0, -0.05, 0.15, 0.1);
        g.fillStyle = th.soilLight;
        oval(g, -0.03, -0.08, 0.1, 0.05);
      }
    } else if (w === 2) {
      if (!inn && k < 0.35) {
        g.fillStyle = "#4a2f58";
        rr(g, -0.035, -1.05, 0.07, 1.07, 0.02);
        rr(g, -0.1, -0.06, 0.2, 0.08, 0.03);
        g.fillStyle = "rgba(255,214,130,.25)";
        circle(g, 0, -1.13, 0.34);
        g.fillStyle = "#ffe3a0";
        circle(g, 0, -1.13, 0.1);
      } else if (k < 0.7) {
        g.fillStyle = "#7a3f3a";
        g.beginPath();
        g.moveTo(-0.12, -0.16);
        g.lineTo(0.12, -0.16);
        g.lineTo(0.08, 0);
        g.lineTo(-0.08, 0);
        g.fill();
        blade(-0.05, 0.34, "#5fae7d", -0.06);
        blade(0.04, 0.36, "#4d9a70", 0.06);
        flower(-0.08, -0.38, "#ff7d95", "#ffd36b", 0.055);
        flower(0.09, -0.4, "#ffd06b", "#fff", 0.05);
      } else {
        g.fillStyle = th.topDark;
        rr(g, -0.07, -0.2, 0.14, 0.22, 0.06);
        g.fillStyle = th.topLight;
        rr(g, -0.09, -0.23, 0.18, 0.07, 0.035);
      }
    } else if (w === 3) {
      if (k < 0.5) {
        g.strokeStyle = ["#ff8fa8", "#ffb46b", "#c78bff"][r() * 3 | 0];
        g.lineCap = "round";
        g.lineWidth = 0.06;
        g.beginPath();
        g.moveTo(0, 0);
        g.lineTo(0, -0.3);
        g.moveTo(0, -0.12);
        g.lineTo(-0.14, -0.28);
        g.moveTo(0, -0.16);
        g.lineTo(0.13, -0.33);
        g.stroke();
      } else if (k < 0.8) {
        blade(-0.06, 0.34, "#2fae8c", -0.1);
        blade(0.03, 0.42, "#54d0a2", 0.08);
      } else {
        g.fillStyle = "#ffd98f";
        g.beginPath();
        for (let i = 0; i < 10; i++) {
          const a = -Math.PI / 2 + i * TAU / 10, q = i % 2 ? 0.06 : 0.14;
          g.lineTo(Math.cos(a) * q, -0.1 + Math.sin(a) * q);
        }
        g.closePath();
        g.fill();
      }
    } else if (w === 4) {
      if (k < 0.45) {
        blade(-0.05, 0.2, "#c96a94", -0.08);
        blade(0.03, 0.28, "#e58bb0", 0.06);
      } else if (k < 0.85) flower(0, -0.08, "#fff0f6", "#f0709c", 0.06);
      else {
        g.fillStyle = "#8f86a8";
        rr(g, -0.09, -0.3, 0.18, 0.3, 0.03);
        g.fillStyle = "#ffe2a0";
        rr(g, -0.05, -0.24, 0.1, 0.1, 0.02);
        g.fillStyle = "#6f678c";
        rr(g, -0.15, -0.37, 0.3, 0.09, 0.04);
      }
    } else if (w === 5) {
      if (k < 0.45) {
        g.strokeStyle = "#fff";
        g.lineWidth = 0.045;
        g.beginPath();
        g.moveTo(0, 0);
        g.lineTo(0, -0.32);
        g.stroke();
        g.fillStyle = ["#ff6fa5", "#6fd0c2", "#ffc65c"][r() * 3 | 0];
        circle(g, 0, -0.4, 0.14);
        g.strokeStyle = "rgba(255,255,255,.85)";
        g.lineWidth = 0.03;
        g.beginPath();
        for (let a = 0; a < 9; a += 0.4) g.lineTo(Math.cos(a) * a * 0.014, -0.4 + Math.sin(a) * a * 0.014);
        g.stroke();
      } else {
        g.fillStyle = ["#8fe0d0", "#ffd36b", "#c79bff", "#ff8fb8"][r() * 4 | 0];
        g.beginPath();
        g.arc(0, 0, 0.12, Math.PI, 0);
        g.closePath();
        g.fill();
        g.fillStyle = "rgba(255,255,255,.7)";
        oval(g, -0.04, -0.07, 0.035, 0.02, -0.5);
      }
    } else if (w === 6) {
      if (!inn && k < 0.5) {
        for (let i = 0; i < 3; i++) {
          const q = 0.34 - i * 0.09, b = -0.1 - i * 0.24;
          g.fillStyle = "#3f6fa8";
          g.beginPath();
          g.moveTo(0, b - 0.38);
          g.lineTo(q, b);
          g.lineTo(-q, b);
          g.fill();
          g.fillStyle = "#f3faff";
          g.beginPath();
          g.moveTo(0, b - 0.4);
          g.lineTo(q * 0.6, b - 0.13);
          g.quadraticCurveTo(0, b - 0.05, -q * 0.6, b - 0.13);
          g.fill();
        }
      } else if (k < 0.8) {
        g.fillStyle = "#fff";
        oval(g, 0, -0.02, 0.2, 0.09);
        g.fillStyle = "#d5e8fb";
        oval(g, 0.05, 0, 0.13, 0.05);
      } else {
        blade(0, 0.24, "#7fa6d6", 0.02);
        g.fillStyle = "#ff7f9c";
        circle(g, 0.02, -0.25, 0.045);
        circle(g, -0.05, -0.18, 0.04);
      }
    } else {
      const c = ["#ff9fd6", "#8fd8ff", "#ffe08f"][r() * 3 | 0];
      if (k < 0.6) {
        g.fillStyle = c;
        g.globalAlpha = 0.85;
        for (const [a, h] of [[-0.1, 0.2], [0.02, 0.36], [0.12, 0.22]]) {
          g.beginPath();
          g.moveTo(a - 0.06, 0);
          g.lineTo(a - 0.045, -h);
          g.lineTo(a, -h - 0.08);
          g.lineTo(a + 0.05, -h);
          g.lineTo(a + 0.06, 0);
          g.fill();
        }
        g.fillStyle = "#fff";
        g.globalAlpha = 0.6;
        g.fillRect(-0.01, -0.34, 0.025, 0.3);
      } else {
        g.fillStyle = th.topDark;
        g.globalAlpha = 0.5;
        oval(g, 0, 0.05, 0.18, 0.05);
      }
    }
    g.restore();
  }
  const CR = [["#c98c55", "#e8b57d", "#8d5a3a"], ["#d9a45f", "#f4cd8d", "#9b6a3b"], ["#c76a4f", "#f0a07c", "#8b3f3c"], ["#d08a4c", "#ffd27d", "#8a4f3a"], ["#c9506a", "#f58fa0", "#8a2f55"], ["#f0c27a", "#ffe6b5", "#b97a42"], ["#8fc6f0", "#dff5ff", "#4f86c8"], ["#a78be0", "#dcc9ff", "#6a4fb0"]];
  function crate(c, x, y, w, rot = 0) {
    const [a, b, d] = CR[w];
    c.save();
    c.translate(x + 0.5, y + 0.5);
    c.rotate(rot);
    c.fillStyle = d;
    rr(c, -0.48, -0.48, 0.96, 0.97, 0.15);
    c.fillStyle = a;
    rr(c, -0.46, -0.49, 0.92, 0.92, 0.14);
    c.fillStyle = b;
    rr(c, -0.46, -0.49, 0.92, 0.17, 0.08);
    c.globalAlpha = 0.55;
    rr(c, -0.46, -0.49, 0.13, 0.92, 0.06);
    c.globalAlpha = 1;
    c.fillStyle = d;
    c.globalAlpha = 0.28;
    c.fillRect(-0.4, -0.06, 0.8, 0.03);
    c.fillRect(-0.4, 0.2, 0.8, 0.03);
    c.globalAlpha = 1;
    c.fillStyle = d;
    circle(c, 0, 0.02, 0.235);
    c.fillStyle = b;
    circle(c, 0, 0, 0.225);
    c.fillStyle = w === 6 || w === 7 ? "#ff7fae" : "#ee5f74";
    heart(c, 0, 0, 0.12);
    c.fillStyle = "rgba(255,255,255,.75)";
    for (const [p, q] of [[-0.37, -0.4], [0.37, -0.4], [-0.37, 0.35], [0.37, 0.35]]) circle(c, p, q, 0.03);
    c.restore();
  }
  function plate(c, x, y, ch, on, t) {
    const [m, l, d] = CH[ch], h = lerp(0.17, 0.05, on);
    c.globalAlpha = 0.22 + 0.12 * Math.sin(t * 3) + on * 0.3;
    c.fillStyle = l;
    c.beginPath();
    c.moveTo(x + 0.12, y + 1);
    c.lineTo(x - 0.06, y + 0.3 - on * 0.3);
    c.lineTo(x + 1.06, y + 0.3 - on * 0.3);
    c.lineTo(x + 0.88, y + 1);
    c.fill();
    c.globalAlpha = 1;
    c.fillStyle = d;
    rr(c, x + 0.05, y + 0.95, 0.9, 0.1, 0.04);
    c.fillStyle = d;
    rr(c, x + 0.1, y + 1 - h, 0.8, h + 0.02, 0.06);
    c.fillStyle = m;
    rr(c, x + 0.1, y + 1 - h - 0.03, 0.8, 0.1, 0.05);
    c.fillStyle = l;
    rr(c, x + 0.16, y + 1 - h - 0.02, 0.5, 0.03, 0.015);
    c.fillStyle = "#fff";
    c.globalAlpha = 0.9;
    heart(c, x + 0.5, y + 0.5 - on * 0.12 + Math.sin(t * 2.4) * 0.04, 0.085 + on * 0.03);
    c.fillStyle = m;
    heart(c, x + 0.5, y + 0.5 - on * 0.12 + Math.sin(t * 2.4) * 0.04, 0.06 + on * 0.03);
    c.globalAlpha = 1;
  }
  function gate(c, x, y, n, ch, open, t) {
    const [m, l, d] = CH[ch], h = lerp(1, 0.13, open);
    c.fillStyle = l;
    c.globalAlpha = 0.18 + 0.1 * Math.sin(t * 2.5);
    c.fillRect(x + 0.04, y, n - 0.08, 1);
    c.globalAlpha = 1;
    c.save();
    c.beginPath();
    c.rect(x - 0.1, y - 0.02, n + 0.2, h + 0.03);
    c.clip();
    c.fillStyle = d;
    rr(c, x + 0.02, y - 0.2, n - 0.04, h + 0.22, 0.12);
    c.fillStyle = m;
    rr(c, x + 0.05, y - 0.2, n - 0.1, h + 0.16, 0.1);
    c.fillStyle = l;
    c.globalAlpha = 0.5;
    for (let i = 0; i < n * 3; i++) rr(c, x + 0.12 + i * (n - 0.18) / (n * 3), y - 0.1, 0.09, h + 0.02, 0.04);
    c.globalAlpha = 1;
    const cy = y + h - 0.5;
    c.fillStyle = d;
    circle(c, x + n / 2, cy, 0.27);
    c.fillStyle = "#fff6ec";
    circle(c, x + n / 2, cy - 0.02, 0.25);
    c.fillStyle = m;
    heart(c, x + n / 2, cy - 0.02, 0.14);
    c.restore();
  }
  function bridge(c, x, y, ch, on, t) {
    const [m, l] = CH[ch];
    if (on < 0.98) {
      c.strokeStyle = m;
      c.globalAlpha = 0.55 * (1 - on);
      c.lineWidth = 0.04;
      c.setLineDash([0.12, 0.1]);
      c.lineDashOffset = -t * 0.3;
      c.beginPath();
      c.roundRect(x + 0.08, y + 0.06, 0.84, 0.5, 0.2);
      c.stroke();
      c.setLineDash([]);
    }
    if (on > 0.02) {
      c.globalAlpha = on;
      const o = Math.sin(t * 2 + x) * 0.02;
      c.fillStyle = l;
      rr(c, x - 0.02, y, 1.04, 0.34, 0.14);
      for (let i = 0; i < 3; i++) circle(c, x + 0.18 + i * 0.32, y + 0.32 + o + i % 2 * 0.05, 0.2);
      c.fillStyle = "#fff";
      rr(c, x, y, 1, 0.16, 0.08);
      c.fillStyle = m;
      c.globalAlpha = on * 0.8;
      rr(c, x, y + 0.17, 1, 0.07, 0.03);
    }
    c.globalAlpha = 1;
  }
  function lift(c, x, y, l, w, t, moving) {
    const [m, li, d] = l.ch ? CH[l.ch] : ["#5b9cf0", "#cfe6ff", "#2f63b8"], cx = x + 0.5, b = Math.sin(t * 1.6 + x) * 0.02;
    if (w === 3) {
      const f = Math.sin(t * (moving ? 9 : 2)) * 0.18;
      c.fillStyle = "#6fcf97";
      c.save();
      c.translate(cx - 0.5, y + 0.45);
      c.rotate(0.5 + f);
      oval(c, -0.14, 0, 0.28, 0.11);
      c.restore();
      c.save();
      c.translate(cx + 0.46, y + 0.45);
      c.rotate(-0.5 - f);
      oval(c, 0.1, 0, 0.24, 0.1);
      c.restore();
      c.fillStyle = "#7fdca4";
      circle(c, cx + 0.66, y + 0.28, 0.2);
      c.fillStyle = "#23405c";
      circle(c, cx + 0.73, y + 0.25, 0.04);
      c.fillStyle = "#ff9fb0";
      circle(c, cx + 0.68, y + 0.34, 0.035);
      c.fillStyle = d;
      c.beginPath();
      c.ellipse(cx, y + 0.5, 0.54, 0.5, 0, Math.PI, 0);
      c.closePath();
      c.fill();
      c.fillStyle = m;
      c.beginPath();
      c.ellipse(cx, y + 0.46, 0.5, 0.46, 0, Math.PI, 0);
      c.closePath();
      c.fill();
      c.fillStyle = li;
      c.globalAlpha = 0.75;
      for (const [a, e, q] of [[0, 0.2, 0.13], [-0.27, 0.3, 0.09], [0.27, 0.3, 0.09]]) circle(c, cx + a, y + e, q);
      c.globalAlpha = 1;
      c.fillStyle = "#fff1c9";
      rr(c, cx - 0.48, y + 0.44, 0.96, 0.13, 0.06);
      return;
    }
    const ey = y - 3.05 + b;
    c.strokeStyle = "#8a5a3c";
    c.lineWidth = 0.035;
    c.beginPath();
    for (const s of [-1, 1]) {
      c.moveTo(cx + s * 0.44, y + 0.1);
      c.lineTo(cx + s * 0.34, ey + 0.78);
    }
    c.stroke();
    c.fillStyle = d;
    c.beginPath();
    c.moveTo(cx - 0.34, ey + 0.8);
    c.bezierCurveTo(cx - 1.35, ey - 0.1, cx - 0.8, ey - 1.1, cx, ey - 1.1);
    c.bezierCurveTo(cx + 0.8, ey - 1.1, cx + 1.35, ey - 0.1, cx + 0.34, ey + 0.8);
    c.closePath();
    c.fill();
    c.fillStyle = m;
    c.beginPath();
    c.moveTo(cx - 0.3, ey + 0.78);
    c.bezierCurveTo(cx - 1.3, ey - 0.12, cx - 0.78, ey - 1.08, cx, ey - 1.08);
    c.bezierCurveTo(cx + 0.62, ey - 1.08, cx + 1.02, ey - 0.12, cx + 0.2, ey + 0.78);
    c.closePath();
    c.fill();
    c.fillStyle = li;
    c.beginPath();
    c.moveTo(cx - 0.12, ey + 0.78);
    c.bezierCurveTo(cx - 0.55, ey - 0.1, cx - 0.35, ey - 1.08, cx, ey - 1.08);
    c.bezierCurveTo(cx + 0.35, ey - 1.08, cx + 0.55, ey - 0.1, cx + 0.12, ey + 0.78);
    c.fill();
    c.fillStyle = m;
    heart(c, cx, ey - 0.25, 0.24);
    c.fillStyle = "rgba(255,255,255,.45)";
    oval(c, cx - 0.52, ey - 0.55, 0.09, 0.22, 0.5);
    c.fillStyle = d;
    rr(c, cx - 0.34, ey + 0.74, 0.68, 0.09, 0.04);
    if (moving) {
      c.fillStyle = "#ffb63d";
      oval(c, cx, ey + 1.02, 0.1, 0.2 + 0.05 * Math.sin(t * 30));
      c.fillStyle = "#fff3b0";
      oval(c, cx, ey + 1.05, 0.05, 0.1);
    }
    c.fillStyle = "#8a5a3c";
    c.beginPath();
    c.roundRect(x + 0.03, y, 0.94, 0.62, [0.08, 0.08, 0.22, 0.22]);
    c.fill();
    c.fillStyle = "#c98f55";
    c.beginPath();
    c.roundRect(x + 0.06, y + 0.05, 0.88, 0.5, [0.05, 0.05, 0.2, 0.2]);
    c.fill();
    c.fillStyle = "#a56f41";
    for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) rr(c, x + 0.12 + i * 0.2 + j % 2 * 0.06, y + 0.22 + j * 0.15, 0.12, 0.05, 0.02);
    c.fillStyle = "#f0c587";
    rr(c, x, y, 1, 0.13, 0.06);
  }
  function wind(c, w, on, t) {
    const [m, l] = w.ch ? CH[w.ch] : CH[3], h = w.y0 - w.y1 + 1;
    c.fillStyle = l;
    c.globalAlpha = 0.1 + 0.2 * on;
    rr(c, w.x + 0.08, w.y1 + 0.1, 0.84, h - 0.1, 0.4);
    for (let i = 0; i < h * 5; i++) {
      const q = (i * 0.618 + t * (0.12 + on * 0.35)) % 1;
      if (!on && i % 4) continue;
      const y = w.y0 + 1 - q * h * (on ? 1 : 0.35), x = w.x + 0.5 + Math.sin(i * 2.4 + t * 2) * 0.32, r = 0.04 + i * 37 % 10 * 9e-3;
      c.globalAlpha = (on ? 0.85 : 0.5) * Math.sin(q * Math.PI) ** 0.5;
      c.fillStyle = l;
      circle(c, x, y, r);
      c.fillStyle = "#fff";
      circle(c, x - r * 0.3, y - r * 0.3, r * 0.35);
    }
    c.globalAlpha = 1;
    c.fillStyle = m;
    rr(c, w.x + 0.1, w.y0 + 0.92, 0.8, 0.1, 0.05);
    c.fillStyle = l;
    for (let i = 0; i < 3; i++) circle(c, w.x + 0.28 + i * 0.22, w.y0 + 0.95, 0.04);
  }
  function portal(c, x, y, kind, t, pulse) {
    const [m, l, d] = kind === "P" ? ["#ea4a4f", "#ff9a86", "#a92a47"] : ["#8a63e0", "#c7adff", "#5636a8"], cx = x + 0.5, b = y + 1;
    for (let i = 3; i > 0; i--) {
      c.globalAlpha = 0.16 + 0.08 * Math.sin(t * 2 + i) + pulse * 0.2;
      c.fillStyle = i === 1 ? "#fff" : l;
      oval(c, cx, b - 0.62, 0.17 * i, 0.26 * i);
    }
    c.globalAlpha = 0.9;
    c.fillStyle = "#fff";
    for (let i = 0; i < 6; i++) {
      const a = t * 1.4 + i * TAU / 6, q = 0.16 + 0.2 * ((i * 0.37 + t * 0.3) % 1);
      circle(c, cx + Math.cos(a) * q, b - 0.62 + Math.sin(a) * q * 1.4, 0.025);
    }
    c.globalAlpha = 1;
    c.fillStyle = d;
    c.fillRect(cx - 0.5, b - 1.3, 0.13, 1.3);
    c.fillRect(cx + 0.39, b - 1.3, 0.13, 1.3);
    c.fillStyle = m;
    c.fillRect(cx - 0.52, b - 1.3, 0.12, 1.3);
    c.fillRect(cx + 0.38, b - 1.3, 0.12, 1.3);
    rr(c, cx - 0.62, b - 1.13, 1.24, 0.11, 0.03);
    c.fillStyle = "#3f2447";
    c.beginPath();
    c.moveTo(cx - 0.84, b - 1.55);
    c.quadraticCurveTo(cx, b - 1.36, cx + 0.84, b - 1.55);
    c.lineTo(cx + 0.74, b - 1.34);
    c.quadraticCurveTo(cx, b - 1.22, cx - 0.74, b - 1.34);
    c.fill();
    c.fillStyle = m;
    c.beginPath();
    c.moveTo(cx - 0.74, b - 1.38);
    c.quadraticCurveTo(cx, b - 1.23, cx + 0.74, b - 1.38);
    c.lineTo(cx + 0.68, b - 1.27);
    c.quadraticCurveTo(cx, b - 1.14, cx - 0.68, b - 1.27);
    c.fill();
    c.fillStyle = "#ffe3a0";
    rr(c, cx - 0.09, b - 1.27, 0.18, 0.2, 0.03);
    c.fillStyle = m;
    heart(c, cx, b - 1.17, 0.05);
    c.fillStyle = "#3f2447";
    rr(c, cx - 0.55, b - 0.1, 0.2, 0.11, 0.03);
    rr(c, cx + 0.35, b - 0.1, 0.2, 0.11, 0.03);
  }
  function gpad(c, x, y, floor, t) {
    c.save();
    c.translate(x + 0.5, floor ? y + 1 : y);
    if (!floor) c.scale(1, -1);
    c.fillStyle = "#d9b3ff";
    for (let i = 0; i < 5; i++) {
      const q = (t * 0.4 + i / 5) % 1;
      c.globalAlpha = 0.75 * Math.sin(q * Math.PI);
      const s = 0.1;
      c.beginPath();
      const py = -0.4 - q * 1.6, px = Math.sin(i * 2.6) * 0.24;
      c.moveTo(px - s, py + s * 0.8);
      c.lineTo(px, py - s * 0.3);
      c.lineTo(px + s, py + s * 0.8);
      c.lineTo(px, py + s * 0.3);
      c.fill();
    }
    c.globalAlpha = 0.25;
    c.fillStyle = "#f3dcff";
    circle(c, 0, -0.25, 0.55 + 0.04 * Math.sin(t * 3));
    c.globalAlpha = 1;
    c.fillStyle = "#6fd0c0";
    oval(c, -0.22, -0.06, 0.2, 0.07, 0.3);
    oval(c, 0.22, -0.06, 0.2, 0.07, -0.3);
    for (let i = 0; i < 7; i++) {
      const a = Math.PI + i * Math.PI / 6;
      c.save();
      c.translate(0, -0.14);
      c.rotate(a + Math.PI / 2 + Math.sin(t * 2) * 0.05);
      c.fillStyle = i % 2 ? "#ff9fe0" : "#c58cff";
      oval(c, 0, -0.22, 0.085, 0.18);
      c.restore();
    }
    c.fillStyle = "#fff1a8";
    circle(c, 0, -0.17, 0.13);
    c.fillStyle = "#ffd057";
    circle(c, 0, -0.14, 0.09);
    c.restore();
  }
  function jelly(c, x, y, t, sq) {
    const w = Math.sin(t * 3 + x) * 0.015, h = 0.12 + w - sq * 0.22;
    c.fillStyle = "#d63f86";
    c.beginPath();
    c.roundRect(x, y - h + 0.05, 1, 1 + h - 0.05, 0.2);
    c.fill();
    c.fillStyle = "#ff77b0";
    c.beginPath();
    c.roundRect(x + 0.03 - sq * 0.06, y - h, 0.94 + sq * 0.12, 0.92 + h, 0.22);
    c.fill();
    c.fillStyle = "rgba(255,214,233,.75)";
    rr(c, x + 0.12, y - h + 0.07, 0.76, 0.14, 0.07);
    c.fillStyle = "rgba(255,255,255,.5)";
    circle(c, x + 0.25, y + 0.5, 0.06);
    circle(c, x + 0.7, y + 0.62, 0.045);
    circle(c, x + 0.55, y + 0.38, 0.035);
    c.fillStyle = "#8f2560";
    circle(c, x + 0.34, y + 0.36, 0.045);
    circle(c, x + 0.66, y + 0.36, 0.045);
    c.strokeStyle = "#8f2560";
    c.lineWidth = 0.035;
    c.lineCap = "round";
    c.beginPath();
    c.arc(x + 0.5, y + 0.38, 0.09, 0.3, Math.PI - 0.3);
    c.stroke();
  }
  function water(c, L, th, t, front) {
    c.fillStyle = th.water;
    for (let y = 0; y < L.H; y++) for (let x = 0; x < L.W; x++) if (L.t[y][x] === "~") {
      let b = x;
      while (L.t[y][b] === "~") b++;
      const top = L.t[y - 1][x] !== "~", sy = y + (top ? 0.3 : -0.02), f = (q, o) => sy + (top ? Math.sin(q * 3 + t * 2 + o) * 0.035 + Math.sin(q * 1.3 - t * 1.3) * 0.03 : 0);
      const path = (o, d) => {
        c.beginPath();
        c.moveTo(x - 0.02, y + 1.02);
        for (let q = x - 0.02; q <= b + 0.03; q += 0.125) c.lineTo(q, f(q, o) + d);
        c.lineTo(b + 0.02, y + 1.02);
        c.closePath();
      };
      if (!front) {
        c.globalAlpha = 0.95;
        c.fillStyle = mix(th.water, "#ffffff", 0.22);
        path(1.5, -0.07);
        c.fill();
        c.globalAlpha = 1;
        c.fillStyle = th.water;
        path(0, 0);
        c.fill();
      } else {
        c.globalAlpha = 0.55;
        c.fillStyle = th.water;
        path(0, 0.03);
        c.fill();
        c.globalAlpha = 0.8;
        c.strokeStyle = "#fff";
        c.lineWidth = 0.035;
        c.beginPath();
        for (let q = x; q <= b; q += 0.125) c.lineTo(q, f(q, 0) + 0.03);
        c.stroke();
        c.globalAlpha = 0.4;
        c.beginPath();
        for (let i = 0; i < b - x; i++) {
          const q = x + i + 0.3 + Math.sin(t + i) * 0.1;
          c.moveTo(q, y + 0.62 + i % 2 * 0.15);
          c.lineTo(q + 0.35, y + 0.62 + i % 2 * 0.15);
        }
        c.stroke();
        c.globalAlpha = 1;
      }
      x = b;
    }
  }
  function goal(c, L, t, th, last, done) {
    const run = L.goals, x0 = Math.min(...run.map((g) => g[0])), n = new Set(run.map((g) => g[0])).size, y = run[0][1] + 1, cx = x0 + n / 2;
    c.globalAlpha = 0.2 + 0.07 * Math.sin(t * 2);
    c.fillStyle = `rgb(${th.light})`;
    c.beginPath();
    c.moveTo(x0 + 0.05, y);
    c.lineTo(x0 - 0.35, y - 2.6);
    c.lineTo(x0 + n + 0.35, y - 2.6);
    c.lineTo(x0 + n - 0.05, y);
    c.fill();
    c.globalAlpha = 0.12;
    c.beginPath();
    c.moveTo(x0 + 0.3, y);
    c.lineTo(x0 + 0.1, y - 3.4);
    c.lineTo(x0 + n - 0.1, y - 3.4);
    c.lineTo(x0 + n - 0.3, y);
    c.fill();
    c.globalAlpha = 1;
    c.fillStyle = "#c93d5c";
    rr(c, x0 + 0.02, y - 0.05, n - 0.04, 0.12, 0.05);
    c.fillStyle = "#ff7d92";
    rr(c, x0 + 0.02, y - 0.08, n - 0.04, 0.11, 0.05);
    c.fillStyle = "#fff";
    for (let i = 0; i < n * 3; i++) rr(c, x0 + 0.12 + i * (n - 0.2) / (n * 3), y - 0.075, 0.13, 0.1, 0.02);
    if (done) return;
    const by = y - 2 + Math.sin(t * 1.8) * 0.1;
    if (last) shard(c, cx, by - 0.25, 0.42, t);
    else {
      const b = 1 + 0.08 * Math.sin(t * 4);
      c.fillStyle = "rgba(255,255,255,.35)";
      circle(c, cx, by, 0.42 * b);
      c.fillStyle = "#fff";
      heart(c, cx, by, 0.25 * b);
      c.fillStyle = "#ff6f8f";
      heart(c, cx, by, 0.2 * b);
    }
  }
  function shard(c, x, y, r, t) {
    c.save();
    c.translate(x, y);
    c.fillStyle = "#ffe9a0";
    for (let i = 3; i > 0; i--) {
      c.globalAlpha = 0.16;
      circle(c, 0, 0, r * (0.8 + i * 0.42 + 0.06 * Math.sin(t * 3 + i)));
    }
    c.globalAlpha = 0.7;
    c.fillStyle = "#fff6cf";
    for (let i = 0; i < 8; i++) {
      c.save();
      c.rotate(i * TAU / 8 + t * 0.3);
      c.beginPath();
      c.moveTo(-r * 0.1, -r * 0.9);
      c.lineTo(0, -r * (1.7 + 0.2 * Math.sin(t * 4 + i * 2)));
      c.lineTo(r * 0.1, -r * 0.9);
      c.fill();
      c.restore();
    }
    c.globalAlpha = 1;
    c.fillStyle = "#ffab2e";
    heart(c, 0, r * 0.05, r * 0.98);
    c.fillStyle = "#ffd45e";
    heart(c, 0, 0, r * 0.86);
    c.fillStyle = "#fff4c4";
    heart(c, -r * 0.05, -r * 0.05, r * 0.5);
    c.restore();
  }
  return { paint, crate, plate, gate, bridge, lift, wind, portal, gpad, jelly, water, goal, shard, CH };
})();
