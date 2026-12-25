var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
window.Art = (() => {
  const { oval, circle, heart, clamp, lerp, TAU } = P, { sin, cos, abs, PI } = Math;
  const G = document.createElement("canvas").getContext("2d");
  const rad = (x, y, r0, X, Y, r1, st) => {
    const q = G.createRadialGradient(x, y, r0, X, Y, r1);
    st.forEach(([p, c]) => q.addColorStop(p, c));
    return q;
  };
  const lin = (x0, y0, x1, y1, st) => {
    const q = G.createLinearGradient(x0, y0, x1, y1);
    st.forEach(([p, c]) => q.addColorStop(p, c));
    return q;
  };
  const D = (s) => new Path2D(s);
  const ss = (x) => {
    x = clamp(x);
    return x * x * (3 - 2 * x);
  };
  const K = {
    rabbit: {
      head: rad(-0.08, -0.16, 0.02, 0, -0.02, 0.53, [[0, "#fffefb"], [0.5, "#fff6ec"], [0.78, "#fae2d6"], [1, "#e2b1aa"]]),
      body: rad(-0.05, -0.32, 0.02, 0, -0.24, 0.32, [[0, "#fffaf3"], [0.5, "#fbe9dd"], [1, "#dcaaa4"]]),
      ear: lin(0, 0, 0, -0.62, [[0, "#f3d3c8"], [0.35, "#fdeee3"], [1, "#fffcf7"]]),
      earFar: lin(0, 0, 0, -0.62, [[0, "#e8c0b8"], [0.4, "#f7e0d5"], [1, "#fdf0e6"]]),
      inner: lin(0, -0.05, 0, -0.6, [[0, "#ef8f9c"], [0.5, "#f9aeb4"], [1, "#fdd0cd"]]),
      limb: "#f8e3d8",
      limbLo: "#e9c4ba",
      paw: "#fff4ea",
      eye: lin(0, -0.11, 0, 0.11, [[0, "#2b1730"], [0.55, "#4a2744"], [1, "#a35474"]]),
      nose: "#ee7f8e",
      line: "#7a4350",
      scarf: ["#f0604f", "#ff9d88", "#bd3a40"]
    },
    fox: {
      head: rad(-0.08, -0.18, 0.02, 0, -0.02, 0.56, [[0, "#ffc77c"], [0.45, "#ffa24d"], [0.8, "#f07f35"], [1, "#c9502a"]]),
      body: rad(-0.05, -0.32, 0.02, 0, -0.24, 0.33, [[0, "#ffb465"], [0.5, "#f58a3c"], [1, "#bf4b28"]]),
      tail: lin(0, 0.05, -0.55, -0.75, [[0, "#cf5a2a"], [0.5, "#f58b3c"], [1, "#ffb05c"]]),
      tip: rad(-0.1, -0.1, 0.02, 0, 0, 0.34, [[0, "#ffffff"], [0.6, "#fff1df"], [1, "#f0cdb2"]]),
      white: lin(0, -0.02, 0, 0.36, [[0, "#fffdf8"], [0.6, "#fff3e4"], [1, "#f0cbb0"]]),
      limb: "#ee8038",
      limbLo: "#cf5f2c",
      paw: "#6b3a35",
      eye: lin(0, -0.11, 0, 0.11, [[0, "#2a1512"], [0.55, "#4b2618"], [1, "#b8662a"]]),
      nose: "#4a2626",
      line: "#6a332a",
      scarf: ["#25b3ad", "#86ead9", "#137c86"]
    }
  };
  const RIM = lin(-0.2, -0.4, 0.1, 0.12, [[0, "rgba(255,255,255,.95)"], [0.55, "rgba(255,250,235,.4)"], [1, "rgba(255,250,235,0)"]]);
  const CHEEK = rad(0, 0, 0, 0, 0, 0.1, [[0, "rgba(255,105,120,.72)"], [0.5, "rgba(255,115,125,.42)"], [1, "rgba(255,120,130,0)"]]);
  const GLASS = rad(-0.12, -0.2, 0.1, 0, 0, 0.66, [[0, "rgba(255,255,255,.02)"], [0.72, "rgba(190,235,255,.10)"], [0.93, "rgba(190,235,255,.34)"], [1, "rgba(255,255,255,.7)"]]);
  const GOLD = lin(-0.3, 0, 0.3, 0, [[0, "#c98524"], [0.3, "#ffe9a0"], [0.55, "#f2b53c"], [1, "#b9701f"]]);
  const NECKSH = lin(0, -0.46, 0, -0.24, [[0, "rgba(90,30,50,.32)"], [1, "rgba(90,30,50,0)"]]);
  const S = {
    rabbit: D("M0-.37C.25-.37.4-.21.45.03C.49.24.31.36 0 .36C-.31.36-.49.24-.45.03C-.4-.21-.25-.37 0-.37Z"),
    fox: D("M0-.34C.2-.345.35-.25.415-.07C.44.01.49.08.56.13C.52.155.5.16.475.165C.5.195.51.215.515.25C.47.255.45.26.43.27C.33.34.16.365 0 .365C-.16.365-.33.34-.43.27C-.45.26-.47.255-.515.25C-.51.215-.5.195-.475.165C-.5.16-.52.155-.56.13C-.49.08-.44.01-.415-.07C-.35-.25-.2-.345 0-.34Z"),
    body: D("M0-.47C.14-.47.2-.38.235-.25C.28-.1.2-.015 0-.015C-.2-.015-.28-.1-.235-.25C-.2-.38-.14-.47 0-.47Z"),
    tuftR: D("M-.11-.33C-.12-.42-.05-.47.0-.46C-.02-.43-.01-.42.01-.41C.04-.46.1-.47.13-.44C.09-.42.1-.38.12-.33C.05-.28-.05-.28-.11-.33Z"),
    tuftF: D("M-.12-.3C-.13-.4-.06-.45-.02-.46C-.02-.42 0-.41.02-.4C.05-.43.09-.44.14-.42C.1-.38.1-.34.11-.29C.04-.25-.06-.25-.12-.3Z"),
    fur: D("M-.16.13q-.01.05.02.08M-.06.2q-.01.05.02.08M.05.19q.01.05-.02.08M.15.12q.01.05-.02.08M0 .08q0 .04.02.06"),
    foxB: D("M0-.34C.23-.345.38-.22.43-.02C.45.05.455.1.475.19C.455.195.445.2.43.205C.43.23.425.255.41.285C.38.28.36.285.33.295C.24.345.14.36 0 .36C-.14.36-.24.345-.33.295C-.36.285-.38.28-.41.285C-.425.255-.43.23-.43.205C-.445.2-.455.195-.475.19C-.455.1-.45.05-.43-.02C-.38-.22-.23-.345 0-.34Z"),
    chest: D("M-.15-.36C-.17-.22-.15-.1 0-.06C.15-.1.17-.22.15-.36Z"),
    earF: D("M-.15.06C-.15-.1-.08-.26-.01-.32C.02-.34.045-.33.06-.3C.11-.2.15-.07.15.08C.06.12-.07.12-.15.06Z"),
    earFin: D("M-.085.04C-.08-.07-.04-.16.005-.21C.05-.15.085-.06.085.05Z"),
    earFtip: D("M-.105-.14C-.075-.22-.04-.29-.01-.32C.02-.34.045-.33.06-.3C.08-.26.1-.21.115-.155C.075-.18.055-.15.03-.17C0-.14-.03-.17-.05-.15C-.07-.165-.09-.15-.105-.14Z"),
    knit: (() => {
      const q = new Path2D();
      for (const [r, y] of [[0.225, -0.355], [0.235, -0.31]]) for (let i = -4; i <= 4; i++) {
        const a = i / 4.6, x = sin(a * 1.45) * r, yy = y + cos(a * 1.45) * 0.055 - 0.03;
        q.moveTo(x - 0.018, yy - 0.02);
        q.lineTo(x, yy + 8e-3);
        q.lineTo(x + 0.018, yy - 0.02);
      }
      return q;
    })(),
    end: D("M-.052 0L.052 0L.06.2C.03.215-.03.215-.06.2Z"),
    endKnit: (() => {
      const q = new Path2D();
      for (let j = 0; j < 4; j++) for (const x of [-0.024, 0.024]) {
        q.moveTo(x - 0.017, 0.025 + j * 0.044);
        q.lineTo(x, 0.05 + j * 0.044);
        q.lineTo(x + 0.017, 0.025 + j * 0.044);
      }
      return q;
    })(),
    fringe: D("M-.045.2L-.052.25M-.015.205L-.018.26M.015.205L.018.26M.045.2L.052.25"),
    bean: D("M-.4-.1C-.4-.34-.2-.47 0-.47C.2-.47.4-.34.4-.1C.2-.2-.2-.2-.4-.1Z"),
    beanBand: D("M-.43-.06C-.44-.11-.43-.15-.4-.17C-.2-.27.2-.27.4-.17C.43-.15.44-.11.43-.06C.2-.16-.2-.16-.43-.06Z"),
    beanKnit: (() => {
      const q = new Path2D();
      for (let i = -6; i <= 6; i++) {
        const x = i * 0.063, y = -0.115 - (1 - (i / 6.5) ** 2) * 0.065;
        q.moveTo(x, y - 0.045);
        q.lineTo(x, y + 0.035);
      }
      return q;
    })(),
    leaf: D("M0 0C.03-.09.12-.13.2-.11C.19-.03.1.04 0 0Z"),
    petals: (n, r, w) => {
      const q = new Path2D();
      for (let i = 0; i < n; i++) {
        const a = i / n * TAU - PI / 2;
        q.moveTo(cos(a) * r + w, sin(a) * r);
        q.ellipse(cos(a) * r, sin(a) * r, w * 1.12, w * 0.88, a, 0, TAU);
      }
      return q;
    }
  };
  const PET5 = S.petals(5, 0.045, 0.036), PET8 = S.petals(8, 0.046, 0.02);
  function spine(x, y, len, dir, n = 12) {
    const a = [[x, y, dir(0)]];
    for (let i = 1; i <= n; i++) {
      const d = dir((i - 0.5) / n);
      x += cos(d) * len / n;
      y += sin(d) * len / n;
      a.push([x, y, dir(i / n)]);
    }
    return a;
  }
  function tube(ctx, sp, wf, i0 = 0, i1 = sp.length - 1, zig = 0) {
    const L = [], R = [], n = sp.length - 1;
    for (let i = i0; i <= i1; i++) {
      const [x, y, a] = sp[i], w = wf(i / n, i), c = -sin(a) * w, s = cos(a) * w;
      L.push([x + c, y + s]);
      R.push([x - c, y - s]);
    }
    const pts = L.concat(R.reverse()), m = pts.length;
    ctx.beginPath();
    ctx.moveTo((pts[0][0] + pts[1][0]) / 2, (pts[0][1] + pts[1][1]) / 2);
    for (let i = 1; i < m - (zig ? 1 : 0); i++) {
      const p = pts[i], q = pts[(i + 1) % m];
      ctx.quadraticCurveTo(p[0], p[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2);
    }
    if (zig) {
      const A = pts[m - 1], B = pts[0], a = sp[i0][2], dx = cos(a), dy = sin(a);
      ctx.lineTo(A[0], A[1]);
      for (let k = 1; k < 6; k++) {
        const f = k / 6, z = k % 2 ? -zig : zig * 0.5;
        ctx.lineTo(lerp(A[0], B[0], f) + dx * z, lerp(A[1], B[1], f) + dy * z);
      }
      ctx.lineTo(B[0], B[1]);
    } else ctx.quadraticCurveTo(pts[0][0], pts[0][1], (pts[0][0] + pts[1][0]) / 2, (pts[0][1] + pts[1][1]) / 2);
    ctx.closePath();
    ctx.fill();
  }
  const earW = (W) => (s) => W * (0.55 + 0.45 * ss(s / 0.5)) * (s > 0.55 ? Math.sqrt(1 - ((s - 0.55) / 0.49) ** 2) : 1);
  const tailW = (W) => (s, i) => W * (0.2 + 0.8 * ss(s / 0.5)) * Math.pow(clamp((1 - s) / 0.5), 0.62) * (i % 2 ? 1.06 : 0.97);
  function foxTail(ctx, sp, W, grad) {
    const w = tailW(W), n = sp.length - 1, k = Math.round(n * 0.62), T = sp[k + 2];
    ctx.fillStyle = grad || K.fox.tail;
    tube(ctx, sp, w);
    ctx.fillStyle = "rgba(255,214,140,.34)";
    tube(ctx, sp.map(([x, y, a]) => [x + sin(a) * -W * 0.3, y + cos(a) * W * 0.3 * (cos(a) < 0 ? 1 : -1), a]), (s) => w(s, 1) * 0.42, 2, k);
    ctx.save();
    ctx.translate(T[0], T[1]);
    ctx.fillStyle = K.fox.tip;
    const q = sp.map(([x, y, a]) => [x - T[0], y - T[1], a]);
    tube(ctx, q, (s, i) => w(s, i) * 1.02, k, n, 0.07);
    ctx.restore();
  }
  function rabbitEar(ctx, x, y, a, bend, fold, W, L, inner, far) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(a);
    const sp = spine(0, 0.04, L, (s) => -PI / 2 + bend * s * s * 1.3 + fold * ss((s - 0.42) / 0.22), 13);
    ctx.fillStyle = far ? K.rabbit.earFar : K.rabbit.ear;
    tube(ctx, sp, earW(W));
    if (inner) {
      ctx.fillStyle = K.rabbit.inner;
      tube(ctx, sp, (s) => earW(W)(s) * 0.56, 1, 12);
    }
    ctx.restore();
  }
  function flower(ctx, x, y, s, kind, col, r = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.rotate(r);
    ctx.fillStyle = col;
    ctx.fill(kind ? PET8 : PET5);
    ctx.fillStyle = kind ? "#ffc93c" : "#e8587f";
    circle(ctx, 0, 0, kind ? 0.03 : 0.02);
    ctx.fillStyle = "rgba(255,255,255,.7)";
    circle(ctx, -8e-3, -0.01, 8e-3);
    ctx.restore();
  }
  const leaf = (ctx, x, y, r, s = 1, c = "#5fae57") => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(r);
    ctx.scale(s, s);
    ctx.fillStyle = c;
    ctx.fill(S.leaf);
    ctx.strokeStyle = "rgba(255,255,220,.55)";
    ctx.lineWidth = 0.012;
    ctx.beginPath();
    ctx.moveTo(0.01, -5e-3);
    ctx.quadraticCurveTo(0.09, -0.05, 0.16, -0.09);
    ctx.stroke();
    ctx.restore();
  };
  function hat(ctx, who, o, t) {
    const R = who === "rabbit", sc = K[who].scarf;
    if (o === 0) {
      leaf(ctx, 0.2, -0.27, -0.1, 1.15);
      leaf(ctx, 0.2, -0.27, -1.3, 0.9, "#7cc566");
      flower(ctx, 0.2, -0.27, 1.5, 1, R ? "#fffaf2" : "#ffd9e2");
    } else if (o === 1) {
      ctx.strokeStyle = "#7a4a34";
      ctx.lineWidth = 0.06;
      ctx.beginPath();
      ctx.moveTo(-0.4, -0.13);
      ctx.quadraticCurveTo(0, -0.33, 0.4, -0.13);
      ctx.stroke();
      for (const x of [-0.115, 0.125]) {
        ctx.fillStyle = GOLD;
        oval(ctx, x, -0.24, 0.115, 0.095, x);
        ctx.fillStyle = R ? "#ff8f86" : "#4cc9c6";
        oval(ctx, x, -0.24, 0.085, 0.068, x);
        ctx.fillStyle = "rgba(255,255,255,.75)";
        oval(ctx, x - 0.03, -0.265, 0.032, 0.016, -0.5);
        ctx.fillStyle = "rgba(255,255,255,.35)";
        oval(ctx, x + 0.03, -0.215, 0.03, 0.012, -0.5);
      }
    } else if (o === 2) {
      ctx.save();
      ctx.translate(0.02, -0.35);
      ctx.rotate(0.1);
      ctx.fillStyle = "#fbf7f0";
      ctx.beginPath();
      ctx.moveTo(-0.19, -0.02);
      ctx.bezierCurveTo(-0.24, -0.2, 0.24, -0.2, 0.19, -0.02);
      ctx.fill();
      ctx.fillStyle = "#dfe6ee";
      oval(ctx, 0, 5e-3, 0.215, 0.06);
      ctx.fillStyle = "#ffffff";
      oval(ctx, 0, -0.012, 0.21, 0.05);
      ctx.strokeStyle = sc[0];
      ctx.lineWidth = 0.028;
      ctx.beginPath();
      ctx.ellipse(0, -8e-3, 0.2, 0.052, 0, 0.25, PI - 0.25);
      ctx.stroke();
      ctx.fillStyle = sc[0];
      heart(ctx, 0, -0.09, 0.03);
      ctx.restore();
    } else if (o === 4) {
      flower(ctx, 0.25, -0.2, 1.05, 0, "#ffb3cb", 0.4);
      flower(ctx, 0.13, -0.3, 1.4, 0, "#ffd3e0");
      flower(ctx, 0.31, -0.09, 0.7, 0, "#ff9dbd", 1);
    } else if (o === 5) {
      ctx.save();
      ctx.translate(0.235, -0.29);
      ctx.rotate(0.5);
      ctx.strokeStyle = "#fff6ea";
      ctx.lineWidth = 0.028;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0.01, 0.17);
      ctx.stroke();
      ctx.fillStyle = R ? "#ff7fa8" : "#5fd0c8";
      circle(ctx, 0, 0, 0.115);
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 0.026;
      ctx.beginPath();
      for (let i = 0; i <= 22; i++) {
        const a = i * 0.52, r = i * 45e-4;
        ctx.lineTo(cos(a) * r, sin(a) * r);
      }
      ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,.6)";
      oval(ctx, -0.045, -0.06, 0.035, 0.018, -0.6);
      ctx.fillStyle = R ? "#ffd45e" : "#ff9ab8";
      ctx.beginPath();
      ctx.moveTo(0.02, 0.13);
      ctx.lineTo(-0.075, 0.09);
      ctx.lineTo(-0.07, 0.18);
      ctx.lineTo(0.02, 0.13);
      ctx.lineTo(0.11, 0.08);
      ctx.lineTo(0.115, 0.17);
      ctx.fill();
      ctx.restore();
    } else if (o === 6) {
      ctx.fillStyle = sc[0];
      ctx.fill(S.bean);
      ctx.strokeStyle = sc[1];
      ctx.globalAlpha *= 0.55;
      ctx.lineWidth = 0.02;
      ctx.beginPath();
      for (const x of [-0.24, -0.12, 0, 0.12, 0.24]) {
        ctx.moveTo(x * 1.25, -0.2);
        ctx.quadraticCurveTo(x * 1.1, -0.36, x * 0.45, -0.455);
      }
      ctx.stroke();
      ctx.globalAlpha /= 0.55;
      ctx.fillStyle = "#fff4e6";
      ctx.fill(S.beanBand);
      ctx.strokeStyle = "rgba(200,150,130,.45)";
      ctx.lineWidth = 0.014;
      ctx.stroke(S.beanKnit);
      ctx.fillStyle = "#ecd2c4";
      circle(ctx, 0.01, -0.5, 0.1);
      ctx.fillStyle = "#fffaf2";
      for (const [x, y, r] of [[-0.04, -0.51, 0.062], [0.05, -0.52, 0.062], [0, -0.56, 0.062], [0.01, -0.48, 0.066]]) circle(ctx, x, y, r);
    } else if (o === 8) {
      ctx.strokeStyle = "#6fae5c";
      ctx.lineWidth = 0.035;
      ctx.beginPath();
      ctx.moveTo(-0.36, -0.15);
      ctx.quadraticCurveTo(0, -0.41, 0.36, -0.15);
      ctx.stroke();
      leaf(ctx, -0.24, -0.25, -2.5, 0.6);
      leaf(ctx, 0.24, -0.25, -0.4, 0.6);
      leaf(ctx, 0.07, -0.28, -0.9, 0.6, "#8fcf74");
      flower(ctx, -0.35, -0.14, 0.8, 0, "#ffd27a");
      flower(ctx, -0.2, -0.235, 1.05, 1, "#fffaf2", 0.3);
      flower(ctx, 0.35, -0.14, 0.8, 0, "#c9a7f5");
      flower(ctx, 0.2, -0.235, 1.05, 1, "#fffaf2");
      flower(ctx, 0, -0.285, 1.35, 0, R ? "#ff9fb0" : "#ffb68a", 0.2);
    }
  }
  function helmet(ctx, who, o) {
    const R = who === "rabbit", y = R ? -0.235 : -0.115, kx = R ? 0.92 : 0.96, ky = R ? 1.04 : 0.85;
    ctx.save();
    ctx.translate(0, y);
    ctx.scale(kx, ky);
    ctx.fillStyle = GLASS;
    circle(ctx, 0, 0, 0.66);
    ctx.lineCap = "round";
    ctx.strokeStyle = "rgba(255,255,255,.85)";
    ctx.lineWidth = 0.045;
    ctx.beginPath();
    ctx.arc(0, 0, 0.565, PI * 1.08, PI * 1.3);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 0.565, PI * 1.36, PI * 1.39);
    ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,.4)";
    ctx.lineWidth = 0.028;
    ctx.beginPath();
    ctx.arc(0, 0, 0.58, 0.12, 0.75);
    ctx.stroke();
    ctx.restore();
    if (o === 7) {
      ctx.strokeStyle = GOLD;
      ctx.lineWidth = 0.045;
      ctx.beginPath();
      ctx.ellipse(0, 0.2, 0.72, 0.17, -0.12, -0.12, PI + 0.12);
      ctx.stroke();
      ctx.fillStyle = "#fff3bf";
      circle(ctx, 0.52, 0.26, 0.04);
    } else {
      ctx.fillStyle = "rgba(215,245,255,.75)";
      circle(ctx, 0.44, -0.47 + y * 0.4, 0.04);
      circle(ctx, 0.53, -0.36 + y * 0.4, 0.024);
    }
  }
  function face(ctx, who, q) {
    const k = K[who], R = who === "rabbit", fx = q.fx, fy = q.fy, ey = 0.055 + fy, dx = 0.185;
    ctx.lineCap = ctx.lineJoin = "round";
    for (const s of [-1, 1]) {
      ctx.save();
      {
        const lim = 0.425 - 0.115 * q.blush;
        ctx.translate(clamp(fx * 1.1 + s * 0.3, -lim, lim), 0.185 + fy * 0.8);
      }
      ;
      ctx.scale(1.15 * q.blush, 0.8 * q.blush);
      ctx.fillStyle = CHEEK;
      ctx.fillRect(-0.1, -0.1, 0.2, 0.2);
      ctx.restore();
    }
    const o = q.open;
    for (const s of [-1, 1]) {
      const x = fx + s * dx;
      if (q.eyes === "arc" || q.eyes === "shut" || o < 0.22) {
        const up = q.eyes === "arc" ? 1 : -1;
        ctx.strokeStyle = k.line;
        ctx.lineWidth = 0.033;
        ctx.beginPath();
        ctx.moveTo(x - 0.075, ey + 0.02 * up + 0.015);
        ctx.quadraticCurveTo(x, ey - 0.095 * up + 0.015, x + 0.075, ey + 0.02 * up + 0.015);
        ctx.stroke();
      } else {
        ctx.save();
        ctx.translate(x, ey);
        ctx.scale(q.es, q.es * (0.25 + 0.75 * o));
        ctx.fillStyle = k.eye;
        oval(ctx, 0, 0, 0.084, 0.112);
        const lx = q.lx * 0.018, ly = q.ly * 0.02;
        ctx.fillStyle = R ? "rgba(255,170,190,.45)" : "rgba(255,190,100,.45)";
        oval(ctx, lx * 0.6, 0.062 + ly * 0.4, 0.05, 0.028);
        ctx.fillStyle = "#fff";
        if (q.heartEye) {
          ctx.fillStyle = "#ffd3dc";
          heart(ctx, lx, -0.018 + ly, 0.05);
          ctx.fillStyle = "#fff";
          circle(ctx, 0.042 + lx, 0.055, 0.015);
        } else {
          oval(ctx, -0.025 + lx, -0.045 + ly, 0.033, 0.038);
          circle(ctx, 0.032 + lx, 0.036 + ly, 0.017);
        }
        ctx.restore();
        if (R) {
          ctx.strokeStyle = k.line;
          ctx.lineWidth = 0.018;
          ctx.beginPath();
          ctx.moveTo(x + s * 0.07, ey - 0.062);
          ctx.lineTo(x + s * 0.108, ey - 0.092);
          ctx.moveTo(x + s * 0.082, ey - 0.03);
          ctx.lineTo(x + s * 0.12, ey - 0.045);
          ctx.stroke();
        }
      }
      if (q.brow) {
        ctx.strokeStyle = R ? "#c99a93" : "#a8481f";
        ctx.lineWidth = 0.026;
        ctx.beginPath();
        ctx.moveTo(x - s * 0.045, ey - 0.165 - q.brow * 0.022);
        ctx.lineTo(x + s * 0.05, ey - 0.165 + q.brow * 0.022);
        ctx.stroke();
      }
    }
    const nx = fx * 1.35, ny = 0.125 + fy;
    ctx.fillStyle = k.nose;
    if (R) {
      heart(ctx, nx, ny, 0.024);
    } else {
      oval(ctx, nx, ny, 0.046, 0.032);
      ctx.fillStyle = "rgba(255,255,255,.6)";
      oval(ctx, nx - 0.012, ny - 0.012, 0.014, 8e-3);
    }
    const my = ny + (R ? 0.032 : 0.034);
    if (q.mouth === "open") {
      ctx.fillStyle = "#8f2f42";
      ctx.beginPath();
      ctx.moveTo(nx - 0.062, my);
      ctx.quadraticCurveTo(nx, my + 0.02, nx + 0.062, my);
      ctx.bezierCurveTo(nx + 0.055, my + 0.115, nx - 0.055, my + 0.115, nx - 0.062, my);
      ctx.fill();
      ctx.fillStyle = "#ff8b98";
      oval(ctx, nx, my + 0.06, 0.032, 0.02);
    }
    ctx.strokeStyle = k.line;
    ctx.lineWidth = 0.02;
    ctx.beginPath();
    if (q.mouth === "sad") {
      ctx.moveTo(nx - 0.04, my + 0.045);
      ctx.quadraticCurveTo(nx, my + 5e-3, nx + 0.04, my + 0.045);
    } else if (q.mouth === "o") {
      ctx.fillStyle = "#8f2f42";
      oval(ctx, nx, my + 0.035, 0.024, 0.03);
    } else {
      ctx.moveTo(nx - 0.062, my + (q.mouth === "open" ? 0 : 0.012));
      ctx.quadraticCurveTo(nx - 0.035, my + 0.045, nx, my + 6e-3);
      ctx.quadraticCurveTo(nx + 0.035, my + 0.045, nx + 0.062, my + (q.mouth === "open" ? 0 : 0.012));
    }
    ctx.stroke();
  }
  function head(ctx, who, q, o, t) {
    const k = K[who], R = who === "rabbit", hel = o === 3 || o === 7, bean = o === 6, bk = q.back;
    const ears = () => {
      const m = -q.fx * 0.35;
      if (R) {
        const L = (hel ? 0.5 : 0.62) * q.el, W = 0.102 * q.ew;
        rabbitEar(ctx, -0.17 + m, -0.27, q.e1, q.eb, 0, W, L, !bk, 1);
        rabbitEar(ctx, 0.16 + m, -0.28, q.e2, q.eb * 0.6, q.fold * (hel ? 0.8 : 1), W, L, !bk, 0);
      } else for (const s of [-1, 1]) {
        ctx.save();
        ctx.translate(s * (bean ? 0.3 : 0.265) + m, bean ? -0.17 : -0.2);
        ctx.rotate(s * 0.24 + (s < 0 ? q.e1 : q.e2));
        ctx.scale(s * q.ew, q.el);
        ctx.fillStyle = k.head;
        ctx.fill(S.earF);
        if (!bk) {
          ctx.fillStyle = "#ffe3cf";
          ctx.fill(S.earFin);
        }
        ctx.fillStyle = "#6b3a35";
        ctx.fill(S.earFtip);
        ctx.restore();
      }
    };
    if (!bean) ears();
    const sh = bk && !R ? S.foxB : S[who];
    ctx.fillStyle = k.head;
    ctx.fill(sh);
    if (!R) {
      const f = q.fx;
      ctx.fillStyle = k.white;
      if (!bk) {
        ctx.beginPath();
        ctx.moveTo(0.56, 0.13);
        ctx.bezierCurveTo(0.45, 0.1, 0.42 + f * 0.3, 0.03, 0.32 + f * 0.7, 0.02);
        ctx.bezierCurveTo(0.2 + f, 0.01, 0.13 + f, 0.05, 0.055 + f * 1.3, 0.1);
        ctx.quadraticCurveTo(f * 1.3, 0.13, -0.055 + f * 1.3, 0.1);
        ctx.bezierCurveTo(-0.13 + f, 0.05, -0.2 + f, 0.01, -0.32 + f * 0.7, 0.02);
        ctx.bezierCurveTo(-0.42 + f * 0.3, 0.03, -0.45, 0.1, -0.56, 0.13);
        ctx.bezierCurveTo(-0.52, 0.155, -0.5, 0.16, -0.475, 0.165);
        ctx.bezierCurveTo(-0.5, 0.195, -0.51, 0.215, -0.515, 0.25);
        ctx.bezierCurveTo(-0.47, 0.255, -0.45, 0.26, -0.43, 0.27);
        ctx.bezierCurveTo(-0.33, 0.34, -0.16, 0.365, 0, 0.365);
        ctx.bezierCurveTo(0.16, 0.365, 0.33, 0.34, 0.43, 0.27);
        ctx.bezierCurveTo(0.45, 0.26, 0.47, 0.255, 0.515, 0.25);
        ctx.bezierCurveTo(0.51, 0.215, 0.5, 0.195, 0.475, 0.165);
        ctx.bezierCurveTo(0.5, 0.16, 0.52, 0.155, 0.56, 0.13);
        ctx.fill();
      } else for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(s * 0.475, 0.19);
        ctx.quadraticCurveTo(s * 0.42, 0.15, s * 0.385, 0.2);
        ctx.quadraticCurveTo(s * 0.34, 0.23, s * 0.33, 0.295);
        ctx.quadraticCurveTo(s * 0.37, 0.28, s * 0.41, 0.285);
        ctx.quadraticCurveTo(s * 0.43, 0.25, s * 0.43, 0.205);
        ctx.fill();
      }
      if (!bk && !q.brow) {
        ctx.fillStyle = "rgba(255,232,196,.8)";
        for (const s of [-1, 1]) oval(ctx, f + s * 0.165, -0.125 + q.fy, 0.04, 0.024, s * 0.3);
      }
    }
    ctx.save();
    ctx.scale(0.972, 0.97);
    ctx.strokeStyle = RIM;
    ctx.lineWidth = 0.026;
    ctx.stroke(sh);
    ctx.restore();
    if (bk) {
      ctx.strokeStyle = R ? "rgba(214,160,150,.5)" : "rgba(255,205,130,.55)";
      ctx.lineWidth = 0.018;
      ctx.lineCap = "round";
      ctx.stroke(S.fur);
    }
    if (!bean && o !== 2) {
      ctx.save();
      if (bk) ctx.translate(0, 0.03);
      ctx.fillStyle = R ? "#fffaf4" : "#ffb768";
      ctx.fill(R ? S.tuftR : S.tuftF);
      ctx.restore();
    }
    if (!bk) face(ctx, who, q);
    if (o >= 0) {
      if (hel) helmet(ctx, who, o);
      else hat(ctx, who, o, t);
    }
    if (bean) ears();
  }
  function scarf(ctx, who, sw, o, back, noEnd) {
    const c = K[who].scarf;
    const end = (x, y, r, s) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(r);
      ctx.scale(s, s);
      ctx.strokeStyle = c[0];
      ctx.lineWidth = 0.024;
      ctx.stroke(S.fringe);
      ctx.fillStyle = c[0];
      ctx.fill(S.end);
      ctx.strokeStyle = c[1];
      ctx.lineWidth = 0.015;
      ctx.stroke(S.endKnit);
      ctx.restore();
    };
    ctx.lineCap = ctx.lineJoin = "round";
    ctx.fillStyle = "rgba(80,25,45,.16)";
    oval(ctx, 0, -0.29, 0.245, 0.085);
    if (!noEnd) {
      end(0.15, -0.32, -0.18 + sw, 0.8);
      end(0.085, -0.31, 0.12 + sw * 0.8, 0.95);
    }
    ctx.fillStyle = c[2];
    oval(ctx, 0, -0.325, 0.28, 0.1);
    ctx.fillStyle = c[0];
    oval(ctx, 0, -0.34, 0.278, 0.097);
    ctx.strokeStyle = c[1];
    ctx.lineWidth = 0.015;
    ctx.stroke(S.knit);
    ctx.fillStyle = c[2];
    oval(ctx, 0.115, -0.285, 0.062, 0.05, 0.2);
    ctx.fillStyle = c[0];
    oval(ctx, 0.112, -0.292, 0.056, 0.044, 0.2);
    if (o === 2 && !back) {
      ctx.strokeStyle = "#d68a3a";
      ctx.lineWidth = 0.045;
      ctx.beginPath();
      ctx.arc(-0.07, -0.19, 0.058, 0, TAU);
      ctx.stroke();
      ctx.fillStyle = "#fff0c4";
      for (let i = 0; i < 7; i++) circle(ctx, -0.07 + cos(i * 0.9) * 0.06, -0.19 + sin(i * 0.9) * 0.06, 9e-3);
    }
  }
  function pose(who, p) {
    const R = who === "rabbit", t = (p.t || 0) + (R ? 0 : 1.7), dir = p.dir < 0 ? -1 : 1, act = p.act || "idle", ph = p.ph || 0, mood = p.mood || "normal";
    const br = sin(t * 2.2), tw = Math.pow(Math.max(0, sin(t * 1.27)), 30) * sin(t * 38);
    const bt = (t + (R ? 0 : 0.9)) % (R ? 3.7 : 4.3), bl = p.blink === void 0 ? bt < 0.16 ? abs(bt - 0.08) / 0.08 : 1 : 1 - +p.blink;
    const q = {
      act,
      bx: 0,
      by: 0,
      br: 0,
      bw: 1 + br * 8e-3,
      bh: 1 + br * 0.014,
      hx: 0.015,
      hy: (R ? -0.75 : -0.71) - br * 8e-3,
      hr: sin(t * 1.1) * 0.015,
      f1: [-0.125, -0.055, 0],
      f2: [0.135, -0.05, 0],
      a1: [-0.265, -0.17],
      a2: [0.25, -0.16],
      soles: 0,
      e1: R ? -0.17 + sin(t * 1.5) * 0.03 : tw * 0.15,
      e2: R ? 0.2 + sin(t * 1.5 + 0.6) * 0.03 + tw * 0.12 : 0,
      eb: R ? -0.12 + sin(t * 1.5 - 0.5) * 0.06 : 0,
      fold: R ? 1.75 + sin(t * 1.5 - 1) * 0.08 : 0,
      el: 1,
      ew: 1,
      ta: sin(t * 2.1) * 0.09,
      tc: 1 + sin(t * 2.1 - 0.8) * 0.1,
      tl: 1,
      sw: sin(t * 1.9) * 0.06,
      eyes: "",
      open: bl,
      mouth: "",
      blush: 1,
      brow: 0,
      es: 1,
      lx: clamp(p.lx || 0, -1, 1) * dir,
      ly: clamp(p.ly || 0, -1, 1),
      fx: 0.055,
      fy: 0,
      tuck: 0
    };
    if (mood === "happy") {
      q.mouth = "open";
      q.blush = 1.15;
    } else if (mood === "love") {
      q.heartEye = 1;
      q.blush = 1.35;
      q.es = 1.06;
      q.mouth = "open";
    } else if (mood === "worry") {
      q.mouth = "sad";
      q.brow = 1;
      q.es = 0.94;
      if (R) {
        q.e1 -= 0.35;
        q.e2 += 0.3;
        q.eb -= 0.6;
      } else {
        q.e1 -= 0.4;
        q.e2 += 0.4;
        q.ta += 0.25;
      }
    } else if (mood === "sleepy") {
      q.open = Math.min(q.open, 0.45 + 0.15 * sin(t * 0.9));
      q.hr += 0.07 + sin(t * 0.9) * 0.05;
      if (R) {
        q.eb -= 0.4;
      }
      q.mouth = sin(t * 0.5) > 0.93 ? "o" : "";
    }
    q.fx += q.lx * 0.035;
    q.fy = q.ly * 0.03;
    const w = ph * TAU;
    if (act === "walk") {
      const st = (a) => [cos(a) * 0.13, -0.05 - Math.max(0, sin(a)) * 0.1, -Math.max(0, sin(a)) * 0.35];
      const A = st(-w), B = st(-w + PI);
      q.f1 = [A[0] - 0.06, A[1], A[2]];
      q.f2 = [B[0] + 0.07, B[1], B[2]];
      const b = abs(sin(w));
      q.by = -b * 0.045;
      q.br = 0.05;
      q.hy -= b * 0.012;
      q.hr += 0.02 + sin(w * 2) * 0.025;
      q.a1 = [-0.24 - cos(w) * 0.07, -0.18];
      q.a2 = [0.22 - cos(w) * 0.09, -0.17];
      if (R) {
        q.e1 -= 0.14 - b * 0.12;
        q.e2 -= 0.1 - b * 0.1;
        q.eb -= 0.25 - b * 0.35;
      }
      q.ta += sin(w - 0.6) * 0.13;
      q.sw = 0.25 + sin(w * 2 - 1) * 0.1;
    } else if (act === "hop" || act === "fall") {
      const v = act === "fall" ? -1 : cos(ph * PI), up = sin(ph * PI);
      if (act === "hop") {
        q.br = 0.13 * v;
        q.hr -= 0.05 * v;
        q.f1 = [-0.16 - 0.08 * v, -0.06 + 0.04 * v, 0.5 * v];
        q.f2 = [0.1 - 0.1 * Math.max(0, v), -0.05 + 0.04 * v, 0.45 * v];
        q.a1 = [-0.29, -0.25 - 0.1 * up];
        q.a2 = [0.29, -0.3 - 0.08 * up];
        const g = cos(clamp(ph * 1.15 - 0.12) * PI);
        if (R) {
          q.e1 -= 0.55 * g + 0.05;
          q.e2 -= 0.5 * g;
          q.eb -= 0.85 * g;
          q.fold = lerp(q.fold, 0.15, ss(g * 1.6));
        }
        q.ta -= (g > 0 ? 0.3 : 0.22) * g;
        q.tc -= g * 0.25;
        q.sw = 0.35 * g;
        if (!mood || mood === "normal") q.mouth = "open";
      } else {
        const f = sin(t * 16) * 0.05;
        q.f1 = [-0.17, -0.03, 0.25];
        q.f2 = [0.17, -0.02, -0.25];
        q.a1 = [-0.36, -0.44 + f];
        q.a2 = [0.36, -0.45 - f];
        q.sw = -0.5 + f * 3;
        q.mouth = "o";
        if (R) {
          q.e1 = -1.02 + f;
          q.e2 = 1.02 - f;
          q.eb = 0.28;
          q.eb2 = 1;
          q.fold = -0.35;
          q.ew = 1.45;
          q.el = 1.08;
        } else {
          q.e1 = -0.12;
          q.e2 = 0.12;
          q.el = 1.1;
          q.ta = 0.42 + f;
          q.tc = 0.8;
          q.tl = 1.1;
        }
      }
    } else if (act === "push") {
      const a = (ph || t * 1.4 % 1) * TAU;
      q.br = 0.24;
      q.hx = 0.1;
      q.hy += 0.06;
      q.hr = 0.1;
      q.f1 = [-0.27 + cos(a) * 0.06, -0.05 - Math.max(0, sin(a)) * 0.06, 0];
      q.f2 = [0 - cos(a) * 0.06, -0.05 - Math.max(0, -sin(a)) * 0.06, 0];
      q.a1 = [0.3, -0.25];
      q.a2 = [0.41, -0.31];
      q.armTop = 1;
      q.brow = -1;
      q.mouth = "sad";
      q.blush = 1.3;
      q.sw = 0.3;
      q.hy += sin(a * 2) * 8e-3;
      if (R) q.eb -= 0.4;
      else {
        q.e1 -= 0.3;
        q.e2 -= 0.25;
        q.ta -= 0.1;
      }
    } else if (act === "swim") {
      const a = t * 7;
      q.swim = 1;
      q.by = sin(t * 2.6) * 0.02;
      q.hr = sin(t * 2.6) * 0.04;
      q.a1 = [-0.42 - 0.05 * cos(a), -0.36 + 0.05 * sin(a)];
      q.a2 = [0.43 + 0.06 * cos(a), -0.37 - 0.05 * sin(a)];
      q.armTop = 1;
    } else if (act === "ride" || act === "sit") {
      const k = act === "ride" ? 0.04 : 0, s = sin(t * 2.4) * 0.06;
      q.by = 0.05;
      q.hy += 0.02;
      q.soles = 1;
      q.f1 = [-0.17, -0.11 + k, -0.18 + s];
      q.f2 = [0.18, -0.105 + k, 0.18 + s];
      q.a1 = [-0.2, -0.14];
      q.a2 = [0.21, -0.13];
      if (k) {
        q.a1 = [-0.29, -0.08];
        q.a2 = [0.29, -0.08];
        q.hr += sin(t * 2.4) * 0.04;
        if (mood === "normal") q.mouth = "open";
      } else q.ta -= 0.1;
    } else if (act === "sleep") {
      q.loaf = 1;
      q.bw = 1.32;
      q.bh = 0.74 + sin(t * 1.4) * 0.025;
      q.hx = 0.1;
      q.hy = (R ? -0.385 : -0.43) - sin(t * 1.4) * 0.012;
      q.hr = 0.1;
      q.eyes = "shut";
      q.mouth = "";
      q.f1 = [-0.3, -0.04, 0];
      q.f2 = [0.3, -0.035, 0];
      q.bubble = 1;
      if (R) {
        q.e1 = -0.95;
        q.e2 = -0.62;
        q.eb = -0.75;
        q.fold = -0.3;
      } else {
        q.e1 = -0.18;
        q.e2 = 0.18;
      }
    } else if (act === "no") {
      const s = sin(t * 9);
      q.fx = s * 0.13;
      q.hr = s * 0.06;
      q.mouth = "sad";
      q.brow = q.brow || 1;
      if (R) {
        q.e1 -= s * 0.25;
        q.e2 -= s * 0.25;
        q.eb -= s * 0.5;
      }
      q.a1 = [-0.27, -0.23];
      q.a2 = [0.27, -0.23];
      q.sw = -s * 0.2;
      q.ta += s * 0.1;
    } else if (act === "cheer") {
      const u = abs(sin(t * 6)), v = cos(t * 6) * (sin(t * 6) > 0 ? 1 : -1);
      q.lift = u * 0.2;
      q.eyes = "arc";
      q.mouth = "open";
      q.blush = 1.3;
      q.a1 = [-0.46, -0.47 - u * 0.1];
      q.a2 = [0.47, -0.48 - u * 0.1];
      q.armTop = 1;
      q.f1 = [-0.15, -0.05 + u * 0.02, 0.35 * u];
      q.f2 = [0.16, -0.05 + u * 0.02, -0.35 * u];
      q.sw = v * 0.25;
      q.hr = sin(t * 3) * 0.06;
      if (R) {
        q.e1 -= v * 0.22;
        q.e2 += v * 0.22;
        q.eb -= v * 0.5;
      }
      q.ta += v * 0.25;
    } else if (act === "dance") {
      const s = sin(t * 4), c = abs(cos(t * 4));
      q.br = s * 0.1;
      q.bx = s * 0.04;
      q.hr = s * 0.13;
      q.hx = 0.015 + s * 0.04;
      q.lift = c * 0.05;
      q.eyes = s > -0.2 ? "arc" : "";
      q.mouth = "open";
      q.blush = 1.25;
      q.armTop = 1;
      q.a1 = [-0.42, -0.36 - s * 0.22];
      q.a2 = [0.43, -0.36 + s * 0.22];
      q.f1 = [-0.14, -0.05 - Math.max(0, s) * 0.08, 0.3 * Math.max(0, s)];
      q.f2 = [0.15, -0.05 - Math.max(0, -s) * 0.08, -0.3 * Math.max(0, -s)];
      q.sw = -s * 0.3;
      if (R) {
        q.e1 -= s * 0.2;
        q.e2 -= s * 0.2;
        q.eb -= sin(t * 4 - 0.7) * 0.5;
      }
      q.ta += sin(t * 4 - 0.6) * 0.25;
    } else if (act === "hug") {
      const s = sin(t * 1.8);
      q.br = 0.02;
      q.hx = -0.115;
      q.hr = 0.1 + s * 0.02;
      q.hy += 0.02;
      q.eyes = "arc";
      q.mouth = "";
      q.blush = 1.45;
      q.fx = 0.085;
      q.a1 = [0.16, -0.2];
      q.a2 = [0.33, -0.27 + s * 8e-3];
      q.armTop = 1;
      q.armLow = 1;
      q.f2 = [0.11, -0.05, 0];
      q.ta += 0.08;
      q.hearts = 1;
      if (R) {
        q.e1 -= 0.12;
        q.e2 -= 0.12;
      }
    }
    if (p.outfit === 3 || p.outfit === 7) {
      if (R) {
        q.e1 = clamp(q.e1, -0.45, 0.1);
        q.e2 = clamp(q.e2, -0.1, 0.3);
        q.eb = clamp(q.eb, -0.6, 0.4);
        q.ew = 1;
        q.el = 1;
        if (act === "fall") q.fold = 1.2;
      }
    }
    if (R && p.outfit === 6) {
      q.e1 = clamp(q.e1, -1.05, 0.5);
    }
    return q;
  }
  function foot(ctx, who, f, sole, hx) {
    const k = K[who], R = who === "rabbit";
    if (!sole) {
      ctx.strokeStyle = k.limbLo;
      ctx.lineWidth = 0.15;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(hx, -0.13);
      ctx.lineTo(f[0], Math.min(f[1] - 0.03, -0.06));
      ctx.stroke();
    }
    ctx.save();
    ctx.translate(f[0], f[1]);
    ctx.rotate(f[2]);
    if (sole) {
      ctx.fillStyle = R ? "#e6bcb2" : "#4e2828";
      oval(ctx, 0, 8e-3, 0.098, 0.112);
      ctx.fillStyle = k.paw;
      oval(ctx, 0, -4e-3, 0.094, 0.106);
      ctx.fillStyle = "#f59aa5";
      oval(ctx, 0, 0.03, 0.045, 0.036);
      for (const x of [-0.045, 0, 0.045]) circle(ctx, x, -0.045 + abs(x) * 0.35, 0.018);
    } else {
      ctx.fillStyle = R ? "#dfb0a8" : "#4e2828";
      oval(ctx, 0.025, 4e-3, 0.122, 0.052);
      ctx.fillStyle = k.paw;
      oval(ctx, 0.025, -0.01, 0.12, 0.056);
      ctx.fillStyle = "rgba(255,255,255," + (R ? 0.7 : 0.16) + ")";
      oval(ctx, 0.035, -0.035, 0.07, 0.018);
    }
    ctx.restore();
  }
  function arm(ctx, who, a, s) {
    const k = K[who], R = who === "rabbit", x0 = s * 0.185, y0 = -0.27, mx = (x0 + a[0]) / 2 + s * 0.04, my = (y0 + a[1]) / 2 + 0.03;
    ctx.lineCap = "round";
    ctx.lineWidth = 0.125;
    ctx.strokeStyle = k.limbLo;
    ctx.beginPath();
    ctx.moveTo(x0, y0 + 0.012);
    ctx.quadraticCurveTo(mx, my + 0.012, a[0], a[1] + 0.012);
    ctx.stroke();
    ctx.lineWidth = 0.112;
    ctx.strokeStyle = k.limb;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.quadraticCurveTo(mx, my, a[0], a[1]);
    ctx.stroke();
    ctx.fillStyle = k.paw;
    circle(ctx, a[0], a[1], R ? 0.064 : 0.069);
    ctx.fillStyle = "rgba(255,255,255," + (R ? 0.6 : 0.18) + ")";
    oval(ctx, a[0] - 0.012, a[1] - 0.028, 0.032, 0.016);
  }
  function cotton(ctx, x, y, s) {
    ctx.fillStyle = "#e8beb6";
    circle(ctx, x, y + 0.012 * s, 0.115 * s);
    ctx.fillStyle = "#fff7ef";
    for (const [a, b, r] of [[-0.05, -0.03, 0.072], [0.045, -0.045, 0.07], [0.055, 0.03, 0.066], [-0.04, 0.04, 0.068], [0, 0, 0.085]]) circle(ctx, x + a * s, y + b * s, r * s);
    ctx.fillStyle = "rgba(255,255,255,.9)";
    circle(ctx, x - 0.025 * s, y - 0.035 * s, 0.042 * s);
  }
  const tailDir = (ta, tc) => (s) => PI + 0.1 + ta + tc * 1.05 * ss(s / 0.6) - 0.8 * ss((s - 0.6) / 0.4);
  function chara(ctx, who, p, opt = {}) {
    const R = who === "rabbit", k = K[who], q = Object.assign(pose(who, p), opt), o = p.outfit === void 0 ? -1 : p.outfit, t = p.t || 0, sq = p.sq || 1, dir = p.dir < 0 ? -1 : 1, bk = q.back;
    ctx.save();
    ctx.scale(dir * Math.pow(sq, -0.65), sq);
    if (q.lift) ctx.translate(0, -q.lift);
    ctx.translate(q.bx, q.by);
    if (q.swim && R) cotton(ctx, -0.3, -0.34, 0.8);
    else if (q.swim) {
      ctx.save();
      ctx.translate(-0.36, -0.42);
      ctx.rotate(0.35);
      ctx.scale(1, 0.45 + 0.55 * abs(cos(t * 9)));
      foxTail(ctx, spine(0.12, 0.04, 0.62, (s) => PI - 0.1 + 0.5 * s + sin(t * 9 - s * 3) * 0.25, 11), 0.15);
      ctx.restore();
    } else if (!q.noTail && !bk) {
      if (R) cotton(ctx, -0.235 - (q.loaf ? 0.1 : 0), -0.17 + sin(t * 9) * 4e-3, 1);
      else if (!q.loaf) foxTail(ctx, spine(-0.1, -0.14, 1.16 * q.tl, tailDir(q.ta, q.tc), 13), 0.215);
    }
    if (!q.swim && !q.loaf && !q.soles) {
      foot(ctx, who, q.f1, 0, -0.1);
      foot(ctx, who, q.f2, 0, 0.1);
    }
    const top = q.armTop || q.a1[1] < -0.42;
    ctx.save();
    ctx.rotate(q.br);
    if (!q.swim) {
      ctx.save();
      ctx.scale(q.bw, q.bh);
      ctx.fillStyle = k.body;
      ctx.fill(S.body);
      if (!bk) {
        ctx.fillStyle = R ? "rgba(255,253,248,.75)" : k.white;
        if (!R) {
          ctx.save();
          ctx.translate(0.015, -0.36);
          ctx.fill(CHEST);
          ctx.restore();
        } else oval(ctx, 0.015, -0.17, 0.14, 0.125);
      }
      ctx.fillStyle = NECKSH;
      ctx.fill(S.body);
      ctx.strokeStyle = RIMB;
      ctx.lineWidth = 0.02;
      ctx.stroke(S.body);
      ctx.restore();
    } else {
      ctx.fillStyle = k.body;
      ctx.beginPath();
      ctx.ellipse(0, -0.32, 0.27, 0.13, 0, PI, TAU);
      ctx.fill();
    }
    if (q.soles && !bk) {
      foot(ctx, who, q.f1, 1);
      foot(ctx, who, q.f2, 1);
    }
    if (!top && !q.loaf && !bk && !q.noArms) {
      arm(ctx, who, q.a1, -1);
      arm(ctx, who, q.a2, 1);
    }
    if (!q.loaf) scarf(ctx, who, q.sw, q.swim ? -1 : o, bk, q.swim);
    else {
      ctx.save();
      ctx.translate(-0.02, 0.1);
      scarf(ctx, who, 0, -1, 0, 1);
      ctx.restore();
    }
    if (top && q.armLow) arm(ctx, who, q.a1, -1);
    ctx.save();
    ctx.translate(q.hx, q.hy);
    ctx.rotate(q.hr);
    head(ctx, who, q, o, t);
    if (q.bubble && o !== 3 && o !== 7) {
      const b = 0.5 + 0.5 * sin(t * 1.4);
      ctx.fillStyle = "rgba(200,236,255,.5)";
      circle(ctx, 0.13 + b * 0.04, 0.13 + b * 0.01, 0.025 + b * 0.05);
      ctx.fillStyle = "rgba(255,255,255,.9)";
      circle(ctx, 0.115 + b * 0.03, 0.11 - b * 0.01, 8e-3 + b * 8e-3);
    }
    if (p.mood === "worry" && !bk) {
      const d = t * 0.7 % 1;
      ctx.fillStyle = `rgba(130,205,245,${0.95 - d * 0.8})`;
      ctx.beginPath();
      const y = -0.12 + d * 0.16;
      ctx.moveTo(-0.4, y - 0.08);
      ctx.quadraticCurveTo(-0.34, y + 0.01, -0.4, y + 0.02);
      ctx.quadraticCurveTo(-0.46, y + 0.01, -0.4, y - 0.08);
      ctx.fill();
    }
    if (p.mood === "love" || q.hearts) for (let i = 0; i < 2; i++) {
      const d = (t * 0.45 + i * 0.5 + (R ? 0 : 0.25)) % 1;
      ctx.fillStyle = `rgba(255,105,135,${sin(d * PI) * 0.9})`;
      heart(ctx, -0.42 + i * 0.1 + sin(d * 6 + i) * 0.04, -0.2 - d * 0.45, 0.045 + i * 0.012);
    }
    ctx.restore();
    if (top) {
      if (!q.armLow) arm(ctx, who, q.a1, -1);
      arm(ctx, who, q.a2, 1);
    }
    ctx.restore();
    if (q.loaf && !q.noTail) {
      if (R) {
        ctx.fillStyle = "#dfb0a8";
        oval(ctx, 0.27, -0.028, 0.1, 0.045);
        ctx.fillStyle = k.paw;
        oval(ctx, 0.27, -0.04, 0.098, 0.045);
      } else foxTail(ctx, spine(-0.42, -0.17, 0.98, (s) => 0.9 - 0.95 * ss(s / 0.3) - 0.3 * ss((s - 0.6) / 0.4), 13), 0.115);
    }
    if (bk && R && !q.noTail) cotton(ctx, 0.01, -0.24, 1.1);
    if (q.swim) {
      ctx.lineCap = "round";
      ctx.fillStyle = "rgba(160,225,240,.55)";
      oval(ctx, 0, -0.27, 0.5, 0.06);
      ctx.strokeStyle = "rgba(255,255,255,.8)";
      ctx.lineWidth = 0.022;
      const r = t * 0.8 % 1;
      ctx.beginPath();
      ctx.ellipse(0, -0.27, 0.46, 0.055, 0, 0.2, PI - 0.2);
      ctx.stroke();
      ctx.globalAlpha *= 1 - r;
      ctx.beginPath();
      ctx.ellipse(0, -0.27, 0.48 + r * 0.24, 0.06 + r * 0.04, 0, 0, TAU);
      ctx.stroke();
    }
    ctx.restore();
  }
  const CHEST = D("M-.12 0C-.16.08-.17.17-.13.25C-.08.32.08.32.13.25C.17.17.16.08.12 0Z");
  const RIMB = lin(-0.2, -0.3, 0.1, -0.05, [[0, "rgba(255,255,255,.55)"], [1, "rgba(255,255,255,0)"]]);
  function portrait(ctx, who, size, t, outfit = -1, mood) {
    const R = who === "rabbit", hel = outfit === 3 || outfit === 7, k = size / (R ? hel ? 1.52 : 1.3 : hel ? 1.42 : 1.2), q = pose(who, { t, outfit, mood });
    if (R && !hel) q.el = 0.88;
    ctx.save();
    ctx.scale(k, k);
    ctx.translate(0, R ? hel ? 0.15 : 0.26 : hel ? 0.08 : 0.12);
    ctx.rotate(q.hr);
    head(ctx, who, q, outfit, t);
    ctx.restore();
  }
  const shade = (ctx, w) => {
    ctx.fillStyle = "rgba(50,25,60,.10)";
    oval(ctx, 0, 0, w, 0.075);
    oval(ctx, 0, 0, w * 0.85, 0.05);
  };
  function couple(ctx, t, kind, outfit = -1) {
    const b = { t, outfit, mood: "normal" }, at = (x, f) => {
      ctx.save();
      ctx.translate(x, 0);
      f();
      ctx.restore();
    }, s = sin(t * 1.3);
    if (kind === "dance") {
      shade(ctx, 0.85);
      const a = sin(t * 4) * 0.03;
      at(-0.52 + a, () => chara(ctx, "rabbit", __spreadProps(__spreadValues({}, b), { dir: 1, act: "dance" }), { a2: [0.46, -0.38], armTop: 1 }));
      at(0.52 + a, () => chara(ctx, "fox", __spreadProps(__spreadValues({}, b), { t: t - 1.7 + PI / 4, dir: -1, act: "dance" }), { a2: [0.46, -0.38], armTop: 1 }));
      return;
    }
    if (kind === "back") {
      shade(ctx, 0.95);
      const lean = 0.12 + s * 0.015;
      at(0.45, () => chara(ctx, "fox", __spreadProps(__spreadValues({}, b), { dir: 1 }), { back: 1, soles: 1, by: 0.04, br: -0.03, hx: -0.03, hr: -lean + 0.02, hy: -0.69 + s * 6e-3, fx: 0, sw: 0, e2: 0 }));
      at(-0.42, () => chara(ctx, "rabbit", __spreadProps(__spreadValues({}, b), { dir: 1 }), { back: 1, soles: 1, by: 0.04, br: 0.04, hx: 0.035, hr: lean + 0.05, hy: -0.72 + s * 6e-3, fx: 0, sw: 0.05, e1: -0.22 + s * 0.03, e2: 0.1 }));
      const tip = sin(t * 1.6) * 0.16;
      ctx.save();
      foxTail(ctx, spine(0.5, -0.09, 1.6, (u) => PI - 0.03 + 0.03 * ss(u / 0.5) + (1.45 + tip) * ss((u - 0.6) / 0.36), 17), 0.13, TAILW);
      ctx.restore();
      return;
    }
    if (kind === "sleep") {
      shade(ctx, 1);
      const br = sin(t * 1.4) * 0.012, R = pose("rabbit", __spreadProps(__spreadValues({}, b), { act: "sleep" })), F = pose("fox", __spreadProps(__spreadValues({}, b), { act: "sleep" }));
      ctx.save();
      ctx.translate(0.12, 0);
      ctx.scale(3, 1.18 + br);
      ctx.fillStyle = K.fox.body;
      ctx.fill(S.body);
      ctx.restore();
      ctx.save();
      ctx.translate(-0.38, 0);
      ctx.scale(1.5, 0.9 + br);
      ctx.fillStyle = K.rabbit.body;
      ctx.fill(S.body);
      ctx.restore();
      at(0.36, () => {
        ctx.translate(0, 0.06);
        scarf(ctx, "fox", 0.5, -1);
      });
      at(-0.36, () => {
        ctx.translate(0, 0.06);
        scarf(ctx, "rabbit", 0.4, -1);
      });
      ctx.save();
      ctx.translate(0.37, -0.47 - br);
      ctx.scale(-1, 1);
      ctx.rotate(0.14);
      head(ctx, "fox", F, outfit, t);
      ctx.restore();
      ctx.save();
      ctx.translate(-0.36, -0.44 - br * 1.4);
      ctx.rotate(0.2);
      R.e2 = 0.1;
      R.fold = 1.7;
      R.e1 = -0.75;
      head(ctx, "rabbit", R, outfit, t);
      ctx.restore();
      foxTail(ctx, spine(0.85, -0.215, 1.75, (u) => 2.1 + 1.1 * ss(u / 0.25) + 0.45 * ss((u - 0.7) / 0.3), 17), 0.16, TAILW);
      return;
    }
    if (kind === "sit") {
      shade(ctx, 0.95);
      const h = 0.12 + s * 0.015;
      at(0.45, () => chara(ctx, "fox", __spreadProps(__spreadValues({}, b), { dir: -1, act: "sit", mood: "happy" }), { noTail: 1, hx: 0, hr: h, br: 0.03, eyes: "arc", mouth: "", blush: 1.3 }));
      at(-0.4, () => chara(ctx, "rabbit", __spreadProps(__spreadValues({}, b), { dir: 1, act: "sit" }), { hx: 0.02, hr: h + 0.02, br: 0.03, eyes: s > -0.3 ? "shut" : "", blush: 1.35, noArms: 1 }));
      foxTail(ctx, spine(0.2, -0.1, 1.24, (u) => PI + 0.02 + (1.5 + sin(t * 1.6) * 0.14) * ss((u - 0.6) / 0.38), 17), 0.145, TAILW);
      for (const x of [-0.51, -0.3]) {
        ctx.fillStyle = "#dfb0a8";
        oval(ctx, x, -0.215, 0.066, 0.056);
        ctx.fillStyle = "#fff6ee";
        oval(ctx, x, -0.225, 0.064, 0.054);
      }
      return;
    }
    shade(ctx, 0.75);
    at(0.3, () => chara(ctx, "fox", __spreadProps(__spreadValues({}, b), { dir: -1, act: "hug" })));
    at(-0.3, () => chara(ctx, "rabbit", __spreadProps(__spreadValues({}, b), { dir: 1, act: "hug" })));
  }
  const TAILW = lin(0, -0.32, 0, 0.03, [[0, "#ffb662"], [0.45, "#f58b3c"], [1, "#c65228"]]);
  return { rabbit: (ctx, p) => chara(ctx, "rabbit", p), fox: (ctx, p) => chara(ctx, "fox", p), portrait, couple, WATER: -0.27 };
})();
