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
var _a, _b, _c, _d, _e, _f;
{
  let resize2 = function() {
    W = innerWidth;
    H = innerHeight;
    D = Math.min(devicePixelRatio || 1, 2);
    cv.width = Math.round(W * D);
    cv.height = Math.round(H * D);
    if (G) layout2();
  }, tazele2 = function() {
    P.tazele();
    for (const k in orbs) delete orbs[k];
    resize2();
    if (G) portraits();
    if (mode === "map") buildMap2();
    if (mode === "lobi") yuzler();
  }, worldPass2 = function(c, i, k, v) {
    const w = WORLDS[i];
    if (!w || !w[k]) return;
    c.save();
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.scale(v.dpr, v.dpr);
    c.translate(v.w / 2, 0);
    c.scale(v.h / 1e3, v.h / 1e3);
    w[k](c, v);
    c.restore();
  }, picture2 = function(w, px, kind) {
    const el = document.createElement("canvas");
    el.width = el.height = px;
    const c = el.getContext("2d");
    const seen = kind ? 900 : 660, top = kind ? 20 : w === 7 ? 90 : 40, k = px / seen;
    const v = { w: px, h: 1e3 * k, dpr: 1, X: seen / 2 + 4, t: w === 6 ? 22 : w === 3 ? 7.2 : 5, cam: 0, lit: 1, still: true };
    c.scale(k, k);
    c.translate(seen / 2, -top);
    c.save();
    WORLDS[w].back(c, v);
    c.restore();
    if (kind) {
      const th = WORLDS[w].theme;
      c.fillStyle = th.topDark;
      oval(c, 0, 1026, 620, 195);
      c.fillStyle = th.top;
      oval(c, 0, 1036, 620, 195);
      c.translate(0, 862);
      c.scale(185, 185);
      Art.couple(c, 1.3, kind, w);
    }
    return el;
  }, buildMap2 = function() {
    $("lamps").innerHTML = [...Array(8)].map((_, i2) => svg(IC.heart).replace("<svg", `<svg class="${wDone(i2) ? "on" : ""}"`)).join("");
    const cur = LEVELS.findIndex((l, i2) => isOpen(i2) && !isDone(i2));
    $("worlds").innerHTML = WORLDS.slice(0, 8).map((w, i2) => {
      var _a2;
      const ls = lvOf(i2), open = isOpen(ls[0]);
      return `<div class="w ${open ? "" : "lock"}"><button class="orb" data-l="${(_a2 = ls.find((k) => isOpen(k) && !isDone(k))) != null ? _a2 : ls[0]}" ${open ? "" : "disabled"} aria-label="${w.name}"><span class="lk">${svg(IC.lock)}</span></button><h2>${w.name}</h2><small>${w.place}</small><div class="lv">` + ls.map((k, j) => `<button data-l="${k}" class="${isDone(k) ? "done" : isOpen(k) ? "open" : ""} ${k === cur ? "now" : ""}" ${isOpen(k) ? "" : "disabled"} aria-label="Bölüm ${j + 1}: ${LEVELS[k].name}">${svg(IC.heart)}${j + 1}</button>`).join("") + "</div></div>";
    }).join("") + (save.end || openAll() ? '<div id="end"><button class="big">Finali izle</button></div>' : "");
    const bs = [...$("worlds").querySelectorAll(".orb")];
    let i = 0;
    const put = () => {
      if (i >= 8) {
        if (!G && !cut) P.clear("w8");
        return;
      }
      try {
        orbs[i] = orbs[i] || picture2(i, 460);
        bs[i].prepend(orbs[i]);
      } catch (e) {
        console.error(e);
      }
      i++;
      setTimeout(put, 15);
    };
    put();
    const c = $("worlds").querySelector(".now");
    if (c) setTimeout(() => {
      const w = c.closest(".w");
      $("worlds").scrollTop = w.offsetTop - $("worlds").offsetTop - 24;
    }, 0);
  }, goMap2 = function() {
    fade(() => {
      mode = "map";
      G = null;
      cut = null;
      $("say").hidden = true;
      show("map");
      buildMap2();
      Sound.music(8);
    });
  }, playCut2 = function(list, end) {
    cut = { list, i: -1, end, p: [] };
    mode = "cut";
    G = null;
    show("story");
    nextCut2();
  }, nextCut2 = function() {
    cut.i++;
    if (cut.i >= cut.list.length) {
      const e = cut.end;
      e();
      return;
    }
    const s = cut.list[cut.i];
    cut.t0 = now;
    $("story").firstElementChild.textContent = s.s;
    if (s.m !== void 0) Sound.music(s.m);
    if (cut.i) Sound.sfx("page");
    if (s.storm) Sound.sfx("gateClose");
    if (s.rise) for (let i = 0; i < 8; i++) setTimeout(() => cut && Sound.sfx("light", { n: i }), 700 + i * 420);
  }, playEnd2 = function() {
    fade(() => {
      playCut2(OUTRO, () => {
        save.end = 1;
        store();
        const m = ANILAR.mektup;
        $("letter").querySelector("h2").textContent = m.baslik;
        $("letter").querySelector("p").textContent = m.metin;
        $("letter").querySelector("b").textContent = m.imza;
        show("letter");
        Sound.sfx("heart");
      });
    });
  }, drawCut2 = function(dt) {
    var _a2;
    const s = !cut || mode === "title" || mode === "lobi" ? { k: "back", lit: save.end ? 1 : 0.12, out: -1 } : cut.list[Math.min(cut.i, cut.list.length - 1)], e = now - (cut ? cut.t0 : 0);
    const lit = s.rise ? clamp((e - 0.6) / 3.6) : s.lit, cam = !cut || mode === "title" || mode === "lobi" ? Math.sin(now * 0.12) * 26 : s.rise || s.love ? 90 : 0, v = view(cam, lit);
    worldPass2(ctx, 8, "back", v);
    const u = H / 1e3;
    ctx.save();
    ctx.translate(W / 2 - cam * 0.5 * u, 704 * u);
    const z = Math.min(H * 0.098, W * 0.235);
    ctx.scale(z, z);
    Art.couple(ctx, now, s.k, (_a2 = s.out) != null ? _a2 : -1);
    ctx.restore();
    worldPass2(ctx, 8, "front", v);
    if (s.storm) {
      ctx.fillStyle = `rgba(20,12,54,${0.45})`;
      ctx.fillRect(0, 0, W, H);
      const f = Math.max(0, 1 - e % 2.6 * 5);
      if (f && !calm) {
        ctx.fillStyle = `rgba(230,225,255,${f * 0.55})`;
        ctx.fillRect(0, 0, W, H);
      }
      ctx.strokeStyle = "rgba(200,205,255,.4)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (let i = 0; i < 70; i++) {
        const x = (i * 97.3 + now * -160) % (W + 60), y = (i * 61.7 + now * 900) % (H + 40);
        const X = x < 0 ? x + W + 60 : x;
        ctx.moveTo(X, y - 30);
        ctx.lineTo(X - 6, y);
      }
      ctx.stroke();
      for (let i = 0; i < 8; i++) {
        const q = clamp((e - 0.4 - i * 0.12) / 2.2), a = -Math.PI * (0.08 + i * 0.12), r = q * Math.hypot(W, H) * 0.7;
        if (q < 1) {
          ctx.save();
          ctx.translate(W * 0.62 + Math.cos(a) * r, H * 0.42 + Math.sin(a) * r * 0.8);
          ctx.scale(W < H ? 44 : 60, W < H ? 44 : 60);
          T.shard(ctx, 0, 0, 0.36, now);
          ctx.restore();
        }
      }
    }
    if (s.love) for (let i = 0; i < 14; i++) {
      const q = (now * 0.11 + i * 0.618) % 1;
      ctx.globalAlpha = Math.sin(q * Math.PI) * 0.85;
      ctx.fillStyle = ["#ff8fb0", "#ffd36b", "#fff"][i % 3];
      heart(ctx, W * ((i * 0.37 + 0.05) % 1) + Math.sin(now + i) * 14, H * (0.72 - q * 0.62), 6 + i % 4 * 2);
    }
    ctx.globalAlpha = 1;
  }, photo2 = function(i) {
    const a = ANILAR.dunyalar[i];
    if (a.foto) {
      const im = new Image();
      im.src = a.foto;
      im.alt = a.baslik;
      return im;
    }
    return picture2(i, 520, ["sit", "hug", "sit", "hug", "sit", "dance", "sleep", "hug"][i]);
  }, fillPol2 = function(p, i) {
    const a = ANILAR.dunyalar[i];
    p.querySelector(".ph").replaceChildren(photo2(i));
    p.querySelector("h2").textContent = a.baslik;
    p.querySelector("p").textContent = a.not;
  }, memory2 = function(i, then) {
    fillPol2($("card").querySelector(".pol"), i);
    P.clear("w" + i);
    show("card");
    Sound.sfx("page");
    cardDone = then;
  }, startLevel2 = function(i, elle) {
    fade(() => load2(i, false, elle ? 0 : void 0));
  }, load2 = function(i, again, quiet) {
    const def = LEVELS[i], L = E.parse(def), w = def.world, s = E.init(L);
    if (!again || !G || G.w !== w) P.clear("w" + w);
    cut = null;
    mode = "play";
    G = { i, L, w, th: WORLDS[w].theme, s, shown: E.clone(s), q: [], cur: null, hist: [], who: 0, pend: null, anim: {}, parts: [], face: [1, 1], act: [null, null], ph: [0, 0], cam: null, pan: [0, 0], t0: now, state: "talk", say: null, sayI: 0, dots: 0, reach: null, fx: [], rot: s.p.map((p) => p[2]), scale: [1, 1], hintT: null, noT: [-9, -9], last: lvOf(w).at(-1) === i };
    G.face[1] = s.p[1][0] <= s.p[0][0] ? 1 : -1;
    G.face[0] = 1;
    G.who = duo() ? Birlikte.rol : 0;
    const ort = duo() && quiet !== 0 && !quiet && Birlikte.durum;
    if (ort && ort.i === i && !again && fits(ort.s) && !E.won(L, ort.s)) {
      G.s = E.clone(ort.s);
      snap2();
    } else if (!quiet) Birlikte.yolla(i, E.clone(s));
    layout2();
    show("hud");
    Sound.music(w);
    $("say").hidden = true;
    $("lvName").textContent = def.name;
    $("tip").textContent = def.tip;
    $("tip").classList.add("off");
    portraits();
    mark();
    if (!again) {
      const first = lvOf(w)[0] === i, b = $("banner");
      b.hidden = true;
      if (first) {
        b.children[0].textContent = WORLDS[w].place;
        b.children[1].textContent = WORLDS[w].name;
        void b.offsetWidth;
        b.hidden = false;
        G.state = "intro";
        const g = G;
        setTimeout(() => {
          b.hidden = true;
          if (G === g && g.state === "intro") talk2();
        }, calm ? 1200 : 2500);
      } else {
        G.state = "intro";
        const g = G;
        setTimeout(() => G === g && g.state === "intro" && talk2(), 500);
      }
    } else ready2();
  }, layout2 = function() {
    const tall = H > W, L = G.L;
    G.z = clamp(tall ? Math.min(W / 8.4, H / 10) : Math.min(H / 8.2, W / 12, (H * 0.8 - 30) / (L.H - 1)), 28, 96);
    G.floor = H * (tall ? 0.735 : 0.8) - (tall ? 0 : 6);
    G.terr = T.paint(L, G.w, G.th, G.z, D);
    if (G.cam) G.cam = null;
  }, talk2 = function() {
    if (!G) return;
    G.state = "talk";
    G.sayI = -1;
    nextSay2();
  }, nextSay2 = function() {
    G.sayI++;
    const l = G.L.def.say[G.sayI];
    if (!l) {
      $("say").hidden = true;
      G.say = null;
      ready2();
      return;
    }
    speak2(l[0] === "F" ? 1 : 0, l[1], 0);
  }, speak2 = function(who, text, secs) {
    G.say = { who, until: secs ? now + secs : 0 };
    const b = $("say");
    b.className = who ? "F" : "R";
    b.children[0].textContent = NAME[who];
    b.children[1].textContent = text;
    b.hidden = false;
    Sound.sfx("bubble", { who });
  }, ready2 = function() {
    G.state = "play";
    if (!save.help) help(true);
    G.reach = null;
    G.dots = now + 4;
    const t = $("tip");
    t.classList.remove("off");
    const g = G;
    setTimeout(() => G === g && t.classList.add("off"), 9e3);
  }, run2 = function(ms, quiet) {
    if (!ms.length) return false;
    let s = G.s;
    const q = [], did = [];
    for (const m of ms) {
      const r = E.step(G.L, s, m.who, m);
      if (!r) break;
      did.push({ who: m.who, type: m.type, dx: m.dx, k: m.k || 1, h: m.h || 0 });
      r.frames.forEach((f, i) => q.push(i ? f : __spreadProps(__spreadValues({}, f), { m, first: 1 })));
      s = r.s;
    }
    if (!q.length) return false;
    G.hist.push(E.clone(G.s));
    G.s = s;
    if (!quiet) Birlikte.yolla(G.i, E.clone(s), did);
    G.q.push(...q);
    G.reach = null;
    G.hintT = null;
    G.pan = [0, 0];
    if (G.say && G.state === "play") {
      G.say = null;
      $("say").hidden = true;
    }
    return true;
  }, sw2 = function(who) {
    if (G.who === who) {
      return;
    }
    if (duo()) {
      Birlikte.op();
      kiss2(1 - who);
      return;
    }
    G.who = who;
    G.reach = null;
    G.dots = now + 3;
    G.pan = [0, 0];
    Sound.sfx("switch", { who });
    mark();
    G.hop = [who, now];
  }, kiss2 = function(from) {
    if (!G) return;
    const a = G.shown.p[from], b = G.shown.p[1 - from];
    Sound.sfx("heart", { who: from });
    for (let i = 0; i < 9; i++) G.parts.push({ x: a[0] + 0.5, y: a[1] + 0.2, vx: (b[0] - a[0]) / 1.1 + (Math.random() - 0.5) * 0.5, vy: (b[1] - a[1]) / 1.1 - 0.6 - Math.random() * 0.4, t: now + i * 0.05, d: 1.15, s: 0.1 + Math.random() * 0.07, c: ["#ff7f9f", "#ffc2d2", "#fff"][i % 3], h: 1 });
  }, nope2 = function(txt) {
    const w = G.who;
    G.noT[w] = now;
    G.dots = now + 3;
    Sound.sfx("no", { who: w });
    if (txt) speak2(w, txt, 2.2);
  }, tap2 = function(px, py) {
    if (G.state === "talk") {
      nextSay2();
      return;
    }
    if (G.state !== "play") return;
    if (busy()) {
      G.pend = [px, py];
      return;
    }
    const fx = (px - W / 2) / G.z + G.cam[0], fy = (py - G.floor) / G.z + G.cam[1], cx = Math.floor(fx), cy = Math.floor(fy), s = G.s, me = s.p[G.who], ot = s.p[1 - G.who];
    G.fx.push({ x: fx, y: fy, t: now });
    const near = (p, m) => {
      const oy = p[2] > 0 ? p[1] + 1 : p[1], mid = oy - p[2] * 0.55;
      return Math.abs(fx - p[0] - 0.5) < 0.62 && Math.abs(fy - mid) < m;
    };
    const meet = E.tile(G.L, ot[0], ot[1]) === "G" && reach().has(ot[0] + "," + ot[1]);
    if (near(ot, 0.52) && !meet && !(ot[0] === me[0] && ot[1] === me[1])) {
      sw2(1 - G.who);
      return;
    }
    const cr = E.crateAt(s, cx, cy);
    if (cr >= 0 && G.who === 1) {
      if (me[0] === cx && me[1] === cy - 1) {
        nope2("Üstünde dururken itemem ki!");
        return;
      }
      const R2 = reach(), c = [-1, 1].map((d) => {
        const n = R2.get(cx - d + "," + cy);
        return n && n.s.c[cr] + "" === s.c[cr] + "" && n.s.p[1][2] === 1 && E.step(G.L, n.s, 1, { type: "push", dx: d }) ? { d, ms: E.unroll(n.path) } : null;
      }).filter(Boolean).sort((a, b) => a.ms.length - b.ms.length)[0];
      if (c) run2([...c.ms.map((m) => __spreadValues({ who: 1 }, m)), { who: 1, type: "push", dx: c.d }]);
      else nope2("Bunu bu taraftan itemiyorum.");
      return;
    }
    if (near(me, 0.5)) {
      G.love = now;
      Sound.sfx("heart", { who: G.who });
      burst2(me[0] + 0.5, me[1] + 0.2, 5);
      return;
    }
    const R = reach();
    let best = null, bd = 1e9;
    const test = (x, y, d) => {
      const n = R.get(x + "," + y);
      if (n && d < bd) {
        bd = d;
        best = n;
      }
    };
    test(cx, cy, 0);
    if (!best) for (let y = cy + 1; y < G.L.H; y++) {
      if (E.solid(G.L, s, cx, y, 2)) break;
      test(cx, y, 0.5 + (y - cy) * 0.1);
    }
    if (!best) for (const k of R.keys()) {
      const [x, y] = k.split(",").map(Number), d = Math.hypot(x + 0.5 - fx, (y + 0.5 - fy) * 0.9);
      if (d < 1.35) test(x, y, 1 + d);
    }
    if (!best) {
      nope2(NOPE[(now * 7 | 0) % 3]);
      return;
    }
    const ms = E.unroll(best.path);
    if (ms.length) {
      Sound.sfx("tap");
      run2(ms.map((m) => __spreadValues({ who: G.who }, m)));
    }
  }, keep2 = function() {
    if (held && G && G.state === "play" && !busy()) key12(held.dx, held.up, true);
  }, key12 = function(dx, up2, again) {
    if (G.state === "talk") {
      nextSay2();
      return;
    }
    if (G.state !== "play" || busy()) return;
    const ms = E.moves(G.L, G.s, G.who).filter((m) => dx ? m.dx === dx : true), pick2 = up2 ? ms.find((m) => m.type === "hop" && m.dx === (dx || G.face[G.who])) || ms.find((m) => m.type === "hop") || ms.find((m) => m.type === "leap" && m.dx === G.face[G.who]) : ms.find((m) => m.type === "walk" && E.step(G.L, G.s, G.who, m)) || ms.find((m) => m.type !== "walk");
    if (up2 && !pick2) {
      G.hop = [G.who, now, 0.6];
      Sound.sfx("hop", { who: G.who });
      return;
    }
    if (!pick2 || !run2([__spreadValues({ who: G.who }, pick2)])) {
      if (dx) G.face[G.who] = dx;
      if (!again) nope2();
      else held = null;
    }
  }, undo2 = function() {
    if (G.state !== "play" || !G.hist.length) return;
    G.q = [];
    G.cur = null;
    G.s = G.hist.pop();
    snap2();
    Birlikte.yolla(G.i, E.clone(G.s));
    Sound.sfx("page");
  }, snap2 = function() {
    G.shown = E.clone(G.s);
    G.rot = G.s.p.map((p) => p[2]);
    G.scale = [1, 1];
    G.act = [null, null];
    G.reach = null;
    G.hintT = null;
    G.pend = null;
    G.dots = now + 2;
    $("undo").classList.remove("call");
  }, burst2 = function(x, y, n, cols = ["#ff7f9f", "#ffc2d2", "#ffd36b"]) {
    for (let i = 0; i < n; i++) G.parts.push({ x, y, vx: (Math.random() - 0.5) * 2.6, vy: -1 - Math.random() * 2, t: now, d: 0.9 + Math.random() * 0.8, s: 0.07 + Math.random() * 0.09, c: cols[i % cols.length], h: 1 });
  }, dust2 = function(x, y, n = 4) {
    for (let i = 0; i < n; i++) G.parts.push({ x: x + (Math.random() - 0.5) * 0.5, y, vx: (Math.random() - 0.5) * 1.6, vy: -0.3 - Math.random() * 0.5, t: now, d: 0.45, s: 0.09, c: "#fff" });
  }, begin2 = function(f) {
    var _a2;
    const a = G.shown, b = f.s, who = (_a2 = f.who) != null ? _a2 : -1;
    let d = f.type ? DUR[f.type] + (f.type === "hop" ? (f.h - 1) * 0.07 : f.type === "leap" ? (f.k - 2) * 0.07 : 0) : f.warp ? 0.42 : f.flip ? 0.3 : f.wind ? 0.12 : f.lift ? 0.15 : f.slide ? 0.085 : 0.085;
    G.cur = { f, a, b, t: 0, d };
    const jel = who >= 0 && f.type === "hop" && E.tile(G.L, a.p[who][0], a.p[who][1] + a.p[who][2]) === "j";
    if (f.type) {
      const dx = b.p[who][0] - a.p[who][0];
      if (f.m && f.m.dx) G.face[who] = f.m.dx;
      else if (dx) G.face[who] = Math.sign(dx);
      G.act[who] = f.type === "push" ? "push" : f.type === "walk" ? "walk" : "hop";
      if (jel) {
        G.jel = [a.p[who][0], now];
        G.cur.d += 0.16;
      }
      Sound.sfx(f.type === "walk" ? "step" : f.type === "push" ? "push" : jel ? "jelly" : "hop", { who });
    }
    if (f.warp) {
      Sound.sfx("warp", { who: f.warp - 1 });
      G.pulse = now;
    }
    if (f.flip) Sound.sfx("flip", { who: f.flip - 1 });
    if (f.slide) Sound.sfx("slide");
    if (f.lift && !G.lifting) Sound.sfx("lift");
    if (f.wind && !G.winding) Sound.sfx("wind");
    G.lifting = f.lift;
    G.winding = f.wind;
    for (const k of [0, 1]) if (!f.type || k !== who) {
      if (f.fall && b.p[k][1] !== a.p[k][1] && !f.lift) G.act[k] = "fall";
    }
  }, finish2 = function() {
    const { f, a, b } = G.cur;
    G.shown = E.clone(b);
    G.cur = null;
    const L = G.L, nx = G.q[0];
    if (f.crateWarp) Sound.sfx("warp");
    for (const k of [0, 1]) {
      const p = b.p[k], grounded = E.supported(L, b, k, p[0], p[1], p[2]);
      if ((G.act[k] === "hop" || G.act[k] === "fall") && grounded) {
        if (E.isWater(L, p[0], p[1])) {
          Sound.sfx("splash");
          for (let i = 0; i < 6; i++) G.parts.push({ x: p[0] + 0.5, y: p[1] + 0.3, vx: (Math.random() - 0.5) * 3, vy: -1.5 - Math.random() * 1.5, t: now, d: 0.6, s: 0.07, c: "#fff", g: 6 });
        } else {
          Sound.sfx("land", { who: k });
          if (p[2] > 0) dust2(p[0] + 0.5, p[1] + 0.95);
          G.sq = G.sq || [];
          G.sq[k] = now;
        }
      }
      if (!nx || nx.first || !nx.fall) {
        if (!nx || !nx.type || nx.who !== k || nx.type !== "walk") G.act[k] = null;
      }
      G.rot[k] = p[2];
      G.scale[k] = 1;
    }
    a.c.forEach((c, i) => {
      if (c[1] < b.c[i][1] && (E.solid(L, b, b.c[i][0], b.c[i][1] + 1, 3) || E.isWater(L, b.c[i][0], b.c[i][1]))) Sound.sfx(E.isWater(L, b.c[i][0], b.c[i][1]) ? "splash" : "land", { who: 1 });
    });
    for (const c of [1, 2, 3]) {
      const p = E.active(L, a, c), q = E.active(L, b, c);
      if (p !== q) {
        if (q) Sound.sfx("plate");
        Sound.sfx(q ? "gateOpen" : "gateClose");
      }
    }
    if (!busy()) settled2();
  }, settled2 = function() {
    G.act = [null, null];
    G.lifting = G.winding = 0;
    if (E.won(G.L, G.s)) {
      win();
      return;
    }
    if (G.pend) {
      const p = G.pend;
      G.pend = null;
      tap2(...p);
    } else if (G.jump) {
      G.jump = 0;
      key12(0, 1);
    } else keep2();
  }, tick2 = function(dt) {
    let left = dt;
    while (G && left > 0 && (G.cur || G.q.length)) {
      if (!G.cur) begin2(G.q.shift());
      const u = Math.min(left, G.cur.d - G.cur.t);
      G.cur.t += u;
      left -= u;
      if (G.cur.t >= G.cur.d - 1e-6) finish2();
      else break;
    }
  }, pose2 = function() {
    const L = G.L, c = G.cur, ps = G.shown.p.map((p) => [p[0] + 0.5, p[2] > 0 ? p[1] + 1 : p[1], p[2]]), cs = G.shown.c.map((p) => p.slice()), ls = G.shown.l.slice(), sc = [1, 1], rot = G.shown.p.map((p) => p[2]);
    if (c) {
      const k = clamp(c.t / c.d), f = c.f;
      c.b.p.forEach((p, i) => {
        const a = c.a.p[i], y0 = a[2] > 0 ? a[1] + 1 : a[1], y1 = p[2] > 0 ? p[1] + 1 : p[1];
        if (f.warp === i + 1 || f.warp && Math.hypot(p[0] - a[0], p[1] - a[1]) > 1.9) {
          sc[i] = Math.abs(k * 2 - 1);
          ps[i] = k < 0.5 ? [a[0] + 0.5, y0, 1] : [p[0] + 0.5, y1, 1];
          return;
        }
        if (f.flip === i + 1) {
          rot[i] = lerp(a[2], p[2], k);
          ps[i] = [p[0] + 0.5, lerp(y0, y1, k), rot[i]];
          if (Math.abs(rot[i]) < 0.05) rot[i] = 0.05;
          return;
        }
        let x = lerp(a[0], p[0], k) + 0.5, y = lerp(y0, y1, k);
        if (f.type && (f.type === "hop" || f.type === "leap") && (i === f.who || G.shown.p[0][1] === G.shown.p[1][1] - 1 && a[0] === c.a.p[f.who][0] && (p[0] !== a[0] || p[1] !== a[1]))) {
          const up2 = f.type === "hop" ? 0.55 : 0.75;
          y -= a[2] * Math.sin(k * Math.PI) * up2;
          if (f.type === "hop") {
            const kx = clamp((k - 0.15) / 0.85);
            x = lerp(a[0], p[0], kx * kx * (3 - 2 * kx)) + 0.5;
          }
        }
        ps[i] = [x, y, a[2]];
      });
      c.b.c.forEach((p, i) => {
        const a = c.a.c[i];
        if (f.crateWarp === i + 1) {
          cs[i] = k < 0.6 ? [a[0] + (c.f.m ? c.f.m.dx : 0) * k / 0.6, a[1], 1 - k / 0.6 * 0.9] : [p[0], p[1], (k - 0.6) / 0.4];
        } else cs[i] = [lerp(a[0], p[0], k), lerp(a[1], p[1], k)];
      });
      c.b.l.forEach((y, i) => ls[i] = lerp(c.a.l[i], y, k));
    }
    return { ps, cs, ls, sc, rot };
  }, drawPlay2 = function(dt) {
    tick2(Math.min(dt, 0.05));
    if (!G) return;
    const L = G.L, th = G.th, z = G.z, o = pose2(), st = G.cur ? G.cur.b : G.shown;
    let foc = o.ps[G.who].slice();
    if (G.state === "talk" && G.say) foc = o.ps[G.say.who];
    if (G.hintT && now < G.dots) foc = [lerp(foc[0], G.hintT.x + 0.5, 0.5), lerp(foc[1], G.hintT.y + 1, 0.5)];
    if (G.state === "win") {
      foc = goalC();
      foc[1] -= G.last ? 2 : 1;
    }
    if (G.state === "intro" && !calm) {
      const q = clamp((now - G.t0) / 2.2), e = q * q * (3 - 2 * q), g = goalC();
      if (lvOf(G.w)[0] === G.i) foc = [lerp(g[0], foc[0], e), foc[1]];
    }
    const vw = W / z, base = L.H - 1;
    let tx = foc[0] + G.pan[0];
    const pad = 0.7;
    tx = L.W + pad * 2 <= vw ? L.W / 2 : clamp(tx, vw / 2 - pad, L.W + pad - vw / 2);
    const room = (G.floor - (H > W ? H * 0.3 : 30)) / z;
    let ty = base;
    const fy = foc[1] - (H > W ? 1.2 : 0.9);
    if (base - fy > room) ty = fy + room;
    ty = clamp(ty + G.pan[1], Math.min(base, room - 0.5), base);
    if (!G.cam) G.cam = [tx, ty];
    const kk = 1 - Math.exp(-dt * (G.drag ? 30 : 4.5));
    G.cam[0] += (tx - G.cam[0]) * kk;
    G.cam[1] += (ty - G.cam[1]) * kk;
    const v = view(clamp((G.cam[0] - L.W / 2) * 34, -300, 300));
    G.v = v;
    worldPass2(ctx, G.w, "back", v);
    const c = ctx;
    c.save();
    c.translate(W / 2, G.floor);
    c.scale(z, z);
    c.translate(-G.cam[0], -G.cam[1]);
    const each = (set, f) => {
      for (let y = 0; y < L.H; y++) for (let x = 0; x < L.W; x++) if (set.includes(L.t[y][x])) f(x, y, L.t[y][x]);
    };
    T.goal(c, L, now, th, G.last, G.state === "win" && now - G.winT > 0.5);
    L.winds.forEach((w, i) => T.wind(c, w, ease("w" + i, !w.ch || E.active(L, st, w.ch) ? 1 : 0, dt, 5), now));
    L.lifts.forEach((l, i) => T.lift(c, l.x, o.ls[i], l, G.w, now, G.cur && G.cur.a.l[i] !== G.cur.b.l[i]));
    if (L.t.some((r) => r.includes("~"))) T.water(c, L, th, now, false);
    each("j", (x, y) => T.jelly(c, x, y, now, G.jel && G.jel[0] === x ? Math.max(0, 1 - (now - G.jel[1]) * 3) * Math.cos((now - G.jel[1]) * 22) : 0));
    G.terr.draw(c);
    const by = G.cam[1] + (H - G.floor) / z;
    if (by > G.terr.y1 - 1) {
      c.fillStyle = th.soilDark;
      c.fillRect(G.cam[0] - vw, G.terr.y1 - 1, vw * 2, by);
    }
    for (const [a, b] of [[-9, -1], [L.W + 9, 1]]) {
      const sx = (a - G.cam[0]) * z + W / 2;
      if (b < 0 ? sx > 0 : sx < W) {
        c.fillStyle = th.soil;
        c.fillRect(b < 0 ? a - 40 : a - 0.02, L.H - 1, 40, 30);
        c.fillStyle = th.top;
        c.fillRect(b < 0 ? a - 40 : a - 0.02, L.H - 1.05, 40, 0.4);
      }
    }
    for (const k in L.portals) L.portals[k].forEach((p) => {
      var _a2;
      return T.portal(c, p[0], p[1], k, now, Math.max(0, 1 - (now - ((_a2 = G.pulse) != null ? _a2 : -9)) * 1.5));
    });
    each("g", (x, y) => T.gpad(c, x, y, E.solid(L, st, x, y + 1, 3), now));
    each("123", (x, y, q) => T.plate(c, x, y, +q, ease("p" + x + "," + y, E.active(L, { p: st.p.filter((p) => p[0] === x && p[1] === y), c: st.c.filter((p) => p[0] === x && p[1] === y) }, +q) ? 1 : 0, dt, 16), now));
    each("ABC", (x, y, q) => {
      if (L.t[y][x - 1] === q) return;
      let n = 1;
      while (L.t[y][x + n] === q) n++;
      let op = 0;
      for (let i = 0; i < n; i++) if (!E.solid(L, st, x + i, y, 3)) op = 1;
      T.gate(c, x, y, n, q.charCodeAt(0) - 64, ease("g" + x + "," + y, op, dt, 8), now);
    });
    each("abc", (x, y, q) => T.bridge(c, x, y, q.charCodeAt(0) - 96, ease("b" + x + "," + y, E.solid(L, st, x, y, 3) ? 1 : 0, dt, 8 + x * 3 % 5), now));
    o.cs.forEach((p) => {
      var _a2;
      const s = (_a2 = p[2]) != null ? _a2 : 1, wat = E.isWater(L, Math.round(p[0]), Math.round(p[1]));
      c.save();
      if (s !== 1) {
        c.translate(p[0] + 0.5, p[1] + 1);
        c.scale(s, s);
        c.translate(-p[0] - 0.5, -p[1] - 1);
      }
      T.crate(c, p[0], p[1] + (wat ? 0.03 * Math.sin(now * 2) + 0.03 : 0), G.w, wat ? Math.sin(now * 1.7) * 0.025 : 0);
      c.restore();
    });
    if (G.state === "play" && !busy()) {
      const a = clamp((G.dots - now) * 2, 0, 1) * 0.8 + 0.14, me = G.s.p[G.who];
      c.fillStyle = "#fff";
      for (const [k, n] of reach()) {
        const [x, y] = k.split(",").map(Number);
        if (x === me[0] && y === me[1]) continue;
        const g = n.s.p[G.who][2], q = 0.05 + 0.015 * Math.sin(now * 3 + x), onF = G.who === 0 && x === G.s.p[1][0] && y === G.s.p[1][1] - g;
        c.globalAlpha = onF ? 0.95 : a;
        if (onF) {
          c.fillStyle = "#ff7f9f";
          const yy = y + 0.25 + Math.sin(now * 4) * 0.06;
          c.beginPath();
          c.moveTo(x + 0.32, yy);
          c.lineTo(x + 0.68, yy);
          c.lineTo(x + 0.5, yy + 0.22);
          c.fill();
          c.fillStyle = "#fff";
        } else circle(c, x + 0.5, g > 0 ? y + 0.84 : y + 0.16, q);
      }
      c.globalAlpha = 1;
    }
    if (G.hintT && G.state === "play") {
      const h = G.hintT, b = Math.sin(now * 5) * 0.1;
      c.fillStyle = "#fff";
      c.globalAlpha = 0.5;
      circle(c, h.x + 0.5, h.y + 0.5, 0.55 + b * 0.5);
      c.globalAlpha = 1;
      c.fillStyle = "#ffb836";
      if (h.push) {
        c.beginPath();
        const X = h.x + 0.5 + h.push * (0.2 + b), d = h.push;
        c.moveTo(X - d * 0.45, h.y - 0.62);
        c.lineTo(X, h.y - 0.62);
        c.lineTo(X, h.y - 0.8);
        c.lineTo(X + d * 0.4, h.y - 0.5);
        c.lineTo(X, h.y - 0.2);
        c.lineTo(X, h.y - 0.38);
        c.lineTo(X - d * 0.45, h.y - 0.38);
        c.fill();
      } else heart(c, h.x + 0.5, h.y + 0.45 + b, 0.3);
    }
    const wt = G.state === "win" ? now - G.winT : 0;
    if (wt > 0.5) {
      const g = goalC(), k = clamp((wt - 0.5) * 3);
      c.save();
      c.translate(g[0], g[1]);
      c.scale(1, 0.9 + 0.1 * Math.sin(k * Math.PI / 2));
      Art.couple(c, now, wt > 2 && G.i % 2 ? "dance" : "hug", G.w);
      c.restore();
      if (G.last) {
        const q = clamp((wt - 0.6) / 1.5), e = 1 - (1 - q) ** 3;
        T.shard(c, g[0], g[1] - 2.25 - e * 0.55, 0.42 + e * 0.34, now);
      }
      if (Math.random() < dt * 7) burst2(g[0] + (Math.random() - 0.5) * 2, g[1] - 1, 1);
    } else for (const k of [1, 0]) draw12(c, k, o, L);
    if (L.t.some((r) => r.includes("~"))) T.water(c, L, th, now, true);
    G.parts = G.parts.filter((p) => now - p.t < p.d);
    for (const p of G.parts) {
      if (p.t > now) continue;
      const q = (now - p.t) / p.d, e = now - p.t;
      c.globalAlpha = (1 - q) * 0.9;
      c.fillStyle = p.c;
      const x = p.x + p.vx * e * (p.h ? 1 - q * 0.4 : 1), y = p.y + p.vy * e + (p.g || 1) * e * e * 0.5;
      p.h ? heart(c, x, y, p.s) : circle(c, x, y, p.s * (1 - q * 0.5));
    }
    G.fx = G.fx.filter((f) => now - f.t < 0.45);
    for (const f of G.fx) {
      const q = (now - f.t) / 0.45;
      c.globalAlpha = (1 - q) * 0.8;
      c.strokeStyle = "#fff";
      c.lineWidth = 0.06;
      c.beginPath();
      c.arc(f.x, f.y, 0.12 + q * 0.42, 0, TAU);
      c.stroke();
    }
    c.globalAlpha = 1;
    c.restore();
    worldPass2(ctx, G.w, "front", v);
    if (G.state === "play") {
      const p = o.ps[1 - G.who], sx = (p[0] - G.cam[0]) * z + W / 2, sy = (p[1] - 0.6 - G.cam[1]) * z + G.floor;
      if (sx < -8 || sx > W + 8 || sy < 40) {
        const x = clamp(sx, 27, W - 27), y = clamp(sy, 100, H - 130);
        c.fillStyle = "#fff5e8";
        circle(c, x, y, 21);
        c.fillStyle = "#ff6f8f";
        c.save();
        c.translate(x, y);
        const a = Math.atan2(sy - y, sx - x);
        c.rotate(a);
        c.beginPath();
        c.moveTo(27, 0);
        c.lineTo(20, -6);
        c.lineTo(20, 6);
        c.fill();
        c.rotate(-a);
        c.translate(0, 2);
        Art.portrait(c, G.who ? "rabbit" : "fox", 36, now, -1);
        c.restore();
        G.off = [x, y];
      } else G.off = null;
    }
    if (G.say) {
      if (G.say.until && now > G.say.until) {
        G.say = null;
        $("say").hidden = true;
      } else {
        const p = o.ps[G.say.who], b = $("say"), bw = b.offsetWidth, bh = b.offsetHeight, sx = (p[0] - G.cam[0]) * z + W / 2, sy = (p[1] - (p[2] > 0 ? G.say.who ? 1.45 : 1.85 : -0.1) - G.cam[1]) * z + G.floor, x = clamp(sx - bw / 2, 10, W - bw - 10), y = clamp(sy - bh - 8, 68, H - bh - 100);
        b.style.transform = `translate(${x}px,${y}px)`;
        b.style.setProperty("--tx", clamp(sx - x, 22, bw - 22) + "px");
      }
    }
  }, draw12 = function(c, k, o, L) {
    var _a2, _b2;
    const [x, y] = o.ps[k], me = G.shown.p[k], ot = G.shown.p[1 - k], mv = G.act[k], bx = Math.floor(x), by = Math.round(me[2] > 0 ? y - 1 : y);
    let act = mv || "idle", off = 0, sq = 1;
    const wat = k === 1 && E.isWater(L, bx, Math.floor(y - 0.4)) && mv !== "hop";
    const riding = k === 0 && ot[0] === me[0] && ot[1] === me[1] + me[2] && Math.abs(o.ps[0][0] - o.ps[1][0]) < 0.5, fw = E.isWater(L, Math.floor(o.ps[1][0]), Math.floor(o.ps[1][1] - 0.4)) && G.act[1] !== "hop";
    if (wat) {
      act = "swim";
      off = -0.43;
    }
    if (riding && (!mv || mv === "fall")) {
      act = "ride";
      if (fw) off = -0.43;
    }
    const inWind = k === 0 && L.winds.find((w) => w.x === bx && by <= w.y0 && by >= w.y1 && (!w.ch || E.active(L, G.shown, w.ch)));
    if (inWind && !mv) {
      act = "fall";
      off = Math.sin(now * 2.6) * 0.08 - 0.1;
    }
    if (k === 1 && L.t[clamp(by, 0, L.H - 1)][clamp(bx, 0, L.W - 1)] === "t") sq = 0.74;
    const e = now - ((_a2 = (G.sq || [])[k]) != null ? _a2 : -9);
    if (e < 0.22 && !mv) sq *= 1 - Math.sin(e / 0.22 * Math.PI) * 0.16;
    const nt = now - G.noT[k];
    if (nt < 0.7 && !mv) act = "no";
    const hp = G.hop && G.hop[0] === k ? now - G.hop[1] : 9;
    const hd = hp < 9 && G.hop[2] ? 0.4 : 0.28;
    if (hp < hd && !mv && act === "idle") {
      off -= Math.sin(hp / hd * Math.PI) * (G.hop[2] || 0.22);
      if (G.hop[2]) act = "hop";
    }
    const goal = E.tile(L, me[0], me[1]) === "G", close = Math.abs(me[0] - ot[0]) <= 1 && me[1] === ot[1], sleepy = now - ((_b2 = G.lastIn) != null ? _b2 : now) > 25;
    let mood = goal || close ? "love" : "normal";
    if (G.state === "win") act = "cheer";
    else if (goal && !mv && G.who !== k) act = "cheer";
    if (!mv && sleepy && act === "idle") act = close ? "sit" : "sleep";
    if (act === "fall") mood = "normal";
    if (!mv && act === "idle" && ot[0] !== me[0] && (close || G.who !== k)) G.face[k] = Math.sign(ot[0] - me[0]);
    const cur = G.cur && (mv === "hop" || mv === "push") ? G.cur.t / G.cur.d : now * 3 % 1;
    if (mv === "walk") G.ph[k] = now * 3 % 1;
    const nudge = !mv && !G.cur && me[0] === ot[0] && me[1] === ot[1] ? k ? 0.22 : -0.22 : 0, dx = ot[0] - me[0], dy = ot[1] - me[1];
    if (act !== "swim" && !inWind) {
      c.fillStyle = "rgba(40,16,60,.22)";
      if (!mv || mv === "walk" || mv === "push") {
        if (act !== "ride") oval(c, x + nudge, y - o.rot[k] * 0.01, 0.36, 0.07);
      }
    }
    c.save();
    c.translate(x + nudge, y + off * me[2]);
    c.scale(o.sc[k], o.sc[k] * o.rot[k]);
    if (G.who === k && G.state === "play" && !mv && !riding) {
      const b = Math.sin(now * 4) * 0.05;
      c.save();
      c.scale(1, o.rot[k] < 0 ? -1 : 1);
      c.translate(0, (k ? -1.56 : -1.98) * (o.rot[k] < 0 ? -1 : 1) + b);
      c.fillStyle = "#fff";
      heart(c, 0, 0, 0.16);
      c.fillStyle = k ? "#2fc4bd" : "#ff6f8f";
      heart(c, 0, 0, 0.12);
      c.restore();
    }
    Art[k ? "fox" : "rabbit"](c, { t: now + k * 1.7, dir: G.face[k], act, ph: mv === "walk" ? G.ph[k] : cur, sq, lx: clamp(dx / 3, -1, 1) * 0.8, ly: clamp(dy / 3, -1, 1) * 0.7 * me[2], mood, outfit: G.w });
    c.restore();
  }, baslik2 = function() {
    mode = "title";
    G = null;
    cut = null;
    $("say").hidden = true;
    show("title");
    durum2();
    const o = odam(), tek = save.intro ? "Devam et" : "Başla", eski = o && Number.isInteger(Oda.oku().r);
    $("start").textContent = o ? eski ? "Birlikte devam et" : "Birlikte oyna" : tek;
    $("duo").textContent = o ? "Tek başıma oyna" : "İki telefonla oyna";
    $("duo").hidden = !hazir;
    $("start").onclick = o ? birlikte2 : tekBasla;
    $("duo").onclick = o ? tekBasla : birlikte2;
  }, lobi2 = function() {
    const r = Birlikte.rol;
    pick(r);
    $("lobiLink").textContent = tasindi ? "Burada devam et" : "Daveti gönder";
    $("lobiLink").hidden = !(SITE && (tasindi || r >= 0));
    $("lobi").querySelector("h2").textContent = tasindi ? "Oyun başka yerde açık" : r < 0 ? "Sen kimsin?" : NAME[r] + " sensin";
    $("lobi").querySelector(".sec").hidden = tasindi;
    note(tasindi ? "Bu oyunu başka bir sekmede ya da cihazda açtın, orada sürüyor." : r < 0 ? "Karakterini seç. Diğeri sevgilinin olacak." : Birlikte.var ? "Buluştunuz!" : SITE ? "Daveti sevgiline gönder. O açınca oyun kendiliğinden başlar." : "Sevgilin de aynı sayfayı açıp “İki telefonla oyna”ya bassın; gelince oyun kendiliğinden başlayacak.");
  }, birlikte2 = function(e, r) {
    if (e) {
      Sound.unlock();
      Sound.sfx("tap");
    }
    tasindi = false;
    bekleyen = null;
    if (!SITE) {
      mode = "lobi";
      show("lobi");
      yuzler();
      lobi2();
      return;
    }
    Birlikte.basla(r, save.done);
    const d = Birlikte.durum;
    if (Birlikte.rol >= 0 && d) {
      surdur2(d.i, d.s);
      return;
    }
    mode = "lobi";
    show("lobi");
    yuzler();
    lobi2();
  }, surdur2 = function(i, s) {
    const yeni = !bekleyen;
    bekleyen = { i, s };
    if (!yeni) return;
    const go = () => {
      if (!bekleyen || !Birlikte.acik) {
        bekleyen = null;
        return;
      }
      if (fading) {
        setTimeout(go, 60);
        return;
      }
      fade(() => {
        const b = bekleyen;
        bekleyen = null;
        if (!b || !Birlikte.acik) return;
        load2(b.i, false, true);
        if (E.key(G.s) !== E.key(b.s) && fits(b.s)) {
          G.s = E.clone(b.s);
          snap2();
        }
        if (E.won(G.L, G.s)) {
          $("banner").hidden = true;
          settled2();
        }
      });
    };
    go();
  }, durum2 = function() {
    const b = $("durum"), on = duo() && (mode === "play" || mode === "map" || mode === "album"), t = !on ? "" : Birlikte.var ? "var" : "yok";
    if (t === gorunen) return;
    gorunen = t;
    b.hidden = !on;
    b.className = t;
    document.body.classList.toggle("bekler", t === "yok");
    b.textContent = t === "var" ? "Birliktesiniz" : "Sevgilin bekleniyor" + (SITE ? " · Davet et" : "");
  }, frame2 = function(ms) {
    const t = ms / 1e3, dt = Math.min(0.1, t - last || 0.016);
    last = t;
    now += dt;
    if (innerWidth !== W || innerHeight !== H || Math.min(devicePixelRatio || 1, 2) !== D) resize2();
    if (scrollX || scrollY) scrollTo(0, 0);
    if (now > durumBekle) durum2();
    ctx.setTransform(D, 0, 0, D, 0, 0);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
    if (mode === "play" && G) drawPlay2(dt);
    else if (mode === "title" || mode === "cut" || mode === "lobi") drawCut2(dt);
    else if (mode === "map") {
      worldPass2(ctx, 8, "back", view(0, lights() / 8));
      ctx.fillStyle = "rgba(36,20,84,.5)";
      ctx.fillRect(0, 0, W, H);
    }
  }, loop2 = function(ms) {
    try {
      frame2(ms);
    } catch (e) {
      console.error(e);
      cv.width = cv.width;
      if (!hata++) setTimeout(() => {
        hata = 0;
        tazele2();
      }, 500);
    }
    requestAnimationFrame(loop2);
  };
  var resize = resize2, tazele = tazele2, worldPass = worldPass2, picture = picture2, buildMap = buildMap2, goMap = goMap2, playCut = playCut2, nextCut = nextCut2, playEnd = playEnd2, drawCut = drawCut2, photo = photo2, fillPol = fillPol2, memory = memory2, startLevel = startLevel2, load = load2, layout = layout2, talk = talk2, nextSay = nextSay2, speak = speak2, ready = ready2, run = run2, sw = sw2, kiss = kiss2, nope = nope2, tap = tap2, keep = keep2, key1 = key12, undo = undo2, snap = snap2, burst = burst2, dust = dust2, begin = begin2, finish = finish2, settled = settled2, tick = tick2, pose = pose2, drawPlay = drawPlay2, draw1 = draw12, baslik = baslik2, lobi = lobi2, birlikte = birlikte2, surdur = surdur2, durum = durum2, frame = frame2, loop = loop2;
  const E = Engine, { clamp, lerp, TAU, heart, circle, oval } = P, T = Terrain;
  const $ = (id) => document.getElementById(id), cv = $("c"), ctx = cv.getContext("2d");
  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  let W = 0, H = 0, D = 1, now = 0, last = 0;
  const KEY = "tavsan-tilki-1";
  let save = { done: [], intro: 0, end: 0, mute: 0 };
  const temiz = (l) => Array.isArray(l) ? l.filter((x, i) => Number.isInteger(x) && x >= 0 && x < LEVELS.length && l.indexOf(x) === i) : [];
  const okuKayit = (k) => {
    try {
      const o = JSON.parse(localStorage.getItem(k) || "null");
      return o && typeof o === "object" && Array.isArray(o.done) ? __spreadProps(__spreadValues({}, o), { done: temiz(o.done) }) : null;
    } catch (e) {
      return null;
    }
  };
  const birles = () => {
    for (const k of [KEY + "-yedek", KEY]) {
      const o = okuKayit(k);
      if (!o) continue;
      save.done = temiz([...save.done, ...o.done]);
      for (const a of ["intro", "end", "help"]) if (o[a]) save[a] = o[a];
    }
  };
  {
    const o = okuKayit(KEY) || okuKayit(KEY + "-yedek");
    if (o) save = Object.assign(save, o);
    birles();
  }
  const store = () => {
    birles();
    const t = JSON.stringify(save);
    for (const k of [KEY, KEY + "-yedek"]) try {
      localStorage.setItem(k, t);
    } catch (e) {
    }
  };
  if (save.done.length) store();
  try {
    (_b = (_a = navigator.storage) == null ? void 0 : _a.persist) == null ? void 0 : _b.call(_a).catch(() => {
    });
  } catch (e) {
  }
  const openAll = () => location.hash === "#hepsi";
  const isDone = (i) => save.done.includes(i);
  const isOpen = (i) => i === 0 || isDone(i) || isDone(i - 1) || openAll();
  const lvOf = (w) => LEVELS.map((l, i) => i).filter((i) => LEVELS[i].world === w);
  const wDone = (w) => lvOf(w).every(isDone);
  const lights = () => [0, 1, 2, 3, 4, 5, 6, 7].filter(wDone).length;
  const HEART = "M12 20.6C5 15.2 2.2 11.8 2.2 8.2 2.2 5.2 4.5 3 7.3 3c1.9 0 3.6 1 4.7 2.7C13.1 4 14.8 3 16.7 3c2.8 0 5.1 2.2 5.1 5.2 0 3.6-2.8 7-9.8 12.4z";
  const svg = (p) => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`, path = (d) => `<path d="${d}"/>`;
  const IC = {
    back: path("M14.5 5 7.5 12l7 7"),
    map: path("M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20zM9 4v13.5M15 6.5V20"),
    on: path("M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"),
    off: path("M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5"),
    hint: path("M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5.9 1 .9 1.6h5.2c0-.6.3-1.1.900-1.6A6 6 0 0 0 12 3z"),
    undo: path("M8 5 4 9l4 4M4 9h10a5.5 5.5 0 0 1 0 11H9"),
    redo: path("M19.5 12a7.5 7.5 0 1 1-2.2-5.3M19.5 3.5v4.2h-4.2"),
    album: path("M4 5h16v14H4zM4 15l4.5-4 4 4 2.5-2 5 4M15.5 9h.01"),
    heart: path(HEART),
    lock: path("M7 10V8a5 5 0 0 1 10 0v2h1a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zm2.5 0h5V8a2.5 2.5 0 0 0-5 0z")
  };
  $("mapBack").innerHTML = $("toMap").innerHTML = $("albumBack").innerHTML = svg(IC.back);
  $("albumBtn").innerHTML = svg(IC.album);
  $("hint").innerHTML = svg(IC.hint);
  $("undo").innerHTML = svg(IC.undo);
  $("redo").innerHTML = svg(IC.redo);
  const muteIcon = () => $("mute").innerHTML = svg(save.mute ? IC.off : IC.on);
  Sound.setMuted(!!save.mute);
  muteIcon();
  const finger = matchMedia("(hover:none)").matches, HELP = $("yardim");
  document.querySelectorAll(".tk").forEach((e) => e.textContent = finger ? "dokun" : "tıkla");
  $("help").innerHTML = svg(path("M9 9.2a3.1 3.1 0 1 1 4.6 2.7c-1 .6-1.6 1.2-1.6 2.4M12 18h.01"));
  const help = (on) => {
    HELP.hidden = !on;
    held = null;
    if (!on && !save.help) {
      save.help = 1;
      store();
    }
  };
  let held = null;
  $("help").onclick = () => {
    Sound.sfx("page");
    help(true);
  };
  $("helpOk").onclick = () => {
    Sound.sfx("tap");
    help(false);
  };
  const NAME = [ANILAR.tavsan, ANILAR.tilki];
  let mode = "title", G = null, cut = null;
  const SCR = ["title", "map", "hud", "story", "card", "album", "letter", "lobi"];
  const show = (...ids) => SCR.forEach((s) => $(s).hidden = !ids.includes(s));
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  let fading = false;
  async function fade(fn) {
    if (fading) return;
    fading = true;
    $("fade").classList.add("on");
    await wait(370);
    try {
      fn();
    } finally {
      await wait(90);
      $("fade").classList.remove("on");
      fading = false;
    }
  }
  addEventListener("resize", resize2);
  let saklandi = 0;
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) saklandi = Date.now();
    else if (saklandi && Date.now() - saklandi > 2e4) tazele2();
  });
  cv.addEventListener("contextrestored", tazele2);
  addEventListener("pageshow", (e) => {
    if (e.persisted) tazele2();
  });
  const view = (cam, lit) => ({ w: W, h: H, dpr: D, X: 500 * W / H, t: now, cam, lit, still: calm });
  const orbs = {};
  $("worlds").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    Sound.sfx("tap");
    if (b.dataset.l !== void 0) startLevel2(+b.dataset.l, true);
    else playEnd2();
  });
  const [PA, TA] = NAME;
  const INTRO = [
    { w: 8, k: "sit", lit: 1, m: 8, s: `Uzak bir tepede, kocaman bir ağacın yanında bir tavşan ile bir tilki yaşardı. ${PA} ile ${TA}.` },
    { w: 8, k: "sleep", lit: 1, s: "Her gece ağaçtaki Kalp Feneri’ni birlikte yakar, onun ışığında uyurlardı." },
    { w: 8, k: "hug", lit: 0, storm: 1, s: "Bir gece fırtına çıktı. Fener kırıldı, ışığı sekiz parça olup dünyanın dört bir yanına saçıldı." },
    { w: 8, k: "back", lit: 0, s: "“Karanlıktan korkuyor musun?” “Sen yanımdayken mi? Hayır.” Ve sabah olmadan yola çıktılar." }
  ];
  const OUTRO = [
    { w: 8, k: "sit", rise: 1, m: 8, out: 8, s: "Sekiz parça ışık, sekiz diyardan sonra eve döndü. Fener yeniden yandı." },
    { w: 8, k: "dance", lit: 1, out: 8, love: 1, s: `O gece hiç uyumadılar. ${TA} yanlış adımlar attı, ${PA} hepsine uydu.` },
    { w: 8, k: "hug", lit: 1, out: 8, love: 1, s: "“En çok hangi dünyayı sevdin?” “Seninle olanı.” “Hepsinde seninleydim.” “Evet. İşte onu.”" },
    { w: 8, k: "back", lit: 1, out: 8, love: 1, s: "Ve ışık bir daha hiç sönmedi." }
  ];
  $("next").onclick = () => cut && nextCut2();
  $("letterNext").onclick = goMap2;
  let cardDone = null;
  $("cardNext").onclick = () => {
    const f = cardDone;
    cardDone = null;
    if (f) f();
  };
  $("albumBtn").onclick = () => {
    Sound.sfx("page");
    show("album");
    mode = "album";
    $("pics").innerHTML = ANILAR.dunyalar.map((a, i) => `<div class="pol ${wDone(i) ? "" : "no"}"><div class="ph">${wDone(i) ? "" : svg(IC.heart)}</div><h2></h2><p></p></div>`).join("");
    [...$("pics").children].forEach((p, i) => {
      if (wDone(i)) setTimeout(() => fillPol2(p, i), i * 30);
      else {
        p.querySelector("h2").textContent = ANILAR.dunyalar[i].baslik;
        p.querySelector("p").textContent = "Bu anı daha yaşanmadı.";
      }
    });
  };
  $("albumBack").onclick = () => {
    Sound.sfx("page");
    mode = "map";
    show("map");
  };
  const portraits = () => [["wR", "rabbit", 0], ["wF", "fox", 1]].forEach(([id, who]) => {
    const c = $(id).firstElementChild.getContext("2d");
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, 160, 160);
    c.translate(80, 84);
    Art.portrait(c, who, 136, 1.2, -1);
  });
  const mark = () => {
    $("wR").classList.toggle("on", G.who === 0);
    $("wF").classList.toggle("on", G.who === 1);
  };
  const duo = () => Birlikte.rol >= 0;
  const busy = () => G.q.length || G.cur;
  const NOPE = ["Oraya buradan gidemem.", "Yardımın lazım!", "Orası bana biraz uzak."];
  const reach = () => G.reach || (G.reach = E.reach(G.L, G.s, G.who));
  $("undo").onclick = undo2;
  $("redo").onclick = () => {
    if (G && G.state === "play") {
      Sound.sfx("page");
      load2(G.i, true);
    }
  };
  $("wR").onclick = () => G.state === "talk" ? nextSay2() : sw2(0);
  $("wF").onclick = () => G.state === "talk" ? nextSay2() : sw2(1);
  $("toMap").onclick = () => {
    Sound.sfx("page");
    goMap2();
  };
  $("mute").onclick = () => {
    save.mute = save.mute ? 0 : 1;
    Sound.setMuted(!!save.mute);
    store();
    muteIcon();
  };
  $("mapBack").onclick = () => fade(() => {
    Birlikte.bitir();
    baslik2();
  });
  $("hint").onclick = () => {
    if (!G || G.state !== "play" || busy() || G.think) return;
    const g = G, sv = E.solver(G.L, G.s), k = E.key(G.s);
    G.think = 1;
    Sound.sfx("tap");
    const go = () => {
      const r = sv.run(700);
      if (G !== g) return;
      if (r === void 0) {
        setTimeout(go, 0);
        return;
      }
      g.think = 0;
      if (E.key(g.s) !== k) return;
      if (!r) {
        speak2(G.who, "Burada sıkıştık. Bir adım geri alalım.", 4);
        $("undo").classList.add("call");
        return;
      }
      if (!r.length) return;
      const who = r[0].who;
      if (!duo()) sw2(who);
      let s = G.s, n = 0;
      if (r[0].type === "push") {
        const p = s.p[1];
        G.hintT = { x: p[0] + r[0].dx, y: p[1], push: r[0].dx };
      } else {
        for (const m of r) {
          if (m.who !== who || m.type === "push") break;
          s = E.step(G.L, s, who, m).s;
          n++;
        }
        G.hintT = { x: s.p[who][0], y: s.p[who][1] };
      }
      G.dots = now + 3;
      speak2(who, G.hintT.push ? "Şu sandığı itsem…" : "Şuraya gitsem…", 3);
    };
    go();
  };
  const DUR = { walk: 0.17, hop: 0.36, leap: 0.4, push: 0.3 };
  async function win() {
    const g = G;
    g.state = "win";
    g.winT = now;
    g.pend = null;
    g.hintT = null;
    $("tip").classList.add("off");
    $("say").hidden = true;
    g.say = null;
    if (!save.done.includes(g.i)) save.done.push(g.i);
    store();
    Birlikte.biten(save.done);
    await wait(450);
    if (G !== g) return;
    Sound.sfx("win");
    const c = goalC();
    burst2(c[0], c[1] - 1, 26);
    if (g.last) setTimeout(() => G === g && Sound.sfx("light"), 900);
    await wait(g.last ? 3600 : 2700);
    if (G !== g) return;
    const n = g.i + 1;
    if (!g.last) {
      startLevel2(n);
      return;
    }
    memory2(g.w, () => {
      if (n < LEVELS.length) startLevel2(n);
      else playEnd2();
    });
  }
  const goalC = () => {
    const g = G.L.goals, x = g.map((a) => a[0]);
    return [(Math.min(...x) + Math.max(...x) + 1) / 2, g[0][1] + 1];
  };
  const ease = (id, to, dt, sp = 9) => {
    var _a2;
    const v = (_a2 = G.anim[id]) != null ? _a2 : to;
    return G.anim[id] = Math.abs(to - v) < 4e-3 ? to : v + (to - v) * Math.min(1, dt * sp);
  };
  let dn = null;
  cv.addEventListener("pointerdown", (e) => {
    Sound.unlock();
    if (mode !== "play" || !G) return;
    dn = { x: e.clientX, y: e.clientY, p: G.pan.slice(), m: 0 };
    G.lastIn = now;
    try {
      cv.setPointerCapture(e.pointerId);
    } catch (_) {
    }
  });
  cv.addEventListener("pointermove", (e) => {
    if (!dn || !G) return;
    const dx = e.clientX - dn.x, dy = e.clientY - dn.y;
    if (!dn.m && Math.hypot(dx, dy) > 12) dn.m = 1;
    if (dn.m) {
      G.drag = 1;
      const l = G.L.W;
      G.pan = [clamp(dn.p[0] - dx / G.z, -l, l), clamp(dn.p[1] - dy / G.z, -8, 8)];
    }
  });
  const up = (e) => {
    if (!dn) return;
    const d = dn;
    dn = null;
    if (!G) return;
    G.drag = 0;
    if (e.type === "pointerup" && !d.m) {
      if (G.off && Math.hypot(e.clientX - G.off[0], e.clientY - G.off[1]) < 24) sw2(1 - G.who);
      else tap2(e.clientX, e.clientY);
    }
  };
  cv.addEventListener("pointerup", up);
  cv.addEventListener("pointercancel", up);
  document.addEventListener("gesturestart", (e) => e.preventDefault());
  addEventListener("keydown", (e) => {
    var _a2, _b2, _c2;
    if (!HELP.hidden) {
      if (["Enter", " ", "Escape"].includes(e.key)) {
        e.preventDefault();
        help(false);
      }
      return;
    }
    if (e.key === "Enter" && ((_a2 = document.activeElement) == null ? void 0 : _a2.tagName) === "BUTTON") return;
    if (mode === "cut" && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      if (!$("story").hidden && !e.repeat) nextCut2();
      return;
    }
    if (mode !== "play" || !G || e.ctrlKey || e.metaKey || e.altKey) return;
    G.lastIn = now;
    const k = e.code;
    const act = { ArrowLeft: [-1], KeyA: [-1], ArrowRight: [1], KeyD: [1], ArrowUp: [0, 1], KeyW: [0, 1], Space: [0, 1] }[k];
    if (!act && !["Tab", "KeyE", "KeyQ", "KeyZ", "Backspace", "KeyR", "KeyH", "Enter"].includes(k)) return;
    e.preventDefault();
    (_c2 = (_b2 = document.activeElement) == null ? void 0 : _b2.blur) == null ? void 0 : _c2.call(_b2);
    if (e.repeat) return;
    if (G.state === "talk") {
      nextSay2();
      return;
    }
    if (act) {
      if (act[1]) {
        if (busy()) G.jump = 1;
        else key12(0, 1);
      } else {
        held = { dx: act[0], k };
        if (!busy()) key12(act[0]);
      }
    } else if (k === "KeyZ" || k === "Backspace") undo2();
    else if (k === "KeyR") $("redo").click();
    else if (k === "KeyH") $("hint").click();
    else if (k !== "Enter") sw2(1 - G.who);
  });
  addEventListener("keyup", (e) => {
    if (held && held.k === e.code) held = null;
  });
  addEventListener("blur", () => {
    held = null;
  });
  const tekBasla = () => {
    Sound.unlock();
    Sound.sfx("tap");
    if (!save.intro) fade(() => playCut2(INTRO, () => {
      save.intro = 1;
      store();
      startLevel2(0);
    }));
    else goMap2();
  };
  addEventListener("hashchange", () => mode === "map" && buildMap2());
  const note = (t) => $("lobiNot").textContent = t, pick = (r) => {
    $("dR").classList.toggle("on", r === 0);
    $("dF").classList.toggle("on", r === 1);
  };
  const SITE = !((_c = window.claude) == null ? void 0 : _c.use);
  const fits = (s) => s.c.length === G.L.crates0.length && s.l.length === G.L.lifts.length && s.p.every((p) => p[0] < G.L.W && p[1] < G.L.H);
  const ilk = () => Math.max(0, LEVELS.findIndex((l, i) => isOpen(i) && !isDone(i)));
  let hazir = false, bekleyen = null, tasindi = false;
  const odam = () => hazir && SITE && !!Oda.kod;
  const yuzler = () => [["dR", "rabbit"], ["dF", "fox"]].forEach(([id, w]) => {
    const c = $(id).firstElementChild.getContext("2d");
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, 240, 240);
    c.translate(120, 126);
    Art.portrait(c, w, 200, 1.2, -1, "happy");
  });
  const secim = (k) => {
    if (tasindi) return;
    Sound.sfx("switch", { who: k });
    if (Birlikte.acik) Birlikte.sec(k);
    else Birlikte.basla(k, save.done);
    lobi2();
  };
  $("dR").onclick = () => secim(0);
  $("dF").onclick = () => secim(1);
  let gorunen = "";
  async function davetEt(sonra) {
    const url = Oda.link;
    try {
      if (navigator.share && finger) {
        await navigator.share({ title: "Tavşan ile Tilki", url });
        return;
      }
    } catch (e) {
      if (e.name === "AbortError") return;
    }
    try {
      await navigator.clipboard.writeText(url);
      sonra("Davet kopyalandı. Sevgiline yapıştırıp gönder.");
    } catch (e) {
      sonra(url);
    }
  }
  $("durum").onclick = () => {
    if (SITE && !Birlikte.var) davetEt((t) => {
      $("durum").textContent = t;
      gorunen = "-";
      durumBekle = now + 4;
    });
  };
  let durumBekle = 0;
  $("lobiLink").onclick = () => {
    if (tasindi) birlikte2(true);
    else davetEt(note);
  };
  Birlikte.on({
    yer(r) {
      Birlikte.sec(r);
      if (mode === "lobi") lobi2();
    },
    rol(r) {
      if (mode === "lobi") lobi2();
      if (G) {
        G.who = r;
        G.reach = null;
        mark();
      }
    },
    baskaYerde() {
      Birlikte.bitir();
      tasindi = true;
      bekleyen = null;
      mode = "lobi";
      G = null;
      cut = null;
      $("say").hidden = true;
      $("banner").hidden = true;
      show("lobi");
      durum2();
      yuzler();
      lobi2();
    },
    geldi(rol, d) {
      Sound.sfx("win");
      if (mode === "play" && G) {
        speak2(1 - Birlikte.rol, "Geldim!", 3);
        if (G.state === "intro" || G.state === "talk") {
          $("banner").hidden = true;
          ready2();
        }
        return;
      }
      if (mode !== "lobi") return;
      lobi2();
      if (Birlikte.rol !== 0) return;
      const o = d.length ? Math.max(0, LEVELS.findIndex((l, i) => !d.includes(i))) : 0, b = ilk();
      const bas = () => {
        if (mode !== "lobi" || Birlikte.rol !== 0 || Birlikte.durum || !Birlikte.var) return;
        if (fading) {
          setTimeout(bas, 100);
          return;
        }
        startLevel2(Math.abs(o - b) <= 2 ? Math.max(o, b) : Math.min(o, b));
      };
      setTimeout(bas, 1100);
    },
    gitti() {
      if (mode === "lobi") lobi2();
    },
    koptu() {
      Birlikte.bitir();
      if (mode === "lobi") {
        lobi2();
        note("Bağlantı kurulamadı. Tek telefonda da birlikte oynayabilirsiniz.");
      }
    },
    opucuk() {
      if (mode === "play") kiss2(1 - Birlikte.rol);
    },
    ilerleme(l) {
      const y = l.filter((i) => !save.done.includes(i));
      if (!y.length) return;
      save.done.push(...y);
      store();
      Birlikte.biten(save.done);
      if (mode === "map") buildMap2();
    },
    hamle({ i, s, m, tie }) {
      if (!LEVELS[i]) return;
      const same = !bekleyen && mode === "play" && G && G.i === i;
      if (!same) {
        surdur2(i, s);
        return;
      }
      if (!fits(s) || E.key(G.s) === E.key(s)) return;
      if (G.state === "intro" || G.state === "talk") {
        $("say").hidden = true;
        $("banner").hidden = true;
        G.say = null;
        ready2();
      }
      if (G.state !== "play") return;
      if (m && run2(m, true) && E.key(G.s) === E.key(s)) return;
      G.q = [];
      G.cur = null;
      G.s = s;
      snap2();
      if (tie) run2(tie.filter((t) => t.who === Birlikte.rol));
      if (!busy() && E.won(G.L, G.s)) settled2();
    }
  });
  Birlikte.ready().then((ok) => {
    hazir = ok;
    if (mode !== "title") return;
    baslik2();
    if (ok && SITE && Oda.acikMi() && Oda.kod) birlikte2();
  });
  $("lobiBack").onclick = () => {
    Birlikte.bitir();
    baslik2();
  };
  let hata = 0;
  resize2();
  baslik2();
  requestAnimationFrame(loop2);
  const hot = (_d = window.claude) == null ? void 0 : _d.hot;
  (_e = hot == null ? void 0 : hot.snapshot) == null ? void 0 : _e.call(hot, () => ({ i: mode === "play" && G ? G.i : -1 }));
  (_f = hot == null ? void 0 : hot.ready) == null ? void 0 : _f.call(hot, (d) => {
    if (d && d.i >= 0) load2(d.i, true);
  });
  window.OYUN = { get G() {
    return G;
  }, load: load2, run: run2, busy, tap: tap2, sw: sw2, ready: ready2, get mode() {
    return mode;
  }, playEnd: playEnd2, playCut: playCut2, INTRO, memory: memory2, save, buildMap: buildMap2, goMap: goMap2, screen: (x, y) => [(x - G.cam[0]) * G.z + W / 2, (y - G.cam[1]) * G.z + G.floor] };
}
