(function() {
  "use strict";
  var AC = window.AudioContext || window.webkitAudioContext;
  var nop = function() {
  };
  var MAJ = [0, 2, 4, 5, 7, 9, 11], LID = [0, 2, 4, 6, 7, 9, 11], MIN = [0, 2, 3, 5, 7, 8, 10], HMIN = [0, 2, 3, 5, 7, 8, 11], HICAZ = [0, 1, 4, 5, 7, 8, 10], INSEN = [0, 1, 5, 7, 8];
  var TEMA = "4 9:1.5 8:.5 7|5 7:1.5 6:.5 4|3 5:1.5 4:.5 2|1:3 r|4 9:1.5 8:.5 7|5 7:1.5 8:.5 9|10:1.5 9:.5 8 6|7:4";
  var T = [
    {
      // 0 Orman
      ad: "orman",
      bpm: 84,
      vur: 4,
      ton: 65,
      dizi: MAJ,
      yanki: 0.34,
      vol: 1.12,
      s: {
        A: { m: TEMA, c: "0|3/4|3/0|4|0|5|3/4|0" },
        C: { m: "2:1.5 3:.5 4:2|5:1.5 4:.5 2:2|3 5 7:1.5 6:.5|8:3 r|9:1.5 8:.5 7:2|5 7 9:2|8:1.5 7:.5 6 4|7:4", c: "0|5|3|4|0|5|1/4|0" },
        D: { m: "9 7:.5 9:.5 12:2|11:1.5 9:.5 6:2|10 9:.5 8:.5 7:2|9:3 r|9 7:.5 9:.5 12:2|13:1.5 11:.5 9:2|10:1.5 8:.5 5 8|6 8 11:2", c: "5|2|3|0|5|2|1|4" }
      },
      form: [["A", "kutu", { q: 1 }], ["C", "flut"], ["A", "kutu", { h: "flut" }], ["D", "flut", { h: "kutu" }]],
      acc: { i: "kutu", adim: 0.5, pat: [0, 2, 3, 2, 1, 2, 3, 2], o: -1, v: 0.3 },
      bas: [[0, 0, 2], [2, 2, 1.8]],
      pad: 0.5,
      sus: { i: "kutu", p: 0.16, o: 1, v: 0.2 }
    },
    {
      // 1 Kapadokya
      ad: "kapadokya",
      bpm: 112,
      vur: 4,
      ton: 62,
      dizi: HICAZ,
      yanki: 0.2,
      vol: 1.1,
      s: {
        A: { m: "4 9:1.5 8:.5 7|5 7:1.5 6:.5 4|3 5:1.5 4:.5 3|3 1 0:2|4 9:1.5 8:.5 7|5 7:1.5 8:.5 9|10 8:.5 9:.5 8 6|7:3 r", c: "0|3/0|3|1/0|0|3/0|1/6|0" },
        C: { m: "0:.5 2:.5 3:.5 4:.5 4 4|5:.5 4:.5 3:.5 4:.5 2:2|3:.5 4:.5 5:.5 7:.5 5 3|4:.5 3:.5 2:.5 3:.5 4:2|7:.5 5:.5 7:.5 5:.5 3:2|8:.5 6:.5 8:.5 6:.5 3:2|5:.5 4:.5 3:.5 5:.5 3 1|0:3 r", c: "0|0|3|0|3|6|1|0" },
        D: { m: "7:1.5 8:.5 7 5|10:1.5 8:.5 7:2|9:1.5 8:.5 7 4|7:.5 6:.5 5:.5 6:.5 4:2|8:1.5 9:.5 10 8|6 8 10:2|8:.5 7:.5 5 3 1|0:2 4 r", c: "3|3|0|0|1|6|1|0" }
      },
      form: [["C", "saz"], ["A", "saz", { h: "ney" }], ["C", "saz", { d: 1 }], ["D", "ney", { h: "saz" }], ["A", "saz", { d: 1, h: "ney" }]],
      acc: { i: "ud", adim: 0.5, pat: [0, -1, 2, 1, -1, 2, 1, 2], o: -1, v: 0.34 },
      bas: [[0, 0, 1], [1.5, 0, 0.5], [2, 2, 1.2]],
      carpma: 1,
      vurma: [[0, "dum", 0.8], [0.5, "tek", 0.45], [1.5, "tek", 0.5], [2, "dum", 0.65], [3, "tek", 0.55], [3.5, "tek", 0.25]]
    },
    {
      // 2 İstanbul akşamı – ağır vals
      ad: "istanbul",
      bpm: 98,
      vur: 3,
      ton: 57,
      dizi: HMIN,
      yanki: 0.3,
      vol: 1.2,
      s: {
        A: { m: "4 9:1.5 8:.5|7:3|5 7:1.5 6:.5|4:3|3 5:1.5 4:.5|2:3|1 3:1.5 2:.5|1:3|4 9:1.5 8:.5|7:3|5 7:1.5 8:.5|9:3|10 9 8|8:1.5 6:.5 8|7:3|7:2 r", c: "0|0|3|4|3|0|1|4|0|0|3|0|3|4|0|0" },
        C: { m: "0 2 4|5:2 3|4:1.5 3:.5 1|2:3|7:2 5|3:1.5 4:.5 5|4:2 6|8:3|9:1.5 8:.5 7|10:2 7|8:1.5 7:.5 6|7:2 4|5 7 10|8:1.5 7:.5 6|7:3|7:2 r", c: "0|3|4|0|5|3|4|4|0|3|4|0|3|4|0|0" },
        D: { m: "9:2 7|5:3|9:1.5 8:.5 7|4:3|10:2 7|5:2 7|8 6 4|6:3|12:2 9|7:3|11:1.5 9:.5 7|9:3|10:1.5 8:.5 5|8 6 4|7:3|7:2 r", c: "5|5|0|0|3|3|4|4|5|5|0|0|1|4|0|0" }
      },
      form: [["A", "klar", { o: 1, q: 1 }], ["C", "akor", { o: 1 }], ["A", "klar", { o: 1, h: "akor" }], ["D", "akor", { h: "klar" }]],
      acc: { i: "gitar", adim: 1, pat: [-1, 12, 12], o: 0, v: 0.3 },
      bas: [[0, 0, 1.6]],
      pad: 0.35,
      sus: { i: "kutu", p: 0.06, o: 2, v: 0.16 }
    },
    {
      // 3 Derin deniz
      ad: "deniz",
      bpm: 66,
      vur: 4,
      ton: 63,
      dizi: MAJ,
      yanki: 0.5,
      vol: 1.1,
      s: {
        A: { m: TEMA, c: "0+|3+/4|3+/0|4|0+|5+|3+/4|0+" },
        C: { m: "4:3 6|7:2 5:2|4:3 2|5:4|9:3 7|6:2 4:2|5:2 7:2|8:3 r", c: "0+|3+|0+|3+|5+|2+|3+|4" },
        D: { m: "9:2 7:2|8:3 6|9:2 6:2|7:4|5 7 9:2|8:2 11:2|9:4|r:4", c: "3+|4|2+|5+|3+|4|0+|0+" }
      },
      form: [["C", "cam", { q: 1 }], ["A", "cam"], ["D", "flut"], ["A", "cam", { h: "flut", d: 1 }]],
      acc: { i: "cam", adim: 1, pat: [0, 2, 3, 1], o: -1, v: 0.22 },
      bas: [[0, 0, 3.8]],
      pad: 1.05,
      sus: { i: "damla", p: 0.26, o: 1, v: 0.34 }
    },
    {
      // 4 Japonya – miyako-bushi (5 ses): tema 3 7 6 5 | 4 5 4 3
      ad: "japonya",
      bpm: 76,
      vur: 4,
      ton: 62,
      dizi: INSEN,
      yanki: 0.36,
      vol: 1.15,
      s: {
        A: { m: "3 7:1.5 6:.5 5|4 5:1.5 4:.5 3|2 4:1.5 3:.5 2|1 2:.5 1:.5 0:2|3 7:1.5 6:.5 5|4 5:1.5 6:.5 7|8:1.5 7:.5 6 4|5:3 r", c: "0,3,5|2,4,5/0,3,5|2,4,5|1,2,4/0,3,5|0,3,5|2,4,5|0,3,5/1,2,4|0,3,5" },
        C: { m: "5:.5 6:.5 5 3:2|4:.5 3:.5 2 3:2|5:.5 6:.5 7 6 5|3:3 r|2:.5 3:.5 4 5:2|7:1.5 6:.5 5 4|3 2:.5 1:.5 2 1|0:3 r", c: "0,3,5|2,4,5/0,3,5|2,4,5|0,3,5|2,4,5|2,4,5|0,3,5/1,2,4|0,3,5" },
        D: { m: "8:2 7:.5 6:.5 5|6:1.5 5:.5 4:2|5:.5 4:.5 3 2 3|5:3 r|7:2 8:.5 7:.5 6|4 6 7:2|8:.5 7:.5 6 5 4|3:3 r", c: "0,3,5/2,4,5|1,2,4|0,3,5|0,3,5|2,4,5/1,2,4|1,2,4|0,3,5/2,4,5|0,3,5" }
      },
      form: [["C", "koto", { o: 1, q: 1 }], ["A", "koto", { o: 1 }], ["D", "ney"], ["A", "koto", { o: 1, h: "ney" }]],
      acc: { i: "koto", adim: 0.5, pat: [0, 1, 2, 4, -1, 2, 1, -1], o: 0, v: 0.3 },
      bas: [[0, 0, 3]],
      pad: 0.4,
      sus: { i: "can", p: 0.05, o: 1, v: 0.2 },
      kaydir: 1
    },
    {
      // 5 Şeker diyarı
      ad: "seker",
      bpm: 126,
      vur: 4,
      ton: 67,
      dizi: MAJ,
      yanki: 0.14,
      vol: 1.5,
      s: {
        A: { m: "4 9:.5 9:.5 8 7|5 7:.5 7:.5 6 4|3 5:.5 5:.5 4 2|1:.5 2:.5 1 4 r|4 9:.5 9:.5 8 7|5 7:.5 7:.5 8 9|10 9:.5 8:.5 6 8|7 7:.5 7:.5 7 r", c: "0|3/4|3/0|4|0|5|3/4|0" },
        C: { m: "0:.5 2:.5 4 2:.5 4:.5 7|5 3:.5 5:.5 7 r|6:.5 4:.5 6:.5 8:.5 11 8|9:.5 7:.5 4 2 r|0:.5 2:.5 4 2:.5 4:.5 7|10 9:.5 8:.5 7 5|8:.5 5:.5 3 6:.5 8:.5 6|7 4 7 r", c: "0|3|4|0|0|3|1/4|0" },
        D: { m: "9 r:.5 9:.5 7 5|6 r:.5 6:.5 4 2|5:.5 7:.5 10 9:.5 8:.5 7|9 7 4 r|12 r:.5 12:.5 9 7|10 r:.5 10:.5 8 5|4:.5 6:.5 8:.5 11:.5 13 11|8 6 4 r", c: "5|2|3|0|5|1|4|4" }
      },
      form: [["C", "oyuncak"], ["A", "oyuncak", { h: "islik" }], ["D", "islik", { h: "oyuncak" }], ["C", "oyuncak", { d: 1 }], ["A", "islik", { d: 1, h: "oyuncak" }]],
      acc: { i: "pizz", adim: 1, pat: [-1, 12, -1, 12], o: 0, v: 0.34 },
      bas: [[0, 0, 0.6], [2, 2, 0.6]],
      vurma: [[1, "fir", 0.3], [2.5, "fir", 0.16], [3, "fir", 0.3], [0, "dum", 0.3]],
      sus: { i: "kutu", p: 0.07, o: 1, v: 0.2 }
    },
    {
      // 6 Kuzey ışıkları
      ad: "kuzey",
      bpm: 72,
      vur: 4,
      ton: 64,
      dizi: MIN,
      yanki: 0.48,
      vol: 1.08,
      s: {
        A: { m: TEMA, c: "0|5/2|3/0|6|0|5/2|3/6|0" },
        C: { m: "7:2 4:2|9:1.5 8:.5 7:2|6:2 4:2|8:3 r|11:2 9:2|12:1.5 11:.5 9:2|10:2 7:2|8:2 6:2", c: "0|5|2|6|0|5|3|6" },
        D: { m: "5 7 9:2|8:1.5 9:.5 10:2|11:3 9|6:3 r|12:2 9:2|10:1.5 9:.5 8:2|7:4|r:4", c: "5|6|2|2|5|6|0|0" }
      },
      form: [["A", "can", { q: 1 }], ["C", "flut"], ["A", "can", { h: "flut" }], ["D", "can", { d: 1 }]],
      acc: { i: "kutu", adim: 0.5, pat: [0, -1, 2, -1, 3, -1, 4, 2], o: 0, v: 0.2 },
      bas: [[0, 0, 3.6]],
      pad: 1.1,
      sus: { i: "can", p: 0.1, o: 1, v: 0.16 }
    },
    {
      // 7 Ay
      ad: "ay",
      bpm: 78,
      vur: 4,
      ton: 61,
      dizi: LID,
      yanki: 0.5,
      vol: 1.1,
      s: {
        A: { m: TEMA, c: "0|5/4|1/2|4|0|5|1/4|0" },
        C: { m: "4:4|5:2 8:2|6:3 4|5:3 r|9:2 7:2|8:2 6:2|5:1.5 7:.5 8:2|11:3 r", c: "0+|1|0+|1|5+|4|1|4" },
        D: { m: "9:3 11|12:2 9:2|10:2 8:2|11:4|13:2 11:2|12:1.5 11:.5 9:2|8:2 6:2|7:4", c: "2|5|1|4|2|5|1/4|0" }
      },
      form: [["C", "cam", { q: 1 }], ["A", "cam", { o: 1 }], ["D", "flut"], ["A", "flut", { h: "cam", d: 1 }]],
      acc: { i: "kutu", adim: 0.25, pat: [0, 1, 2, 3, 4, 5, 6, 5, 4, 3, 5, 4, 3, 2, 3, 1], o: 0, v: 0.17 },
      bas: [[0, 0, 3.8]],
      pad: 0.85,
      sus: { i: "can", p: 0.06, o: 2, v: 0.12 }
    },
    {
      // 8 Yuva – temanın tam hali
      ad: "yuva",
      bpm: 74,
      vur: 4,
      ton: 60,
      dizi: MAJ,
      yanki: 0.3,
      vol: 1.12,
      s: {
        A: { m: TEMA, c: "0|3/4|3/2|1/4|0|5|3/4|0" },
        C: { m: "7:1.5 8:.5 9:2|9:1.5 8:.5 6:2|5:1.5 6:.5 7:2|4:3 r|10:1.5 9:.5 7:2|9:1.5 8:.5 4:2|5:1.5 7:.5 10:2|8:3 r", c: "5|2|3|0|3|0|1|4" },
        D: { m: "9:1.5 10:.5 12:2|12b:1.5 10:.5 7:2|9:1.5 8:.5 7:2|5 7 9:2|8:1.5 9:.5 10:2|11 8 6:2|7:4|r:2 2 4", c: "3|3,5b,7|0|5|1|4|0|0" }
      },
      form: [["A", "piyano", { q: 1 }], ["C", "piyano"], ["A", "piyano", { h: "keman" }], ["D", "keman", { h: "piyano" }], ["A", "piyano", { d: 1, h: "keman" }]],
      acc: { i: "piyano", adim: 0.5, pat: [0, 2, 3, 4, 3, 2, 3, 2], o: -1, v: 0.33 },
      bas: [[0, 0, 2], [2, 2, 1.8]],
      pad: 0.6,
      sus: { i: "kutu", p: 0.1, o: 1, v: 0.2 }
    }
  ];
  function nota(tr, d, okt) {
    var n = tr.dizi.length, alt = 0;
    if (typeof d === "string") {
      if (d.slice(-1) === "b") alt = -1;
      d = parseInt(d, 10);
    }
    return tr.ton + tr.dizi[(d % n + n) % n] + 12 * Math.floor(d / n) + alt + 12 * (okt || 0);
  }
  function rasgele(s) {
    return function() {
      s = s * 16807 % 2147483647;
      return s / 2147483647;
    };
  }
  function derle(tr) {
    if (tr.ev) return tr;
    var ev = [], R = rasgele(tr.ton * 97 + tr.bpm), b0 = 0, n = tr.dizi.length;
    function ekle(b, i, m, s, v) {
      ev.push({ b, i, m, s, v });
    }
    function akor(tok) {
      if (tok.indexOf(",") > 0) return tok.split(",").map(function(d) {
        return nota(tr, d);
      });
      var y = tok.slice(-1) === "+", r = parseInt(tok, 10), k = r >= 4 ? r - n : r;
      return [k, k + 2, k + 4].concat(y ? [k + 6] : []).map(function(d) {
        return nota(tr, d);
      });
    }
    tr.form.forEach(function(f) {
      var S2 = tr.s[f[0]], o = f[2] || {}, C = S2.c.split("|"), M = S2.m.split("|");
      C.forEach(function(cs, bi) {
        var B = b0 + bi * tr.vur, parca = cs.split("/").map(akor), yar = tr.vur / parca.length;
        var ak = function(b2) {
          return parca[Math.min(parca.length - 1, Math.floor(b2 / yar + 1e-6))];
        };
        var ses = function(c, k2) {
          return c[k2 % c.length] + 12 * Math.floor(k2 / c.length);
        };
        var b = 0;
        M[bi].split(" ").forEach(function(tk) {
          var p = tk.split(":"), s = p[1] ? parseFloat(p[1]) : 1;
          if (p[0] !== "r") {
            var m = nota(tr, p[0], o.o), v = (b === 0 ? 0.84 : 0.74) + R() * 0.08;
            ekle(B + b, f[1], m, s, v);
            if (o.d) ekle(B + b, f[1], m + 12, s, v * 0.3);
            if (tr.carpma && s >= 1.5) {
              var i0 = parseInt(p[0], 10) + 1;
              ekle(B + b + s - 0.5, f[1], nota(tr, i0, o.o), 0.12, v * 0.4);
            }
            if (o.h && s >= 1) {
              var c = ak(b), en = 0;
              for (var k2 = 0; k2 < 12; k2++) {
                var a2 = ses(c, k2);
                if (a2 <= m - 3 && a2 > en) en = a2;
              }
              if (en) ekle(B + b, o.h, en, s, 0.36);
            }
          }
          b += s;
        });
        if (Math.abs(b - tr.vur) > 1e-6) tr.hata = (tr.hata || "") + f[0] + bi + " ";
        var a = tr.acc, i, k, adet = Math.round(tr.vur / a.adim);
        for (i = 0; i < adet; i++) {
          k = a.pat[i % a.pat.length];
          if (k < 0 || o.q && a.adim < 1 && i % 2) continue;
          var bb = i * a.adim, c2 = ak(bb), vv = a.v * (i % 4 ? 0.85 : 1) * (0.92 + R() * 0.16);
          if (k === 12) c2.slice(0, 3).forEach(function(m, z) {
            ekle(B + bb + z * 0.015, a.i, m + 12 * a.o, a.adim * 0.7, vv * 0.8);
          });
          else ekle(B + bb, a.i, ses(c2, k) + 12 * a.o, a.adim * 2, vv);
        }
        tr.bas.forEach(function(x) {
          var c = ak(x[0]), kok = c[0] - 12, m = x[1] && parca.length === 1 ? c[2 % c.length] - 24 : kok;
          while (m > 52) m -= 12;
          while (m < 36) m += 12;
          ekle(B + x[0], "bas", m, x[2], 0.62);
        });
        if (tr.pad) parca.forEach(function(c, z) {
          c.forEach(function(m) {
            while (m > 71) m -= 12;
            while (m < 54) m += 12;
            ekle(B + z * yar, "pad", m, yar, tr.pad * (o.q ? 0.6 : 0.72));
          });
        });
        if (tr.vurma && !o.q) tr.vurma.forEach(function(x) {
          ekle(B + x[0], x[1], 60, 0.2, x[2] * (0.85 + R() * 0.2));
        });
        if (tr.kaydir && bi % 8 === 7) for (i = 0; i < 6; i++) ekle(B + 2.4 + i * 0.13, "koto", nota(tr, 10 - i), 0.5, 0.3);
        if (tr.sus) {
          for (i = 0; i < tr.vur * 2; i++) if (R() < tr.sus.p) {
            ekle(B + i / 2 + 0.25 * (R() < 0.3 ? 1 : 0), tr.sus.i, ses(ak(i / 2), Math.floor(R() * 4)) + 12 * tr.sus.o, 0.5, tr.sus.v * (0.7 + R() * 0.5));
          }
        }
      });
      b0 += C.length * tr.vur;
    });
    ev.sort(function(x, y) {
      return x.b - y.b;
    });
    tr.ev = ev;
    tr.uzun = b0;
    return tr;
  }
  var KANAL = {
    kutu: [0.3, 0.22, 7e3],
    flut: [0.26, -0.2, 3200],
    ney: [0.28, -0.22, 2600],
    islik: [0.2, -0.2, 5e3],
    saz: [0.42, 0.08, 5200],
    ud: [0.42, -0.25, 2600],
    gitar: [0.36, 0.2, 2400],
    pizz: [0.4, -0.2, 2800],
    koto: [0.44, 0.1, 6e3],
    klar: [0.24, -0.12, 2400],
    akor: [0.17, 0.16, 2300],
    cam: [0.3, 0.12, 4200],
    damla: [0.24, 0.35, 6e3],
    can: [0.22, 0.15, 7e3],
    oyuncak: [0.3, 0.1, 6500],
    piyano: [0.4, 0, 3e3],
    keman: [0.17, -0.18, 2300],
    pad: [0.062, 0, 950],
    bas: [0.42, 0, 900],
    dum: [0.5, 0, 700],
    tek: [0.16, 0.2, 6e3],
    fir: [0.12, 0.2, 9e3]
  };
  var DALGA = {
    // harmonik tarifleri
    klar: [1, 0.06, 0.55, 0.05, 0.3, 0.04, 0.12, 0.02, 0.05],
    akor: [1, 0.6, 0.45, 0.3, 0.22, 0.14, 0.1, 0.06],
    keman: [1, 0.5, 0.34, 0.24, 0.16, 0.1, 0.06],
    piyano: [1, 0.42, 0.2, 0.1, 0.06, 0.03],
    pad: [1, 0.4, 0.3, 0.14, 0.1, 0.05],
    flut: [1, 0.16, 0.07, 0.02]
  };
  var CIN = {
    kutu: [[1, 1, 0.5], [4.02, 0.16, 0.13], [6.8, 0.05, 0.05]],
    cam: [[1, 1, 0.85], [2.005, 0.22, 0.5], [5.2, 0.05, 0.12]],
    can: [[1, 1, 1.15], [2.01, 0.4, 0.7], [3.01, 0.16, 0.35], [5.43, 0.07, 0.16]],
    oyuncak: [[1, 1, 0.24], [3.02, 0.26, 0.1], [6.1, 0.1, 0.04]]
  };
  var SEV = { step: 2, tap: 2, bubble: 1.7, page: 2.4, slide: 1.8, wind: 2, light: 1.2, gateOpen: 0.75, gateClose: 0.7, heart: 0.7, warp: 0.75, win: 0.85, purr: 0.7 };
  function motor(ctx2) {
    var g = { ctx: ctx2, canli: 0, sev: {} }, sr = ctx2.sampleRate, dalga = {}, tel = {};
    function gain(v, hedef) {
      var n = ctx2.createGain();
      n.gain.value = v;
      if (hedef) n.connect(hedef);
      return n;
    }
    g.kisik = function() {
      return S._duck ? 0.22 : 0.62;
    };
    g.ana = gain(1, ctx2.destination);
    var egri = new Float32Array(2049);
    for (var i = 0; i < 2049; i++) {
      var x = i / 1024 - 1, a = Math.abs(x);
      egri[i] = (x < 0 ? -1 : 1) * (a < 0.6 ? a : 0.6 + 0.32 * Math.tanh((a - 0.6) / 0.32));
    }
    var sin = ctx2.createWaveShaper();
    sin.curve = egri;
    sin.connect(g.ana);
    var post = gain(0.66, sin), kom = ctx2.createDynamicsCompressor();
    kom.threshold.value = -16;
    kom.knee.value = 14;
    kom.ratio.value = 4;
    kom.attack.value = 6e-3;
    kom.release.value = 0.22;
    kom.connect(post);
    g.muzik = gain(g.kisik(), kom);
    g.efekt = gain(0.8, kom);
    var yan = ctx2.createConvolver(), L = Math.floor(sr * 2.1), ib = ctx2.createBuffer(2, L, sr), R = rasgele(4242);
    for (var c = 0; c < 2; c++) {
      var dd = ib.getChannelData(c), y = 0;
      for (i = 0; i < L; i++) {
        var u = i / L;
        y += (R() * 2 - 1 - y) * (0.5 - 0.42 * u);
        dd[i] = y * Math.pow(1 - u, 3.2) * Math.min(1, i / (sr * 0.012));
      }
    }
    yan.buffer = ib;
    var alt = ctx2.createBiquadFilter();
    alt.type = "highpass";
    alt.frequency.value = 180;
    g.yanki = gain(1, alt);
    alt.connect(yan);
    g.yankiCik = gain(1.5, g.muzik);
    yan.connect(g.yankiCik);
    g.efektYanki = gain(0.22, g.yanki);
    g.efekt.connect(g.efektYanki);
    var gur = ctx2.createBuffer(1, sr, sr), gd = gur.getChannelData(0);
    for (i = 0; i < sr; i++) gd[i] = R() * 2 - 1;
    function hz(m) {
      return 440 * Math.pow(2, (m - 69) / 12);
    }
    function wave(ad) {
      if (!dalga[ad]) {
        var h = DALGA[ad], re = new Float32Array(h.length + 1), im = new Float32Array(h.length + 1);
        h.forEach(function(v, k) {
          im[k + 1] = v;
        });
        dalga[ad] = ctx2.createPeriodicWave(re, im);
      }
      return dalga[ad];
    }
    function bitince(src, hepsi, son2) {
      g.canli++;
      src.onended = function() {
        g.canli--;
        src.onended = null;
        hepsi.forEach(function(n) {
          try {
            n.disconnect();
          } catch (e) {
          }
        });
        if (son2) try {
          son2();
        } catch (e) {
        }
      };
    }
    function osc(tip, f, t) {
      var o = ctx2.createOscillator();
      if (DALGA[tip]) o.setPeriodicWave(wave(tip));
      else o.type = tip;
      o.frequency.setValueAtTime(f, t);
      return o;
    }
    function ton(out, tip, f, t, v, a2, s, hold, ek) {
      var o = osc(tip, f, t), e = gain(0, out), son2;
      e.gain.setValueAtTime(0, t);
      e.gain.linearRampToValueAtTime(v, t + a2);
      if (hold) {
        var h = Math.max(hold, a2 + 0.02);
        e.gain.setValueAtTime(v, t + h);
        e.gain.setTargetAtTime(0, t + h, s);
        son2 = t + h + s * 7;
      } else {
        e.gain.setTargetAtTime(0, t + a2, s);
        son2 = t + a2 + s * 7;
      }
      if (ek) ek(o, e);
      o.connect(e);
      o.start(t);
      o.stop(son2);
      bitince(o, [o, e], ek && ek.son);
      return o;
    }
    function telBuf(m, yum) {
      var k = Math.round(m / 3) * 3, id = k + (yum ? "y" : "p");
      if (!tel[id]) {
        var s2 = Math.max(22050, sr / 2), N = Math.max(8, Math.round(s2 / hz(k) - 0.5)), len = Math.floor(s2 * (yum ? 1.1 : 1.8)), b = ctx2.createBuffer(1, len, s2), d = b.getChannelData(0);
        var r = rasgele(k * 31 + 7), p = 0, j, tepe = 0, kay = Math.pow(1e-3, 1 / (hz(k) * (yum ? 1 : 2.4)));
        var ham = new Float32Array(N), ort = 0;
        for (j = 0; j < N; j++) {
          p += (r() * 2 - 1 - p) * (yum ? 0.3 : 0.6);
          ham[j] = p;
          ort += p / N;
        }
        var ks = Math.max(1, Math.round(N * 0.22));
        for (j = 0; j < N; j++) d[j] = ham[j] - ort - 0.7 * (ham[(j + ks) % N] - ort);
        for (j = N; j < len; j++) d[j] = kay * 0.5 * (d[j - N] + (j > N ? d[j - N - 1] : 0));
        for (j = 0; j < len; j++) {
          d[j] *= Math.min(1, j / 20) * Math.min(1, (len - j) / 1500);
          tepe = Math.max(tepe, Math.abs(d[j]));
        }
        for (j = 0; j < len; j++) d[j] *= 0.8 / (tepe || 1);
        tel[id] = { b, f: s2 / (N + 0.5) };
      }
      return tel[id];
    }
    function cek(out, m, t, v, yum, sure) {
      var w = telBuf(m, yum), s = ctx2.createBufferSource(), e = gain(0, out);
      s.buffer = w.b;
      s.playbackRate.value = hz(m) / w.f;
      e.gain.setValueAtTime(v, t);
      if (sure) e.gain.setTargetAtTime(0, t + sure, 0.12);
      s.connect(e);
      s.start(t);
      if (sure) s.stop(t + sure + 0.9);
      bitince(s, [s, e]);
    }
    function ufle(out, t, v, a2, s, f0, f1, tip, q) {
      var n = ctx2.createBufferSource(), f = ctx2.createBiquadFilter(), e = gain(0, out), son2 = a2 + s;
      n.buffer = gur;
      n.loop = true;
      f.type = tip || "bandpass";
      f.Q.value = q || 0.8;
      f.frequency.setValueAtTime(f0, t);
      f.frequency.exponentialRampToValueAtTime(f1, t + son2);
      e.gain.setValueAtTime(0, t);
      e.gain.linearRampToValueAtTime(v, t + a2);
      e.gain.linearRampToValueAtTime(0, t + son2);
      n.connect(f);
      f.connect(e);
      n.start(t, t * 7.3 % 0.9);
      n.stop(t + son2 + 0.03);
      bitince(n, [n, f, e]);
    }
    function cin(out, ad, m, t, v) {
      var f = hz(m), kis = Math.min(1.5, Math.pow(2, (74 - m) / 26));
      CIN[ad].forEach(function(p) {
        if (f * p[0] < 11e3 && p[1] * v > 0.012) ton(out, "sine", f * p[0], t, v * p[1], 4e-3, p[2] * kis * 0.6);
      });
    }
    function cal(P, i2, m, t, s, v) {
      var out = P.kanal(i2), f = hz(m), k;
      switch (i2) {
        case "kutu":
        case "cam":
        case "can":
        case "oyuncak":
          cin(out, i2, m, t, v);
          break;
        case "saz":
        case "koto":
          cek(out, m, t, v, 0);
          if (i2 === "saz") cek(out, m + 0.06, t + 0.012, v * 0.4, 0);
          break;
        case "ud":
        case "gitar":
        case "pizz":
          cek(out, m, t, v, 1, i2 === "pizz" ? 0.16 : 0);
          break;
        case "flut":
        case "ney":
        case "islik":
        case "klar":
        case "akor":
        case "keman":
          var vib = P.vib(i2), a2 = i2 === "keman" ? 0.14 : i2 === "akor" ? 0.07 : 0.05, tip = i2 === "islik" ? "sine" : i2 === "ney" ? "flut" : i2;
          var bag = function(o) {
            vib.connect(o.detune);
            bag.o = o;
            if (i2 === "ney") {
              o.frequency.setValueAtTime(f * 0.972, t);
              o.frequency.exponentialRampToValueAtTime(f, t + 0.09);
            }
          };
          bag.son = function() {
            vib.disconnect(bag.o.detune);
          };
          ton(out, tip, f, t, v, a2, i2 === "keman" ? 0.14 : 0.06, Math.max(0.1, s - 0.05), bag);
          if (i2 === "akor" || i2 === "keman") ton(out, tip, f * 1.0045, t, v * 0.7, a2 * 1.2, 0.08, Math.max(0.1, s - 0.05));
          if ((i2 === "flut" || i2 === "ney") && v > 0.5) ufle(out, t, v * 0.1, 0.03, 0.12, f * 2, f * 2.2, "bandpass", 2);
          break;
        case "piyano":
          k = Math.min(1.6, Math.pow(2, (66 - m) / 22));
          ton(out, "piyano", f, t, v * 0.72, 5e-3, 0.55 * k);
          ton(out, "sine", f * 1.0015, t, v * 0.38, 8e-3, 0.8 * k);
          if (v > 0.3) ton(out, "triangle", f * 3.003, t, v * 0.07, 3e-3, 0.07);
          break;
        case "pad":
          ton(out, "pad", f * 0.9975, t, v, Math.min(0.9, s * 0.4), 0.4, s);
          ton(out, "pad", f * 1.0025, t, v, Math.min(1.1, s * 0.45), 0.4, s);
          break;
        case "bas":
          ton(out, "triangle", f, t, v, 0.012, 0.12, s * 0.8);
          ton(out, "sine", f, t, v * 0.6, 0.012, 0.15, s * 0.8);
          break;
        case "damla":
          ton(out, "sine", f, t, v, 4e-3, 0.07, 0, function(o) {
            o.frequency.exponentialRampToValueAtTime(f * 1.5, t + 0.09);
          });
          ton(out, "sine", f * 1.5, t + 0.16, v * 0.35, 4e-3, 0.06);
          break;
        case "dum":
          ton(out, "sine", 128, t, v, 3e-3, 0.09, 0, function(o) {
            o.frequency.exponentialRampToValueAtTime(74, t + 0.1);
          });
          break;
        case "tek":
          ufle(out, t, v, 2e-3, 0.05, 2600, 1900, "bandpass", 1.6);
          break;
        case "fir":
          ufle(out, t, v, 8e-3, 0.06, 6500, 7500, "highpass", 0.5);
          break;
      }
    }
    g.calici = function(no, t0) {
      var tr = derle(T[no]), sn = 60 / tr.bpm, kan = {}, lfo = {}, sil = [], cik = gain(0, g.muzik), send = gain(tr.yanki, g.yanki), sira = 0, tur = t0;
      cik.connect(send);
      sil.push(cik, send);
      var P = { no, cik };
      P.kanal = function(i2) {
        if (kan[i2]) return kan[i2];
        var K = KANAL[i2], s = ctx2.createGain(), f = ctx2.createBiquadFilter(), p = ctx2.createStereoPanner ? ctx2.createStereoPanner() : ctx2.createGain();
        s.gain.value = K[0] * tr.vol;
        f.type = "lowpass";
        f.Q.value = 0.4;
        f.frequency.value = K[2];
        if (p.pan) p.pan.value = K[1];
        s.connect(f);
        f.connect(p);
        p.connect(cik);
        sil.push(s, f, p);
        return kan[i2] = s;
      };
      P.vib = function(i2) {
        if (lfo[i2]) return lfo[i2].g;
        var o = ctx2.createOscillator(), a2 = gain(i2 === "islik" ? 14 : i2 === "akor" ? 5 : 9);
        o.frequency.value = i2 === "akor" ? 4.2 : 5.1;
        o.connect(a2);
        o.start();
        lfo[i2] = { o, g: a2 };
        sil.push(a2);
        return a2;
      };
      P.doldur = function(sinir) {
        for (; ; ) {
          if (sira >= tr.ev.length) {
            sira = 0;
            tur += tr.uzun * sn;
          }
          var e = tr.ev[sira], t = tur + e.b * sn;
          if (t > sinir) break;
          var simdi = ctx2.currentTime;
          if (t < simdi - 0.08) {
            tur += simdi - t + 0.06;
            t = simdi + 0.06;
          }
          cal(P, e.i, e.m, Math.max(t, simdi), e.s * sn, e.v);
          sira++;
        }
      };
      P.ac = function(t, s) {
        cik.gain.cancelScheduledValues(t);
        cik.gain.setValueAtTime(0, t);
        cik.gain.linearRampToValueAtTime(1, t + s);
      };
      P.kapa = function(t, s) {
        var p = cik.gain, v = p.value;
        p.cancelScheduledValues(t);
        p.setValueAtTime(v, t);
        p.linearRampToValueAtTime(0, t + s);
      };
      P.yok = function() {
        for (var k in lfo) try {
          lfo[k].o.stop();
          lfo[k].o.disconnect();
        } catch (e) {
        }
        sil.forEach(function(n) {
          try {
            n.disconnect();
          } catch (e) {
          }
        });
      };
      return P;
    };
    g.fx = function(ad, opt, no) {
      opt = opt || {};
      var E, t = ctx2.currentTime + 5e-3, w = opt.who === 1 ? 1 : 0, k = w ? 0.62 : 1, sev = SEV[ad] || 1, tr = T[no] || T[0], n5 = tr.dizi.length === 5;
      var ak = n5 ? [0, 3, 5, 8, 10] : [0, 4, 7, 11, 14], c2 = function(i2) {
        var m = nota(tr, ak[i2 % 5]) + 12 * Math.floor(i2 / 5);
        return m;
      };
      var kay = function(f0, f1, s, v, tip, a2, son3) {
        ton(E, tip || "sine", f0, t, v, a2 || 6e-3, son3 || s * 0.4, s * 0.7, function(o) {
          o.frequency.exponentialRampToValueAtTime(f1, t + s);
        });
      };
      var r = Math.random();
      E = sev === 1 ? g.efekt : g.sev[ad] || (g.sev[ad] = gain(sev, g.efekt));
      switch (ad) {
        case "step":
          ton(E, "sine", (230 + r * 40) * k, t, 0.13, 4e-3, 0.025);
          ufle(E, t, 0.05, 4e-3, 0.04, 1500 * k, 900 * k);
          break;
        case "hop":
          kay(330 * k, 700 * k, 0.14, 0.2);
          break;
        case "land":
          kay(210 * k, 105 * k, 0.09, 0.26);
          ufle(E, t, 0.07, 4e-3, 0.08, 900 * k, 400);
          break;
        case "jelly":
          ton(E, "sine", 190 * k, t, 0.26, 6e-3, 0.12, 0.22, function(o) {
            [420, 250, 380, 290, 340].forEach(function(f2, i2) {
              o.frequency.linearRampToValueAtTime(f2 * k, t + 0.07 * (i2 + 1));
            });
          });
          ton(E, "triangle", 380 * k, t, 0.06, 6e-3, 0.1, 0.1, function(o) {
            o.frequency.exponentialRampToValueAtTime(900 * k, t + 0.16);
          });
          break;
        case "push":
          ufle(E, t, 0.2, 0.05, 0.26, 260, 420, "lowpass");
          ton(E, "triangle", 92, t, 0.16, 0.03, 0.06, 0.2);
          break;
        case "slide":
          ufle(E, t, 0.1, 0.06, 0.36, 2200, 4200, "bandpass", 1.2);
          kay(900 * k, 1250 * k, 0.3, 0.035);
          break;
        case "splash":
          ufle(E, t, 0.24, 0.01, 0.4, 1900, 500);
          [0, 1, 2, 3].forEach(function(i2) {
            var f2 = 500 + Math.random() * 500, z2 = t + 0.05 + i2 * 0.06;
            ton(E, "sine", f2, z2, 0.1, 4e-3, 0.04, 0, function(o) {
              o.frequency.exponentialRampToValueAtTime(f2 * 1.7, z2 + 0.07);
            });
          });
          break;
        case "plate":
          ton(E, "sine", 170, t, 0.22, 4e-3, 0.05);
          cin(E, "cam", c2(3), t + 0.03, 0.16);
          break;
        case "gateOpen":
          [0, 1, 2, 3].forEach(function(i2) {
            cin(E, "kutu", c2(i2 + 1), t + i2 * 0.075, 0.17);
          });
          ufle(E, t, 0.1, 0.1, 0.35, 300, 800);
          break;
        case "gateClose":
          [3, 2, 1].forEach(function(i2, z2) {
            cin(E, "cam", c2(i2), t + z2 * 0.08, 0.13);
          });
          ton(E, "sine", 120, t + 0.22, 0.24, 5e-3, 0.07);
          break;
        case "lift":
          kay(hz(c2(0)) / 2, hz(c2(1)) / 2, 0.5, 0.13, "triangle", 0.06, 0.12);
          kay(hz(c2(0)), hz(c2(1)), 0.5, 0.07, "sine", 0.08, 0.12);
          break;
        case "wind":
          ufle(E, t, 0.2, 0.35, 0.75, 420, 1100, "bandpass", 1.1);
          ufle(E, t + 0.12, 0.06, 0.3, 0.6, 1500, 2400, "bandpass", 3);
          break;
        case "warp":
          kay(260 * k, 1250 * k, 0.42, 0.13, "sine", 0.03, 0.1);
          [0, 1, 2, 3, 4].forEach(function(i2) {
            cin(E, "kutu", c2(i2 + 1), t + 0.08 + i2 * 0.06, 0.1);
          });
          break;
        case "flip":
          kay(420 * k, 640 * k, 0.1, 0.14);
          ufle(E, t, 0.1, 0.03, 0.14, 900, 2600);
          cin(E, "cam", c2(2), t + 0.1, 0.13);
          break;
        case "no":
          ton(E, "triangle", 262 * k, t, 0.15, 8e-3, 0.04, 0.07);
          ton(E, "triangle", 220 * k, t + 0.13, 0.15, 8e-3, 0.06, 0.09);
          break;
        case "tap":
          cin(E, "oyuncak", c2(3), t, 0.15);
          break;
        case "switch":
          cin(E, "oyuncak", c2(w ? 1 : 2), t, 0.18);
          cin(E, "oyuncak", c2(w ? 2 : 3), t + 0.07, 0.18);
          break;
        case "heart":
          [2, 3, 4].forEach(function(i2, z2) {
            cin(E, "can", c2(i2), t + z2 * 0.1, 0.15);
          });
          ton(E, "sine", 75, t, 0.2, 0.01, 0.05);
          ton(E, "sine", 70, t + 0.17, 0.15, 0.01, 0.06);
          break;
        case "light":
          var ko = opt.n != null ? opt.n : g.kombo(t);
          cin(E, "can", c2(2 + ko % 4), t, 0.17);
          cin(E, "kutu", c2(3 + ko % 4), t + 0.07, 0.13);
          [0, 1, 2, 3].forEach(function(i2) {
            cin(E, "kutu", c2(5 + i2 % 3), t + 0.13 + i2 * 0.05, 0.055 - i2 * 8e-3);
          });
          break;
        case "page":
          ufle(E, t, 0.13, 0.07, 0.17, 1400, 3800, "bandpass", 0.7);
          ufle(E, t + 0.2, 0.06, 0.01, 0.07, 2600, 1300);
          break;
        case "bubble":
          for (var j = 0, sy = 2 + Math.floor(r * 3); j < sy; j++) (function(z2, f2) {
            ton(E, "triangle", f2, z2, 0.1, 0.012, 0.025, 0.05, function(o) {
              o.frequency.linearRampToValueAtTime(f2 * (1.05 + Math.random() * 0.2), z2 + 0.06);
            });
          })(t + j * 0.085, (w ? 290 : 540) * (0.92 + Math.random() * 0.3));
          break;
        case "purr":
          var f = w ? 74 : 108, am = osc("sine", w ? 21 : 26, t), ag = gain(0.09), z = gain(0, E), hp = gain(0.11, z), oo = osc("triangle", f, t), o2 = osc("triangle", f * 2.01, t), g2 = gain(0.35, hp);
          am.connect(ag);
          ag.connect(hp.gain);
          oo.connect(hp);
          o2.connect(g2);
          z.gain.setValueAtTime(0, t);
          z.gain.linearRampToValueAtTime(1.6, t + 0.15);
          z.gain.setValueAtTime(1.6, t + 0.6);
          z.gain.linearRampToValueAtTime(0, t + 1);
          [am, oo, o2].forEach(function(o) {
            o.start(t);
            o.stop(t + 1.05);
          });
          bitince(oo, [am, ag, z, hp, oo, o2, g2]);
          break;
        case "win":
          var mo = n5 ? [3, 7, 6, 5, 4, 5, 4, 3] : [4, 9, 8, 7, 5, 7, 6, 4], za = [0, 0.17, 0.4, 0.49, 0.66, 0.83, 1.06, 1.15], son2 = n5 ? [0, 3, 5, 8] : [0, 2, 4, 7, 9];
          mo.forEach(function(d, i2) {
            var m = nota(tr, d) + (tr.ton < 60 ? 12 : 0);
            cin(E, "kutu", m, t + za[i2], 0.24);
            ton(E, "piyano", hz(m - 12), t + za[i2], 0.1, 6e-3, 0.16);
          });
          son2.forEach(function(d, i2) {
            var m = nota(tr, d) + (tr.ton < 60 ? 12 : 0);
            cin(E, "can", m, t + 1.38 + i2 * 0.045, 0.14);
            ton(E, "piyano", hz(m - 12), t + 1.38 + i2 * 0.045, 0.08, 6e-3, 0.4);
          });
          var mg = g.muzik.gain;
          mg.cancelScheduledValues(t);
          mg.setTargetAtTime(g.kisik() * 0.3, t, 0.08);
          mg.setTargetAtTime(g.kisik(), t + 2.1, 0.5);
          break;
        default:
          return false;
      }
      return true;
    };
    var kz = -9, ks2 = 0;
    g.kombo = function(t) {
      ks2 = t - kz < 2.5 ? ks2 + 1 : 0;
      kz = t;
      return ks2;
    };
    return g;
  }
  var G = null, ctx = null, calan = null, istek = -1, eski = [], zaman = 0, acildi = 0, son = {};
  function guvenli(f) {
    return function(a, b) {
      try {
        return f(a, b);
      } catch (e) {
        S.sonHata = e;
      }
    };
  }
  function sayfaAcik() {
    return !document.hidden;
  }
  function surdur() {
    if (ctx && !S.muted && sayfaAcik() && ctx.state !== "running" && ctx.state !== "closed") {
      var p = ctx.resume();
      if (p && p.catch) p.catch(nop);
    }
  }
  function dur() {
    if (ctx && ctx.state === "running") {
      var p = ctx.suspend();
      if (p && p.catch) p.catch(nop);
    }
  }
  var tik = guvenli(function() {
    if (!ctx) return;
    var t = ctx.currentTime;
    for (var i = eski.length; i--; ) if (t > eski[i].t) {
      eski[i].p.yok();
      eski.splice(i, 1);
    }
    if (calan && ctx.state === "running") calan.doldur(t + 0.6);
    if (!calan && !eski.length) {
      clearInterval(zaman);
      zaman = 0;
    }
  });
  function basla() {
    if (!G) return;
    var t = ctx.currentTime;
    if (calan) {
      if (ctx.state === "running") calan.doldur(t + 0.95);
      calan.kapa(t, 1);
      eski.push({ p: calan, t: t + 1.1 });
      calan = null;
    }
    if (istek >= 0) {
      calan = G.calici(istek, t + 0.12);
      calan.ac(t, 1);
    }
    if (!zaman) zaman = setInterval(tik, 120);
    tik();
  }
  var S = window.Sound = {
    muted: false,
    _duck: false,
    sonHata: null,
    unlock: guvenli(function() {
      if (!AC) return;
      if (!ctx) {
        try {
          ctx = new AC({ latencyHint: "interactive" });
        } catch (e) {
          ctx = new AC();
        }
        G = motor(ctx);
        G.ana.gain.value = S.muted ? 0 : 1;
        G.muzik.gain.value = G.kisik();
        ["touchend", "pointerup", "click", "keydown"].forEach(function(e) {
          window.addEventListener(e, guvenli(surdur), { passive: true, capture: true });
        });
      }
      acildi = Date.now();
      surdur();
      if (S._bos !== ctx) {
        S._bos = ctx;
        var b = ctx.createBufferSource();
        b.buffer = ctx.createBuffer(1, 1, 22050);
        b.connect(ctx.destination);
        b.start(0);
        if (istek >= 0) basla();
      }
    }),
    music: guvenli(function(i) {
      i = i | 0;
      if (!T[i]) i = 0;
      if (istek === i) return;
      istek = i;
      basla();
    }),
    stopMusic: guvenli(function() {
      if (istek < 0) return;
      istek = -1;
      basla();
    }),
    sfx: guvenli(function(ad, opt) {
      if (!G || S.muted || !sayfaAcik()) return;
      if (ctx.state !== "running" && Date.now() - acildi > 500) return;
      var n = Date.now();
      if (n - (son[ad] || 0) < (ad === "purr" ? 700 : 45) || G.canli > 260 && ad !== "win") return;
      son[ad] = n;
      G.fx(ad, opt, istek < 0 ? 0 : istek);
    }),
    setMuted: guvenli(function(b) {
      S.muted = !!b;
      if (!G) return;
      G.ana.gain.cancelScheduledValues(ctx.currentTime);
      G.ana.gain.setTargetAtTime(b ? 0 : 1, ctx.currentTime, 0.05);
      if (b) setTimeout(guvenli(function() {
        if (S.muted) dur();
      }), 350);
      else surdur();
    }),
    duck: guvenli(function(b) {
      S._duck = !!b;
      if (!G) return;
      var p = G.muzik.gain;
      p.cancelScheduledValues(ctx.currentTime);
      p.setTargetAtTime(G.kisik(), ctx.currentTime, 0.15);
    }),
    _test: {
      // yalnız geliştirme
      motor,
      derle,
      T,
      durum: function() {
        return { canli: G && G.canli, state: ctx && ctx.state, eski: eski.length, zaman: !!zaman, istek };
      }
    }
  };
  function gorunum() {
    if (sayfaAcik()) surdur();
    else dur();
  }
  document.addEventListener("visibilitychange", guvenli(gorunum));
  window.addEventListener("pagehide", guvenli(dur));
  window.addEventListener("pageshow", guvenli(gorunum));
})();
