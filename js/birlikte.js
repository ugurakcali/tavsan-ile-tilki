window.Birlikte = /* @__PURE__ */ (() => {
  let room = null, off = null, role = -1, mate = null, n = 0, me = {}, ev = {}, seenK = null, sig = "";
  const num = (v, a, b) => Number.isInteger(v) && v >= a && v <= b;
  const okState = (s) => s && Array.isArray(s.p) && s.p.length === 2 && s.p.every((p) => Array.isArray(p) && num(p[0], 0, 40) && num(p[1], 0, 40) && (p[2] === 1 || p[2] === -1)) && Array.isArray(s.c) && s.c.length < 9 && s.c.every((c) => Array.isArray(c) && num(c[0], 0, 40) && num(c[1], 0, 40)) && Array.isArray(s.l) && s.l.length < 9 && s.l.every((l) => num(l, 0, 40));
  const okMove = (m) => m && num(m.who, 0, 1) && ["walk", "hop", "leap", "push"].includes(m.type) && num(m.dx, -1, 1) && (m.k === void 0 || num(m.k, 1, 4)) && (m.h === void 0 || num(m.h, 0, 6));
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
  const put = (patch) => {
    Object.assign(me, patch);
    room == null ? void 0 : room.presence(patch).catch(() => {
    });
  };
  function change({ peers }) {
    var _a, _b, _c, _d, _e, _f;
    const ot = peers.filter((p) => p.kind === "viewer" && !p.sameTab && p.presence.oyun === 1 && num(p.presence.r, 0, 1));
    if (role < 0) return;
    const m = mate && ot.find((p) => p.peer === mate) || ot[0];
    if (!m) {
      if (mate) {
        mate = null;
        seenK = null;
        (_a = ev.gitti) == null ? void 0 : _a.call(ev);
      }
      return;
    }
    const q = m.presence;
    if (q.r === role) {
      const mine = ((_b = peers.find((p) => p.sameTab)) == null ? void 0 : _b.peer) || "";
      if ((q.t || 0) < me.t || q.t === me.t && m.peer < mine) {
        role = 1 - role;
        put({ r: role });
        (_c = ev.rol) == null ? void 0 : _c.call(ev, role);
      }
      return;
    }
    if (mate !== m.peer) {
      mate = m.peer;
      seenK = q.k;
      sig = "";
      (_d = ev.geldi) == null ? void 0 : _d.call(ev, role);
    }
    if (seenK !== q.k) {
      seenK = q.k;
      (_e = ev.opucuk) == null ? void 0 : _e.call(ev);
    }
    if (!num(q.n, 0, 1e9) || !num(q.i, -1, 99) || q.i < 0 || !okState(q.s)) return;
    const g = q.i + "/" + q.n + "/" + JSON.stringify(q.s);
    if (g === sig) return;
    if (q.n > n || q.n === n && role === 1) {
      sig = g;
      const tie = q.n === n && me.i === q.i && JSON.stringify(me.s) !== JSON.stringify(q.s) ? me.m : null, next = q.n === n + 1;
      n = q.n;
      (_f = ev.hamle) == null ? void 0 : _f.call(ev, { i: q.i, s: q.s, m: next && Array.isArray(q.m) && q.m.length < 60 && q.m.every(okMove) ? q.m : null, tie });
    }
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
    basla(r) {
      role = r;
      n = 0;
      mate = null;
      sig = "";
      me = {};
      put({ oyun: 1, r, t: Date.now(), i: -1, n: 0, k: 0 });
      off == null ? void 0 : off();
      off = room.onPeers(change, () => {
        var _a;
        mate = null;
        (_a = ev.koptu) == null ? void 0 : _a.call(ev);
      });
    },
    bitir() {
      off == null ? void 0 : off();
      off = null;
      role = -1;
      mate = null;
      room == null ? void 0 : room.presence({ oyun: null, r: null, i: null, n: null, m: null, s: null, k: null, t: null }).catch(() => {
      });
    },
    yolla(i, s, m) {
      if (role < 0) return;
      n++;
      put({ i, n, s, m: m || null });
    },
    esitle(i, s) {
      if (role >= 0) put({ i, n, s, m: null });
    },
    op() {
      put({ k: (me.k || 0) + 1 });
    }
  };
})();
