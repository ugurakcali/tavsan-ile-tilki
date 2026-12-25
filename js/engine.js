var __defProp = Object.defineProperty;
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
(function(root) {
  const RAB = 0, FOX = 1;
  const HOP = [2, 1], GAP = [2, 1], JELLY = [5, 3];
  function parse(def) {
    const rows = def.map, H = rows.length, W = Math.max(...rows.map((r) => r.length));
    const L = { W, H, def, t: [], crates0: [], start: [], goals: [], portals: {}, plates: [], lifts: def.lifts || [], winds: def.winds || [] };
    for (let y = 0; y < H; y++) {
      const line = [];
      for (let x = 0; x < W; x++) {
        let c = rows[y][x] || ".";
        if (c === "R") {
          L.start[RAB] = [x, y];
          c = ".";
        } else if (c === "F") {
          L.start[FOX] = [x, y];
          c = ".";
        } else if (c === "O") {
          L.crates0.push([x, y]);
          c = ".";
        } else if (c === "G") L.goals.push([x, y]);
        else if (c === "P" || c === "Q") (L.portals[c] = L.portals[c] || []).push([x, y]);
        else if (c >= "1" && c <= "3") L.plates.push([x, y, +c]);
        line.push(c);
      }
      L.t.push(line);
    }
    return L;
  }
  function init(L) {
    const s = { p: L.start.map((a) => [a[0], a[1], 1]), c: L.crates0.map((a) => [a[0], a[1]]), l: L.lifts.map((l) => l.y0) };
    return settle(L, s, []) || s;
  }
  const clone = (s) => ({ p: s.p.map((a) => a.slice()), c: s.c.map((a) => a.slice()), l: s.l.slice() });
  const key = (s) => s.p.join("|") + "/" + s.c.map((a) => a[0] + "," + a[1]).sort().join("|") + "/" + s.l.join();
  const tile = (L, x, y) => y < 0 || y >= L.H || x < 0 || x >= L.W ? null : L.t[y][x];
  const crateAt = (s, x, y) => s.c.findIndex((c) => c[0] === x && c[1] === y);
  const charAt = (s, x, y) => s.p.findIndex((c) => c[0] === x && c[1] === y);
  function active(L, s, ch) {
    for (const [x, y, c] of L.plates) if (c === ch && (charAt(s, x, y) >= 0 || crateAt(s, x, y) >= 0)) return true;
    return false;
  }
  const occupied = (s, x, y) => charAt(s, x, y) >= 0 || crateAt(s, x, y) >= 0;
  function solid(L, s, x, y, who) {
    const c = tile(L, x, y);
    if (c === null) return who !== 3;
    if (c === "#" || c === "i" || c === "j") return true;
    if (c === "t") return who !== FOX;
    if (c >= "A" && c <= "C") return !active(L, s, c.charCodeAt(0) - 64) && !occupied(s, x, y);
    if (c >= "a" && c <= "c") return active(L, s, c.charCodeAt(0) - 96) && !occupied(s, x, y);
    for (let i = 0; i < L.lifts.length; i++) if (L.lifts[i].x === x && s.l[i] === y) return true;
    return false;
  }
  const free = (L, s, x, y, who) => !solid(L, s, x, y, who) && crateAt(s, x, y) < 0;
  const isWater = (L, x, y) => tile(L, x, y) === "~";
  const windAt = (L, s, x, y) => L.winds.find((w) => w.x === x && y <= w.y0 && y >= w.y1 && (!w.ch || active(L, s, w.ch)));
  function supported(L, s, who, x, y, g) {
    if (who === RAB && windAt(L, s, x, y)) return true;
    const by = y + g;
    if (solid(L, s, x, by, 3)) return true;
    if (crateAt(s, x, by) >= 0) return true;
    if (who === FOX && isWater(L, x, y) && !isWater(L, x, y - 1)) return true;
    if (who === RAB) {
      const f = s.p[FOX];
      if (f[0] === x && f[1] === by && f[2] === g) return true;
    }
    return false;
  }
  function settle(L, s, frames) {
    for (let n = 0; n < 80; n++) {
      let ch = false;
      const flags = {};
      const want = L.lifts.map((l, i) => {
        const on = l.ch ? active(L, s, l.ch) : occupied(s, l.x, s.l[i] - 1);
        return on ? l.y1 : l.y0;
      });
      for (let i = 0; i < L.lifts.length; i++) {
        const l = L.lifts[i], y = s.l[i];
        if (want[i] < y) {
          let top = y - 1;
          const cs = [], ps = [];
          for (; ; ) {
            const a = crateAt(s, l.x, top);
            let hit = false;
            if (a >= 0) {
              cs.push(a);
              hit = true;
            }
            s.p.forEach((p, k) => {
              if (p[0] === l.x && p[1] === top && p[2] === 1) {
                ps.push(k);
                hit = true;
              }
            });
            if (!hit) break;
            top--;
          }
          if ((cs.length || ps.length) && solid(L, s, l.x, top, 2)) continue;
          s.l[i]--;
          cs.forEach((a) => s.c[a][1]--);
          ps.forEach((k) => s.p[k][1]--);
          ch = true;
          flags.lift = 1;
        } else if (want[i] > y && !occupied(s, l.x, y + 1)) {
          s.l[i]++;
          ch = true;
          flags.lift = 1;
        }
      }
      s.c.map((c, i) => i).sort((a, b) => s.c[b][1] - s.c[a][1]).forEach((i) => {
        const c = s.c[i], by = c[1] + 1;
        if (solid(L, s, c[0], by, 3) || crateAt(s, c[0], by) >= 0) return;
        if (isWater(L, c[0], c[1])) return;
        if (charAt(s, c[0], by) >= 0) return;
        c[1]++;
        ch = true;
        flags.fall = 1;
      });
      for (const k of [FOX, RAB]) {
        const p = s.p[k];
        const w = k === RAB && windAt(L, s, p[0], p[1]);
        if (w) {
          if (p[1] > w.y1 && free(L, s, p[0], p[1] - 1, k)) {
            p[1]--;
            ch = true;
            flags.wind = 1;
          }
        } else if (!supported(L, s, k, p[0], p[1], p[2])) {
          p[1] += p[2];
          ch = true;
          flags.fall = 1;
          if (p[1] < 0 || p[1] >= L.H) return null;
          if (tile(L, p[0], p[1]) === "g") {
            p[2] *= -1;
            flags.flip = k + 1;
          }
        }
        if (k === RAB && isWater(L, p[0], p[1])) return null;
        if (k === FOX && p[2] < 0 && isWater(L, p[0], p[1])) return null;
      }
      if (s.c.some((c) => c[1] >= L.H - 1 && tile(L, c[0], c[1]) !== "~")) return null;
      if (!ch) return s;
      frames.push(__spreadValues({ s: clone(s) }, flags));
    }
    return null;
  }
  const other = (L, x, y) => {
    const c = tile(L, x, y);
    const a = L.portals[c];
    if (!a) return null;
    return a[0][0] === x && a[0][1] === y ? a[1] : a[0];
  };
  function shiftCrate(L, s, i, dx) {
    const c = s.c[i];
    const ox = c[0], oy = c[1];
    const rider = s.p.map((p, k) => p[0] === ox && p[1] === oy - 1 && p[2] === 1 ? k : -1).filter((k) => k >= 0);
    let nx = ox + dx, ny = oy, warp = false;
    if (!free(L, s, nx, ny, 2) || charAt(s, nx, ny) >= 0) return null;
    const o = other(L, nx, ny);
    if (o) {
      nx = o[0] + dx;
      ny = o[1];
      warp = true;
      if (!free(L, s, nx, ny, 2) || charAt(s, nx, ny) >= 0) return null;
    }
    c[0] = nx;
    c[1] = ny;
    if (!warp) rider.forEach((k) => {
      if (free(L, s, nx, oy - 1, k)) s.p[k][0] = nx;
    });
    return { warp };
  }
  function step(L, s0, who, m) {
    const s = clone(s0), frames = [], p = s.p[who], x = p[0], y = p[1], g = p[2];
    let tx = x + m.dx * (m.k || 1), ty = y - g * (m.h || 0);
    let ridden = null;
    if (who === FOX) {
      const r = s.p[RAB];
      if (r[0] === x && r[1] === y - g && r[2] === g) ridden = r;
    }
    if (m.type === "push") {
      const i = crateAt(s, x + m.dx, y);
      if (i < 0) return null;
      const r = shiftCrate(L, s, i, m.dx);
      if (!r) return null;
      p[0] = tx;
      if (ridden && free(L, s, tx, ridden[1], RAB)) ridden[0] = tx;
      const o = other(L, tx, ty);
      let w = 0;
      if (o) {
        p[0] = o[0];
        p[1] = o[1];
        w = 1;
      }
      frames.push({ s: clone(s), type: "push", who, crateWarp: r.warp ? i + 1 : 0, warp: w ? who + 1 : 0 });
      let c = s.c[i];
      while (!r.warp && tile(L, c[0], c[1] + 1) === "i") {
        if (!shiftCrate(L, s, i, m.dx)) break;
        c = s.c[i];
        frames.push({ s: clone(s), slide: 1 });
        if (!solid(L, s, c[0], c[1] + 1, 3) && crateAt(s, c[0], c[1] + 1) < 0) break;
      }
    } else {
      p[0] = tx;
      p[1] = ty;
      if (ridden && free(L, s, tx, ty - g, RAB)) {
        ridden[0] = tx;
        ridden[1] = ty - g;
      }
      const fr = { s: clone(s), type: m.type, who, h: m.h || 0, k: m.k || 1 };
      const o = other(L, tx, ty);
      if (o) {
        frames.push(fr);
        const rid = ridden && ridden[0] === tx && ridden[1] === ty - g;
        p[0] = o[0];
        p[1] = o[1];
        if (rid && free(L, s, o[0], o[1] - g, RAB)) {
          ridden[0] = o[0];
          ridden[1] = o[1] - g;
        }
        frames.push({ s: clone(s), warp: who + 1 });
      } else {
        if (tile(L, tx, ty) === "g") {
          frames.push(fr);
          p[2] *= -1;
          frames.push({ s: clone(s), flip: who + 1 });
        } else frames.push(fr);
      }
    }
    const e = settle(L, s, frames);
    return e ? { s: e, frames } : null;
  }
  function moves(L, s, who) {
    const out = [], [x, y, g] = s.p[who];
    const swim = who === FOX && isWater(L, x, y);
    const base = tile(L, x, y + g);
    const maxH = base === "j" ? JELLY[who] : HOP[who];
    const ok = (a, b) => free(L, s, a, b, who);
    const sup = (a, b) => supported(L, s, who, a, b, g);
    for (const dx of [1, -1]) {
      if (ok(x + dx, y)) out.push({ type: "walk", dx });
      else if (who === FOX && g === 1 && crateAt(s, x + dx, y) >= 0) out.push({ type: "push", dx });
      for (let h = 1; h <= maxH; h++) {
        if (!ok(x, y - g * h)) break;
        if (ok(x + dx, y - g * h) && sup(x + dx, y - g * h) && !ok(x + dx, y - g * (h - 1)) || who === RAB && h === 1 && s.p[1][0] === x + dx && s.p[1][1] === y && s.p[1][2] === g && ok(x + dx, y - g)) out.push({ type: "hop", dx, h });
      }
      if (swim || !ok(x, y - g)) continue;
      for (let k = 2; k <= GAP[who] + 1; k++) {
        const mx = x + dx * (k - 1), mt = tile(L, mx, y);
        if (!ok(mx, y) || !ok(mx, y - g) || mt === "P" || mt === "Q") break;
        if (k === 2 && sup(mx, y) && !isWater(L, mx, y) && mt !== "g") break;
        const lx = x + dx * k;
        if (ok(lx, y)) {
          let d = 0;
          while (d < 2 && !sup(lx, y + g * d) && ok(lx, y + g * (d + 1))) d++;
          if (sup(lx, y + g * d) && !(who === RAB && isWater(L, lx, y + g * d))) out.push({ type: "leap", dx, k });
        } else if (who === RAB && k === 2 && ok(lx, y - g) && sup(lx, y - g)) out.push({ type: "leap", dx, k, h: 1 });
      }
    }
    if (who === RAB) {
      const f = s.p[FOX];
      if (f[0] === x && f[1] === y && f[2] === g && ok(x, y - g)) out.push({ type: "hop", dx: 0, h: 1 });
    }
    return out;
  }
  const won = (L, s) => s.p.every((p) => tile(L, p[0], p[1]) === "G");
  function reach(L, s, who, limit = 2500) {
    const seen = /* @__PURE__ */ new Map([[key(s), 1]]), cells = /* @__PURE__ */ new Map();
    const q = [{ s, path: null }];
    cells.set(s.p[who][0] + "," + s.p[who][1], { path: null, s, n: 0 });
    for (let i = 0; i < q.length && i < limit; i++) {
      const cur = q[i];
      for (const m of moves(L, cur.s, who)) {
        if (m.type === "push") continue;
        const r = step(L, cur.s, who, m);
        if (!r) continue;
        const k = key(r.s);
        if (seen.has(k)) continue;
        seen.set(k, 1);
        const node = { s: r.s, path: { m, prev: cur.path } };
        q.push(node);
        const ck = r.s.p[who][0] + "," + r.s.p[who][1];
        if (!cells.has(ck)) cells.set(ck, { path: node.path, s: r.s });
      }
    }
    return cells;
  }
  const unroll = (p) => {
    const a = [];
    while (p) {
      a.push(p.m);
      p = p.prev;
    }
    return a.reverse();
  };
  function solver(L, s0, max = 4e5) {
    const seen = /* @__PURE__ */ new Set([key(s0)]), q = [{ s: s0, m: null, prev: null }];
    let i = 0;
    return {
      get size() {
        return seen.size;
      },
      run(n) {
        const end = i + n;
        for (; i < q.length && i < end; i++) {
          const cur = q[i];
          if (won(L, cur.s)) {
            const a = [];
            let c = cur;
            while (c.prev) {
              a.push(c.m);
              c = c.prev;
            }
            return a.reverse();
          }
          for (const who of [0, 1]) for (const m of moves(L, cur.s, who)) {
            const r = step(L, cur.s, who, m);
            if (!r) continue;
            const k = key(r.s);
            if (seen.has(k)) continue;
            seen.add(k);
            q.push({ s: r.s, m: __spreadValues({ who }, m), prev: cur });
          }
        }
        return i >= q.length || seen.size > max ? null : void 0;
      }
    };
  }
  root.Engine = { RAB, FOX, parse, init, clone, key, step, moves, won, reach, unroll, solver, active, solid, free, supported, tile, isWater, windAt, crateAt };
})(typeof window === "undefined" ? globalThis : window);
