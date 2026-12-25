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
window.Oda = (() => {
  const ON = "tavsan-tilki-", HARF = "ABCDEFGHJKMNPRSTUVYZ23456789";
  let peer = null, conn = null, code = "", host = false, mine = {}, mate = null, hear = null, fail = null, seen = 0, clock = 0, retry = 0;
  const me = "ben-" + Math.random().toString(36).slice(2);
  const davet = () => (/^#oda-([A-Z0-9]{6})$/.exec(location.hash) || [])[1] || "";
  const kayit = (v) => {
    try {
      if (v) sessionStorage.setItem("oda", v);
      return sessionStorage.getItem("oda") || "";
    } catch (e) {
      return "";
    }
  };
  const lib = () => window.Peer ? Promise.resolve() : new Promise((ok, no) => {
    const s = document.createElement("script");
    s.src = "js/peerjs.min.js";
    s.onload = ok;
    s.onerror = no;
    document.head.append(s);
  });
  const fire = () => hear == null ? void 0 : hear({ peers: [{ peer: me, kind: "viewer", sameTab: true, presence: mine }, ...mate ? [{ peer: mate.id, kind: "viewer", sameTab: false, presence: mate.p }] : []] });
  const send = (o) => {
    if (conn == null ? void 0 : conn.open) try {
      conn.send(o);
    } catch (e) {
    }
  };
  function lost(c) {
    if (c !== conn) return;
    conn = null;
    if (mate) {
      mate = null;
      fire();
    }
    if (!host) again();
  }
  function again() {
    clearTimeout(retry);
    retry = setTimeout(() => {
      if (peer && !host && !conn) join();
    }, 2e3);
  }
  function wire(c) {
    c.on("open", () => {
      if (conn && conn !== c) conn.close();
      conn = c;
      seen = Date.now();
      send({ id: me, p: mine });
    });
    c.on("data", (d) => {
      if (c !== conn || !d || typeof d !== "object") return;
      seen = Date.now();
      if (typeof d.id === "string" && d.p && typeof d.p === "object") {
        mate = { id: d.id.slice(0, 40), p: d.p };
        fire();
      }
    });
    c.on("close", () => lost(c));
    c.on("error", () => lost(c));
  }
  function join() {
    if (peer.disconnected) {
      if (!peer.destroyed) peer.reconnect();
      again();
      return;
    }
    const c = peer.connect(ON + code, { reliable: true, serialization: "json" });
    if (c) wire(c);
    setTimeout(() => {
      if (!conn) again();
    }, 6e3);
  }
  function start() {
    peer = new window.Peer(host ? ON + code : void 0, window.ODA_SUNUCU || {});
    peer.on("open", () => {
      if (!host && !conn) join();
    });
    peer.on("connection", (c) => {
      if (host) wire(c);
    });
    peer.on("disconnected", () => setTimeout(() => {
      if (peer && !peer.destroyed && peer.disconnected) peer.reconnect();
    }, 1500));
    peer.on("error", (e) => {
      if (e.type === "peer-unavailable") {
        again();
        return;
      }
      if (e.type === "unavailable-id") {
        const p = peer;
        peer = null;
        p.destroy();
        setTimeout(() => {
          if (hear) start();
        }, 2500);
        return;
      }
      if (["network", "server-error", "socket-error", "socket-closed"].includes(e.type)) return;
      fail == null ? void 0 : fail();
    });
    clearInterval(clock);
    clock = setInterval(() => {
      send({ ping: 1 });
      if (conn && Date.now() - seen > 12e3) {
        const c = conn;
        c.close();
        lost(c);
      }
    }, 3e3);
  }
  return {
    davet,
    benimMi: () => davet() === kayit(),
    get link() {
      return host && code ? location.href.split("#")[0] + "#oda-" + code : "";
    },
    presence(patch) {
      mine = __spreadValues({}, mine);
      for (const k in patch) patch[k] === null ? delete mine[k] : mine[k] = patch[k];
      send({ id: me, p: mine });
      if (hear) setTimeout(fire, 0);
      return Promise.resolve();
    },
    onPeers(h, err) {
      hear = h;
      fail = err;
      const d = davet();
      host = !d || d === kayit();
      code = d || kayit() || Array.from(crypto.getRandomValues(new Uint8Array(6)), (n) => HARF[n % HARF.length]).join("");
      if (host) kayit(code);
      lib().then(() => {
        if (hear === h) start();
      }, () => err == null ? void 0 : err());
      return () => {
        hear = fail = null;
        clearInterval(clock);
        clearTimeout(retry);
        const p = peer;
        peer = conn = mate = null;
        p == null ? void 0 : p.destroy();
      };
    }
  };
})();
