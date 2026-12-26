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
window.Birlikte = /* @__PURE__ */ (() => {
  let room = null, off = null, acik = false, role = -1, mate = null, n = 0, me = {}, ev = {}, seenK = null, sig = "", yedek = [], enSon = 0;
  const num = (v, a, b) => Number.isInteger(v) && v >= a && v <= b;
  const okState = (s) => s && Array.isArray(s.p) && s.p.length === 2 && s.p.every((p) => Array.isArray(p) && num(p[0], 0, 40) && num(p[1], 0, 40) && (p[2] === 1 || p[2] === -1)) && Array.isArray(s.c) && s.c.length < 9 && s.c.every((c) => Array.isArray(c) && num(c[0], 0, 40) && num(c[1], 0, 40)) && Array.isArray(s.l) && s.l.length < 9 && s.l.every((l) => num(l, 0, 40));
  const okMove = (m) => m && num(m.who, 0, 1) && ["walk", "hop", "leap", "push"].includes(m.type) && num(m.dx, -1, 1) && (m.k === void 0 || num(m.k, 1, 4)) && (m.h === void 0 || num(m.h, 0, 6));
  const liste = (l) => Array.isArray(l) ? [...new Set(l.filter((x) => num(x, 0, 23)))].sort((a, b) => a - b) : [];
  const site = () => room && room === window.Oda;
  async function ready() {
    var _a, _b, _c;
    if (room) return true;
    if (!((_a = window.claude) == null ? void 0 : _a.use)) {
      room = /^https?:/.test(location.protocol) && window.Oda || null;
      return !!room;
    }
    try {
      room = await ((_c = (_b = window.claude) == null ? void 0 : _b.use) == null ? void 0 : _c.call(_b, "room")) || null;
    } catch (e) {
      room = null;
    }
    return !!room;
  }
  const sakla = () => {
    if (site() && role >= 0) room.yaz({ r: role, n, i: me.i, s: me.s || null, o: yedek });
  };
  const put = (patch) => {
    Object.assign(me, patch);
    sakla();
    room == null ? void 0 : room.presence(patch).catch(() => {
    });
  };
  const cihazOf = (id) => String(id).split(".")[0];
  function change({ peers }) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _i;
    if (!acik) return;
    const ben = ((_a = peers.find((p) => p.sameTab)) == null ? void 0 : _a.peer) || "";
    const hep = peers.filter((p) => p.kind === "viewer" && !p.sameTab && p.presence.oyun === 1 && num(p.presence.r, 0, 1)).sort((a, b) => (b.presence.t || 0) - (a.presence.t || 0) || (a.peer < b.peer ? -1 : 1));
    for (const p of hep) if (num(p.presence.t, 0, 1e14)) enSon = Math.max(enSon, p.presence.t);
    if (role < 0) {
      const r = new Set(hep.map((p) => p.presence.r));
      if (r.size === 1) (_b = ev.yer) == null ? void 0 : _b.call(ev, 1 - hep[0].presence.r);
      return;
    }
    const m = hep.find((p) => p.presence.r !== role);
    for (const p of hep) if (p.presence.r === role) {
      const q2 = p.presence, yeni = (q2.t || 0) > me.t || q2.t === me.t && p.peer > ben, benim = site() && cihazOf(p.peer) === cihazOf(ben);
      if (benim || m) {
        if (yeni) {
          (_c = ev.baskaYerde) == null ? void 0 : _c.call(ev);
          return;
        }
      } else if (!yeni) {
        role = 1 - role;
        put({ r: role });
        (_d = ev.rol) == null ? void 0 : _d.call(ev, role);
        return;
      }
    }
    if (!m) {
      if (mate) {
        mate = null;
        seenK = null;
        (_e = ev.gitti) == null ? void 0 : _e.call(ev);
      }
      return;
    }
    const q = m.presence, d = liste(q.d), birle = [.../* @__PURE__ */ new Set([...yedek, ...d])].sort((a, b) => a - b);
    if (birle.length > yedek.length) {
      yedek = birle;
      put({ o: yedek });
    }
    const geri = liste(q.o);
    if (geri.length) (_f = ev.ilerleme) == null ? void 0 : _f.call(ev, geri);
    const geldi = mate !== m.peer;
    if (geldi) {
      mate = m.peer;
      seenK = q.k;
      sig = "";
    }
    if (seenK !== q.k) {
      seenK = q.k;
      (_g = ev.opucuk) == null ? void 0 : _g.call(ev);
    }
    if (num(q.n, 0, 1e9) && num(q.i, 0, 23) && okState(q.s)) {
      const g = q.i + "/" + q.n + "/" + JSON.stringify(q.s);
      if (g !== sig) {
        sig = g;
        if (q.n > n || q.n === n && role === 1) {
          const tie = q.n === n && me.i === q.i && JSON.stringify(me.s) !== JSON.stringify(q.s) ? me.m : null, next = q.n === n + 1;
          n = q.n;
          put({ i: q.i, s: q.s, n, m: null });
          (_h = ev.hamle) == null ? void 0 : _h.call(ev, { i: q.i, s: q.s, m: next && Array.isArray(q.m) && q.m.length < 60 && q.m.every(okMove) ? q.m : null, tie });
        }
      }
    }
    if (geldi) (_i = ev.geldi) == null ? void 0 : _i.call(ev, role, d);
  }
  return {
    ready,
    on: (o) => {
      ev = o;
    },
    get rol() {
      return role;
    },
    get var() {
      return !!mate;
    },
    get acik() {
      return acik;
    },
    get durum() {
      return num(me.i, 0, 23) && okState(me.s) ? { i: me.i, s: me.s, n } : null;
    },
    /* r verilmezse saklanan rolle, o da yoksa rolsüz girer ve boş karakteri bekler */
    basla(r, bitenler) {
      const e = site() ? room.oku() : {}, eski = num(e.r, 0, 1);
      off == null ? void 0 : off();
      off = null;
      role = num(r, 0, 1) ? r : eski ? e.r : -1;
      mate = null;
      sig = "";
      seenK = null;
      yedek = liste(e.o);
      acik = true;
      const d = num(e.n, 0, 1e9) && num(e.i, 0, 23) && okState(e.s);
      n = d ? e.n : 0;
      me = { t: Math.max(Date.now(), enSon + 1), k: 0, d: liste(bitenler), o: yedek, i: d ? e.i : -1, n, s: d ? e.s : null, m: null };
      room.presence(__spreadValues({ oyun: 1, r: role < 0 ? null : role }, me)).catch(() => {
      });
      if (site()) room.acik(true);
      off = room.onPeers(change, () => {
        var _a;
        mate = null;
        (_a = ev.koptu) == null ? void 0 : _a.call(ev);
      });
      sakla();
      return role;
    },
    sec(r) {
      role = r;
      put({ r });
      sig = "";
    },
    bitir() {
      if (!acik) return;
      acik = false;
      off == null ? void 0 : off();
      off = null;
      role = -1;
      mate = null;
      if (site()) room.acik(false);
      room == null ? void 0 : room.presence({ oyun: null, r: null, i: null, n: null, m: null, s: null, k: null, t: null, d: null, o: null }).catch(() => {
      });
    },
    cekil() {
      var _a;
      if (acik) (_a = ev.baskaYerde) == null ? void 0 : _a.call(ev);
    },
    biten(l) {
      if (acik) put({ d: liste(l) });
    },
    yolla(i, s, m) {
      if (role < 0) return;
      n++;
      put({ i, n, s, m: m || null });
    },
    op() {
      put({ k: (me.k || 0) + 1 });
    }
  };
})();
