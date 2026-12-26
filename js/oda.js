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
  const ON = "tavsan-tilki-", HARF = "ABCDEFGHJKMNPRSTUVYZ23456789", DESEN = /^#oda-([A-Z0-9]{6,12})$/, K = "tavsan-tilki-oda", SUS = 14e3;
  const AKTARMA = window.ODA_AKTARMA || ["wss://broker.emqx.io:8084/mqtt", "wss://broker.hivemq.com:8884/mqtt"];
  const oku = (d, k) => {
    try {
      return d().getItem(k) || "";
    } catch (e) {
      return "";
    }
  }, yaz = (d, k, v) => {
    try {
      v ? d().setItem(k, v) : d().removeItem(k);
    } catch (e) {
    }
  };
  const L = () => localStorage, S = () => sessionStorage;
  const uret = (n) => Array.from(crypto.getRandomValues(new Uint8Array(n)), (x) => HARF[x % HARF.length]).join("");
  const davet = () => (DESEN.exec(location.hash) || [])[1] || "";
  let cihaz = oku(L, K + "-cihaz");
  if (!cihaz) yaz(L, K + "-cihaz", cihaz = uret(10));
  if (!oku(L, K) && !davet() && /^[A-Z0-9]{6}$/.test(oku(S, "oda"))) yaz(L, K, oku(S, "oda"));
  let code = "", me = "", mine = {}, q = 0, hear = null, clock = 0, sent = 0, peers = /* @__PURE__ */ new Map(), sonFire = "";
  const yay = () => {
    if (!me) return;
    sent = Date.now();
    const o = { v: 2, id: me, q: ++q, p: mine };
    dogrudan.yolla(o);
    aktarma.yolla(o);
  };
  const fire = (zorla) => {
    if (!hear) return;
    const l = [{ peer: me, kind: "viewer", sameTab: true, presence: mine }, ...[...peers].map(([peer, x]) => ({ peer, kind: "viewer", sameTab: false, presence: x.p }))];
    const g = JSON.stringify(l);
    if (g === sonFire && !zorla) return;
    sonFire = g;
    hear({ peers: l });
  };
  function al(o) {
    if (!me || !o || o.v !== 2 || typeof o.id !== "string" || o.id.length > 40 || o.id === me || !Number.isInteger(o.q) || !o.p || typeof o.p !== "object") return;
    const x = peers.get(o.id);
    if (x && o.q <= x.q) return;
    if (!x && peers.size > 7) return;
    peers.set(o.id, { q: o.q, p: o.p, t: Date.now() });
    if (!x || Date.now() - sent > 2500) yay();
    fire();
  }
  function nabiz() {
    const t = Date.now();
    let d = 0;
    for (const [k, x] of peers) if (t - x.t > SUS) {
      peers.delete(k);
      d = 1;
    }
    if (d) fire();
    if (t - sent > 3500) yay();
    dogrudan.bak(t);
    aktarma.bak(t);
  }
  const dogrudan = /* @__PURE__ */ (() => {
    let peer = null, yer = 0, cs = /* @__PURE__ */ new Set(), sonAra = 0, bekle = 0, lib = 0, tur = 0;
    const id = (k) => ON + code + "-" + "ab"[k];
    function bag(c) {
      const x = { c, t: Date.now(), t0: Date.now() };
      cs.add(x);
      const bit = () => cs.delete(x);
      c.on("open", () => {
        x.t = Date.now();
        try {
          c.send({ v: 2, id: me, q: ++q, p: mine });
        } catch (e) {
        }
      });
      c.on("data", (d) => {
        if (!cs.has(x)) return;
        x.t = Date.now();
        al(d);
      });
      c.on("close", bit);
      c.on("error", bit);
    }
    function ac() {
      const t = tur, p = peer = new window.Peer(id(yer), Object.assign({ debug: 0 }, window.ODA_SUNUCU));
      p.on("open", () => {
        sonAra = 0;
      });
      p.on("connection", (c) => {
        if (p === peer) bag(c);
      });
      p.on("error", (e) => {
        if (p !== peer || t !== tur || e.type === "peer-unavailable") return;
        if (e.type === "unavailable-id") yer = 1 - yer;
        kapat(e.type === "unavailable-id" ? 500 : 4e3);
      });
    }
    function kapat(ms) {
      const p = peer;
      peer = null;
      for (const x of cs) try {
        x.c.close();
      } catch (e) {
      }
      cs = /* @__PURE__ */ new Set();
      try {
        p && p.destroy();
      } catch (e) {
      }
      bekle = Date.now() + ms;
    }
    return {
      bak(t) {
        if (typeof RTCPeerConnection === "undefined") return;
        if (!window.Peer) {
          if (lib < t) {
            lib = t + 15e3;
            const s = document.createElement("script");
            s.src = "js/peerjs.min.js";
            document.head.append(s);
          }
          return;
        }
        for (const x of [...cs]) if (t - (x.c.open ? x.t : x.t0) > SUS) {
          cs.delete(x);
          try {
            x.c.close();
          } catch (e) {
          }
        }
        if (!peer) {
          if (t > bekle) ac();
          return;
        }
        if (peer.disconnected && !peer.destroyed) {
          if (t > bekle) {
            bekle = t + 4e3;
            try {
              peer.reconnect();
            } catch (e) {
              kapat(1e3);
            }
          }
          return;
        }
        if (peer.open && ![...cs].some((x) => x.c.open) && t - sonAra > 5e3) {
          sonAra = t;
          const c = peer.connect(id(1 - yer), { reliable: true, serialization: "json" });
          if (c) bag(c);
        }
      },
      yolla(o) {
        for (const x of cs) if (x.c.open) try {
          x.c.send(o);
        } catch (e) {
        }
      },
      get acik() {
        return [...cs].some((x) => x.c.open);
      },
      yenile() {
        tur++;
        kapat(0);
      },
      dur() {
        tur++;
        kapat(0);
      }
    };
  })();
  const aktarma = (() => {
    let hat = [], konu = "", anahtar = null, tur = 0;
    const te = new TextEncoder(), td = new TextDecoder();
    const str = (s) => {
      const b = te.encode(s);
      return [b.length >> 8, b.length & 255, ...b];
    };
    const paket = (tip, b) => {
      const u = [];
      let n = b.length;
      do {
        let x = n % 128;
        n = n / 128 | 0;
        if (n) x |= 128;
        u.push(x);
      } while (n);
      return new Uint8Array([tip, ...u, ...b]);
    };
    async function hazirla() {
      const t = ++tur;
      konu = "";
      anahtar = null;
      if (!window.crypto || !crypto.subtle) return;
      const h = async (s) => new Uint8Array(await crypto.subtle.digest("SHA-256", te.encode(ON + s + code)));
      const a = await h("konu:"), k = await crypto.subtle.importKey("raw", await h("anahtar:"), "AES-GCM", false, ["encrypt", "decrypt"]);
      if (t !== tur) return;
      konu = "tt2/" + [...a.slice(0, 16)].map((x) => x.toString(16).padStart(2, "0")).join("");
      anahtar = k;
      hat = AKTARMA.map((url) => ({ url, ws: null, acik: 0, t: 0, son: 0, ara: 0, geri: 1e3, buf: new Uint8Array(0) }));
      hat.forEach(ac);
    }
    function ac(h) {
      let ws;
      h.t = Date.now();
      h.acik = 0;
      h.buf = new Uint8Array(0);
      try {
        ws = h.ws = new WebSocket(h.url, "mqtt");
      } catch (e) {
        h.ws = null;
        return;
      }
      ws.binaryType = "arraybuffer";
      ws.onopen = () => {
        if (ws === h.ws) ws.send(paket(16, [...str("MQTT"), 4, 2, 0, 60, ...str("tt" + uret(14))]));
      };
      ws.onclose = () => {
        if (ws === h.ws) {
          h.ws = null;
          h.acik = 0;
          h.ara = Date.now() + h.geri;
          h.geri = Math.min(h.geri * 2, 2e4);
        }
      };
      ws.onmessage = (e) => {
        if (ws !== h.ws) return;
        h.t = Date.now();
        const y = new Uint8Array(e.data), b = new Uint8Array(h.buf.length + y.length);
        b.set(h.buf);
        b.set(y, h.buf.length);
        h.buf = b;
        if (b.length > 65536) {
          ws.close();
          return;
        }
        coz(h);
      };
    }
    function coz(h) {
      for (; ; ) {
        const b = h.buf;
        let n = 0, c = 1, i = 1;
        if (b.length < 2) return;
        for (; ; ) {
          if (i >= b.length) return;
          n += (b[i] & 127) * c;
          c *= 128;
          if (!(b[i++] & 128)) break;
          if (i > 4) {
            h.ws.close();
            return;
          }
        }
        if (b.length < i + n) return;
        const g = b.slice(i, i + n), tip = b[0] >> 4;
        h.buf = b.slice(i + n);
        if (tip === 2) {
          if (g[1]) {
            h.ws.close();
            return;
          }
          h.ws.send(paket(130, [0, 1, ...str(konu), 0]));
        } else if (tip === 9) {
          h.acik = 1;
          h.geri = 1e3;
          yay();
        } else if (tip === 3) {
          const k = (g[0] << 8 | g[1]) + 2;
          ac2(g.slice(k + (b[0] & 6 ? 2 : 0)));
        }
      }
    }
    async function ac2(g) {
      const t = tur;
      if (g.length < 30) return;
      try {
        const d = await crypto.subtle.decrypt({ name: "AES-GCM", iv: g.slice(0, 12) }, anahtar, g.slice(12));
        if (t === tur) al(JSON.parse(td.decode(d)));
      } catch (e) {
      }
    }
    return {
      hazirla,
      async yolla(o) {
        if (!anahtar || !hat.some((h) => h.acik)) return;
        const t = tur, iv = crypto.getRandomValues(new Uint8Array(12));
        try {
          const s = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, anahtar, te.encode(JSON.stringify(o))));
          if (t !== tur) return;
          const p = paket(48, [...str(konu), ...iv, ...s]);
          for (const h of hat) if (h.acik && h.ws && h.ws.readyState === 1) h.ws.send(p);
        } catch (e) {
        }
      },
      bak(t) {
        for (const h of hat) {
          if (!h.ws) {
            if (t > h.ara) ac(h);
          } else if (h.acik ? t - h.t > 45e3 : t - h.t > 12e3) {
            const w = h.ws;
            w.onclose();
            try {
              w.close();
            } catch (e) {
            }
          } else if (h.acik && t - h.son > 15e3) {
            h.son = t;
            try {
              h.ws.send(paket(192, []));
            } catch (e) {
            }
          }
        }
      },
      get acik() {
        return hat.some((h) => h.acik);
      },
      dur() {
        tur++;
        const l = hat;
        hat = [];
        anahtar = null;
        for (const h of l) {
          const w = h.ws;
          h.ws = null;
          try {
            w && w.close();
          } catch (e) {
          }
        }
      }
    };
  })();
  let gizli = 0;
  const uyan = () => {
    if (!me) return;
    dogrudan.yenile();
    aktarma.dur();
    aktarma.hazirla();
    nabiz();
  };
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) gizli = Date.now();
    else if (me) {
      if (gizli && Date.now() - gizli > 8e3) uyan();
      else {
        yay();
        nabiz();
      }
      gizli = 0;
    }
  });
  addEventListener("pageshow", (e) => {
    if (e.persisted) uyan();
  });
  addEventListener("online", uyan);
  addEventListener("storage", (e) => {
    if (e.key === K + "-oturum" && me && e.newValue && e.newValue !== me) window.Birlikte.cekil();
  });
  const odaKey = (c) => K + "-" + c;
  return {
    davet,
    get kod() {
      return davet() || (/^[A-Z0-9]{6,12}$/.test(oku(L, K)) ? oku(L, K) : "");
    },
    cihaz,
    get link() {
      return code ? location.href.split("#")[0] + "#oda-" + code : "";
    },
    get yol() {
      return dogrudan.acik ? "doğrudan" : aktarma.acik ? "aktarma" : "";
    },
    /* bu cihazda saklanan oda bilgisi: rol, son durum, sevgilinin ilerlemesi */
    oku() {
      const c = this.kod;
      if (!c) return {};
      try {
        return JSON.parse(oku(L, odaKey(c)) || "{}") || {};
      } catch (e) {
        return {};
      }
    },
    yaz(o) {
      if (code) yaz(L, odaKey(code), JSON.stringify(o));
    },
    acikMi: () => oku(S, K + "-acik") === "1",
    acik(v) {
      yaz(S, K + "-acik", v ? "1" : "");
    },
    presence(patch) {
      mine = __spreadValues({}, mine);
      for (const k in patch) patch[k] === null ? delete mine[k] : mine[k] = patch[k];
      if (me) {
        yay();
        setTimeout(fire, 0);
      }
      return Promise.resolve();
    },
    onPeers(h) {
      hear = h;
      code = this.kod || uret(10);
      yaz(L, K, code);
      if (davet() !== code && location.hash !== "#hepsi") try {
        history.replaceState(null, "", "#oda-" + code);
      } catch (e) {
      }
      me = cihaz + "." + uret(6);
      q = 0;
      peers = /* @__PURE__ */ new Map();
      sonFire = "";
      yaz(L, K + "-oturum", me);
      aktarma.hazirla();
      clearInterval(clock);
      clock = setInterval(nabiz, 1e3);
      nabiz();
      return () => {
        if (hear !== h) return;
        hear = null;
        me = "";
        clearInterval(clock);
        dogrudan.dur();
        aktarma.dur();
        peers = /* @__PURE__ */ new Map();
      };
    }
  };
})();
