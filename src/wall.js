import {
  backdrops,
  drawSkyline,
  skylineIcon,
  skylineColors,
} from "./skyline.js";
import {
  about,
  contact,
  person,
  projects,
  projectSections,
  wordmarkGlyphs,
} from "./portfolio.js";

// The reference canvas renderer owns frame timing, hit testing, and pixel compositing.
export function startWall({
  canvas,
  sections,
  words,
  mirror,
  status,
  openPanel,
  isPanelOpen,
  onPathChange,
}) {
  const listeners = new AbortController();
  const listen = (target, type, handler, options) => {
    target.addEventListener(type, handler, {
      ...options,
      signal: listeners.signal,
    });
  };
  let frame;
  var p = 0,
    m = 3;
  function h(e) {
    return () => {
      e = (e + 0x6d2b79f5) | 0;
      let t = Math.imul(e ^ (e >>> 15), 1 | e);
      return (
        (t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t),
        ((t ^ (t >>> 14)) >>> 0) / 4294967296
      );
    };
  }
  function g(e, t, n) {
    let r = [];
    for (let i = t; i < n; i++) {
      let t = 0;
      for (let n of e) {
        let e = i + 0.5 - n.x;
        Math.abs(e) >= n.r ||
          (t = Math.max(t, n.top - n.r + Math.sqrt(n.r * n.r - e * e)));
      }
      r.push(Math.round(t));
    }
    return r;
  }
  function _(e, t, n = !1) {
    let r = h(e),
      i = (e, t) => e + r() * (t - e),
      a = t * i(0.52, 0.62),
      o = [{ x: 0, top: t, r: a }],
      s = [1, 1];
    r() < 0.6 && s[r() < 0.5 ? 0 : 1]++;
    let c = r() < 0.3 ? (r() < 0.5 ? 0 : 1) : -1;
    for (let e of [0, 1]) {
      let n = 0,
        r = a,
        l = t;
      for (let t = 0; t < s[e]; t++) {
        l *= t === 0 ? (c === e ? i(0.8, 0.92) : i(0.6, 0.78)) : i(0.5, 0.66);
        let a = Math.max(2.6, l * i(0.48, 0.58));
        ((l = Math.min(l, a * 1.7)),
          (n += (e ? 1 : -1) * (r + a) * i(0.78, 0.92)),
          o.push({ x: n, top: l, r: a }),
          (r = a));
      }
      let u = Math.max(1.5, l * i(0.32, 0.46)),
        d = u * i(0.85, 1.05);
      o.push({ x: n + (e ? 1 : -1) * (r * 0.9 + d * 0.4), top: u, r: d });
    }
    let l = 1 / 0,
      u = -1 / 0;
    for (let e of o)
      ((l = Math.min(l, e.x - e.r)), (u = Math.max(u, e.x + e.r)));
    let d = g(o, Math.floor(l), Math.ceil(u));
    for (; d.length && d[0] < 1;) d.shift();
    for (; d.length && d[d.length - 1] < 1;) d.pop();
    for (let e = 0; e < 2; e++)
      d = d.map((e, t) => {
        let n = Math.max(d[t - 1] ?? 0, d[t - 2] ?? 0),
          r = Math.max(d[t + 1] ?? 0, d[t + 2] ?? 0);
        return Math.max(e, Math.min(n, r) - 2);
      });
    let f = 1 + Math.floor(r() * 3),
      _ = 1 + Math.floor(r() * 3);
    d = [...Array(f).fill(1), ...d, ...Array(_).fill(1)];
    let v = d.length,
      y = r() < 0.55,
      ee = n ? +!!y : t >= 12 ? 2 : 1,
      te = Math.round(v * i(0.1, 0.2)),
      b = Math.round(v * i(0.8, 0.9)),
      x = [0, te, Math.round(te + (b - te) * 0.24)],
      ne = [v, b, Math.round(b - (b - te) * 0.2)],
      re = [],
      ie = n ? 2 : 2 + +(r() < 0.6) + +(v > 60);
    for (let e = 0; e < ie; e++) {
      let t = Math.round(v * (0.1 + ((e + i(0.15, 0.85)) / ie) * 0.74)),
        a = d[Math.min(v - 1, Math.max(0, t))],
        o = Math.max(2, a * i(0.36, 0.56));
      re.push({
        x: t,
        top: o,
        r: o * i(0.95, 1.4),
        soft: !n && r() < 0.16,
        band: n || r() < 0.3 ? 0 : i(2, 4),
      });
    }
    let ae = g(
        re.filter((e) => !e.soft),
        0,
        v,
      ),
      oe = g(
        re.map((e) => ({
          x: e.x + e.band * 0.9,
          top: e.top + (e.soft ? 0 : e.band * 0.55),
          r: e.r + e.band * 0.5,
        })),
        0,
        v,
      ),
      S = d.map((e, t) => {
        let n = e;
        for (let e = -2; e <= 2; e++) n = Math.min(n, d[t + e] ?? 0);
        return Math.max(0, Math.min(e - (e >= 9 ? 3 : e >= 5 ? 2 : 1), n - 1));
      }),
      se = new Uint8Array(v);
    if (!n)
      for (let e = r() < 0.5 ? 1 : 2; e > 0; e--) {
        let e = Math.round(v * i(0.16, 0.34)),
          t = Math.round(i(v * 0.08, v * 0.92 - e));
        for (let n = t; n < t + e; n++) se[n] = 2 + +(r() < 0.4);
      }
    let ce = n ? 1 : 7,
      C = 1 + v + ce,
      le = 1 + (t + ee),
      ue = new Uint8Array(C * le),
      de = 1 + t - 1,
      fe = (e, t, n) => {
        e >= 0 && t >= 0 && e < C && t < le && (ue[t * C + e] = n);
      };
    for (let e = 0; e < v; e++) {
      let r = 1 + e;
      for (let i = 0; i < d[e]; i++) {
        let a = de - i,
          o = 1,
          s = Math.min(n ? Math.max(1, Math.round(t * 0.34)) : ae[e], S[e]),
          c = n ? s : Math.min(oe[e], S[e]);
        (i < s || (ee > 0 && i === 0)
          ? (o = se[e] > i && (r + a) & 1 ? m : 2)
          : c - s >= 2 && i < c && (r + a) & 1 && (o = 2),
          fe(r, a, o));
      }
      for (let t = 1; t <= ee; t++)
        e >= x[t] &&
          e < ne[t] &&
          fe(r, de + t, se[e] && (r + de + t) & 1 ? m : 2);
    }
    let pe = (e, t) =>
      e < 0 || t < 0 || e >= C || t >= le ? p : ue[t * C + e];
    for (let e = 0; e < 2; e++)
      for (let e = 0; e < le; e++)
        for (let t = 0; t < C; t++) {
          if (pe(t, e) !== 2) continue;
          let n = 0;
          for (let [r, i] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1],
            [-1, 0],
            [1, 0],
            [0, 1],
          ])
            pe(t + r, e + i) >= 2 && n++;
          n < 2 && (ue[e * C + t] = 1);
        }
    let me = new Uint8Array(C * le);
    for (let e = 0; e < ue.length; e++) {
      if (ue[e] < 2 || me[e]) continue;
      let n = [e];
      me[e] = 1;
      for (let e = 0; e < n.length; e++) {
        let t = n[e] % C,
          r = (n[e] / C) | 0;
        for (let e = -1; e <= 1; e++)
          for (let i = -1; i <= 1; i++) {
            let a = (r + e) * C + t + i;
            pe(t + i, r + e) < 2 || me[a] || ((me[a] = 1), n.push(a));
          }
      }
      if (n.length < Math.max(8, t)) for (let e of n) ue[e] = 1;
    }
    if (!n && r() < 0.6) {
      let e = 1 + d.indexOf(Math.max(...d));
      for (; e - 1 < v - 1 && d[e - 1] > t * 0.45;) e++;
      let n = de - Math.round(t * i(0.58, 0.8));
      ((e += 3 + Math.floor(r() * 2)),
        fe(e, n, 1),
        fe(e + 1, n, 1),
        t > 15 && (fe(e, n + 1, 1), fe(e + 1, n + 1, 1)),
        fe(e + 3, n + 3 + Math.floor(r() * 2), 1));
    }
    return { tones: ue, w: C, h: le, left: 1, right: 1 + v, base: de, tall: t };
  }
  var v = [
      0, 0, 0, 0, 0, 0, 0, 95, 0, 0, 0, 7, 0, 7, 0, 20, 127, 20, 127, 20, 36,
      42, 127, 42, 18, 35, 19, 8, 100, 98, 54, 73, 86, 32, 80, 0, 8, 7, 3, 0, 0,
      28, 34, 65, 0, 0, 65, 34, 28, 0, 42, 28, 127, 28, 42, 8, 8, 62, 8, 8, 0,
      128, 112, 48, 0, 8, 8, 8, 8, 8, 0, 0, 96, 96, 0, 32, 16, 8, 4, 2, 62, 81,
      73, 69, 62, 0, 66, 127, 64, 0, 114, 73, 73, 73, 70, 33, 65, 73, 77, 51,
      24, 20, 18, 127, 16, 39, 69, 69, 69, 57, 60, 74, 73, 73, 49, 65, 33, 17,
      9, 7, 54, 73, 73, 73, 54, 70, 73, 73, 41, 30, 0, 0, 20, 0, 0, 0, 64, 52,
      0, 0, 0, 8, 20, 34, 65, 20, 20, 20, 20, 20, 0, 65, 34, 20, 8, 2, 1, 89, 9,
      6, 62, 65, 93, 89, 78, 124, 18, 17, 18, 124, 127, 73, 73, 73, 54, 62, 65,
      65, 65, 34, 127, 65, 65, 65, 62, 127, 73, 73, 73, 65, 127, 9, 9, 9, 1, 62,
      65, 65, 81, 115, 127, 8, 8, 8, 127, 0, 65, 127, 65, 0, 32, 64, 65, 63, 1,
      127, 8, 20, 34, 65, 127, 64, 64, 64, 64, 127, 2, 28, 2, 127, 127, 4, 8,
      16, 127, 62, 65, 65, 65, 62, 127, 9, 9, 9, 6, 62, 65, 81, 33, 94, 127, 9,
      25, 41, 70, 38, 73, 73, 73, 50, 3, 1, 127, 1, 3, 63, 64, 64, 64, 63, 31,
      32, 64, 32, 31, 63, 64, 56, 64, 63, 99, 20, 8, 20, 99, 3, 4, 120, 4, 3,
      97, 89, 73, 77, 67, 0, 127, 65, 65, 65, 2, 4, 8, 16, 32, 0, 65, 65, 65,
      127, 4, 2, 1, 2, 4, 64, 64, 64, 64, 64, 0, 3, 7, 8, 0, 32, 84, 84, 120,
      64, 127, 40, 68, 68, 56, 56, 68, 68, 68, 40, 56, 68, 68, 40, 127, 56, 84,
      84, 84, 24, 0, 8, 126, 9, 2, 24, 164, 164, 156, 120, 127, 8, 4, 4, 120, 0,
      68, 125, 64, 0, 32, 64, 64, 61, 0, 127, 16, 40, 68, 0, 0, 65, 127, 64, 0,
      124, 4, 120, 4, 120, 124, 8, 4, 4, 120, 56, 68, 68, 68, 56, 252, 24, 36,
      36, 24, 24, 36, 36, 24, 252, 124, 8, 4, 4, 8, 72, 84, 84, 84, 36, 4, 4,
      63, 68, 36, 60, 64, 64, 32, 124, 28, 32, 64, 32, 28, 60, 64, 48, 64, 60,
      68, 40, 16, 40, 68, 76, 144, 144, 144, 124, 68, 100, 84, 76, 68, 0, 8, 54,
      65, 0, 0, 0, 119, 0, 0, 0, 65, 54, 8, 0, 2, 1, 2, 4, 2, 0, 28, 28, 28, 0,
      127, 62, 28, 8, 0, 0, 8, 28, 62, 127,
    ],
    y = {
      "•": 127,
      "▶": 128,
      "◀": 129,
      "’": 39,
      "‘": 39,
      "“": 34,
      "”": 34,
      "×": 120,
      "–": 45,
      "—": 45,
    };
  function ee(e) {
    let t = y[e] ?? e.charCodeAt(0);
    return ((t < 32 || t > 129) && (t = 63), (t - 32) * 5);
  }
  var te = v;
  function b(e, t = 1) {
    return e.length ? (e.length * 6 - 1) * t : 0;
  }
  function x(e, t) {
    let n = [],
      r = ``;
    for (let i of e.split(/\s+/))
      i &&
        (r
          ? r.length + 1 + i.length <= t
            ? (r += ` ` + i)
            : (n.push(r), (r = i))
          : (r = i));
    return (r && n.push(r), n);
  }
  function ne(e, t) {
    let n = x(e, t);
    for (let r = Math.ceil(e.length / n.length); r < t; r++) {
      let t = x(e, r);
      if (t.length === n.length) return t;
    }
    return n;
  }
  const compactWordmark = wordmarkGlyphs;
  const largeWordmark = Object.fromEntries(
    Object.entries(wordmarkGlyphs).map(([letter, rows]) => [
      letter,
      [rows[0], ...rows.slice(0, 6), rows[6], rows[6]],
    ]),
  );
  // Keep the raven's blue-black feather ramp consistent across wall themes.
  const ravenColors = [
    "#101725",
    "#252f45",
    "#3b4963",
    "#586c8b",
    "#8e9fbc",
    "#e9bc72",
  ];
  const ae = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  function oe(e, t) {
    return (ae[((t & 3) << 2) | (e & 3)] + 0.5) / 16;
  }
  function S(e, t) {
    let n = (e * 374761393 + t * 668265263) | 0;
    return (
      (n = Math.imul(n ^ (n >>> 13), 0x4bf19f61)),
      ((n ^ (n >>> 16)) >>> 0) / 4294967296
    );
  }
  var se = class {
      buf;
      W;
      H;
      x0 = 0;
      y0 = 0;
      x1;
      y1;
      constructor(e, t, n) {
        ((this.buf = e),
          (this.W = t),
          (this.H = n),
          (this.x1 = t),
          (this.y1 = n));
      }
      clip(e, t, n, r) {
        ((this.x0 = Math.max(0, Math.floor(e))),
          (this.y0 = Math.max(0, Math.floor(t))),
          (this.x1 = Math.min(this.W, Math.floor(e + n))),
          (this.y1 = Math.min(this.H, Math.floor(t + r))));
      }
      unclip() {
        ((this.x0 = 0), (this.y0 = 0), (this.x1 = this.W), (this.y1 = this.H));
      }
      rect(e, t, n, r, i) {
        ((e = Math.floor(e)), (t = Math.floor(t)));
        let a = Math.max(this.x0, e),
          o = Math.max(this.y0, t),
          s = Math.min(this.x1, e + Math.floor(n)),
          c = Math.min(this.y1, t + Math.floor(r));
        if (!(s <= a || c <= o))
          for (let e = o; e < c; e++)
            this.buf.fill(i, e * this.W + a, e * this.W + s);
      }
      frame(e, t, n, r, i, a) {
        (this.rect(e, t, n, i, a),
          this.rect(e, t + r - i, n, i, a),
          this.rect(e, t + i, i, r - 2 * i, a),
          this.rect(e + n - i, t + i, i, r - 2 * i, a));
      }
      dither(e, t, n, r, i, a, o = 1) {
        if (!(a <= 0))
          for (let s = 0; s < r; s += o)
            for (let r = 0; r < n; r += o)
              a > oe(Math.floor((e + r) / o), Math.floor((t + s) / o)) &&
                this.rect(e + r, t + s, o, o, i);
      }
      text(e, t, n, r, i = 1) {
        let a = Math.floor(t);
        n = Math.floor(n);
        for (let t of e) {
          let e = ee(t);
          for (let t = 0; t < 5; t++) {
            let o = te[e + t];
            if (o)
              for (let e = 0; e < 8; e++)
                o & (1 << e) && this.rect(a + t * i, n + e * i, i, i, r);
          }
          a += 6 * i;
        }
        return a - t - i;
      }
      sprite(e, t, n, r, i = 1, a = !1) {
        let o = 0;
        if (a) for (let t of e) o = Math.max(o, t.length);
        for (let s = 0; s < e.length; s++) {
          let c = e[s],
            l = -1;
          for (let e = 0; e <= c.length; e++) {
            let u = e < c.length && c[e] !== `.`;
            if ((u && l < 0 && (l = e), !u && l >= 0)) {
              let c = a ? o - e : l;
              (this.rect(t + c * i, n + s * i, (e - l) * i, i, r), (l = -1));
            }
          }
        }
      }
      paint(e, t, n, r, i = 1, a = !1) {
        let o = e[0].length;
        for (let s = 0; s < e.length; s++) {
          let c = e[s],
            l = 0;
          for (; l < o;) {
            let e = c[l],
              u = l + 1;
            for (; u < o && c[u] === e;) u++;
            (e !== `.` &&
              this.rect(
                t + (a ? o - u : l) * i,
                n + s * i,
                (u - l) * i,
                i,
                r[e],
              ),
              (l = u));
          }
        }
      }
      blit(e, t, n, r, i, a, o, s, c = -1) {
        let l = (e.length / t) | 0;
        for (let u = 0; u < a; u++) {
          let a = s + u,
            d = r + u;
          if (!(a < this.y0 || a >= this.y1 || d < 0 || d >= l))
            for (let r = 0; r < i; r++) {
              let i = o + r,
                s = n + r;
              if (i < this.x0 || i >= this.x1 || s < 0 || s >= t) continue;
              let l = e[d * t + s];
              l !== 255 && (this.buf[a * this.W + i] = c >= 0 ? c : l);
            }
        }
      }
      swap(e, t, n, r, i, a) {
        let o = Math.max(this.x0, Math.floor(e)),
          s = Math.max(this.y0, Math.floor(t)),
          c = Math.min(this.x1, Math.floor(e + n)),
          l = Math.min(this.y1, Math.floor(t + r));
        for (let e = s; e < l; e++)
          for (let t = o; t < c; t++) {
            let n = e * this.W + t,
              r = this.buf[n];
            r === i ? (this.buf[n] = a) : r === a && (this.buf[n] = i);
          }
      }
    },
    ce = class extends se {
      clip(e, t, n, r) {
        super.clip(e / 2, t / 2, n / 2, r / 2);
      }
      rect(e, t, n, r, i) {
        n < 1 ||
          r < 1 ||
          super.rect(
            Math.floor(e) >> 1,
            Math.floor(t) >> 1,
            Math.max(1, Math.round(n / 2)),
            Math.max(1, Math.round(r / 2)),
            i,
          );
      }
      blit(e, t, n, r, i, a, o, s, c = -1) {
        let l = (e.length / t) | 0;
        for (let u = 0; u < a; u += 2) {
          let a = (s + u) >> 1,
            d = r + u;
          if (!(a < this.y0 || a >= this.y1 || d < 0 || d >= l))
            for (let r = 0; r < i; r += 2) {
              let i = (o + r) >> 1,
                s = n + r;
              if (i < this.x0 || i >= this.x1 || s < 0 || s >= t) continue;
              let l = e[d * t + s];
              l !== 255 && (this.buf[a * this.W + i] = c >= 0 ? c : l);
            }
        }
      }
    },
    C = [
      {
        tall: [0.24, 0.29],
        up: [0.64, 0.76],
        every: 75,
        first: 0.1,
        speed: 0.7,
        plain: !0,
        seeds: [5, 12, 2, 18, 10, 3],
        tones: [0, 30, 31, 31],
      },
      {
        tall: [0.36, 0.44],
        up: [0.34, 0.46],
        every: 90,
        first: 0.28,
        speed: 1.4,
        plain: !1,
        seeds: [6, 3, 13, 9, 20, 5],
        tones: [0, 28, 29, 29],
      },
      {
        tall: [0.5, 0.6],
        up: [-0.07, 0.01],
        every: 120,
        first: 0.46,
        speed: 2.1,
        plain: !1,
        seeds: [16, 1, 14, 20, 6, 9],
        tones: [0, 25, 26, 27],
      },
      {
        tall: [0.62, 0.74],
        up: [-0.2, -0.14],
        every: 115,
        first: 0,
        speed: 3,
        plain: !1,
        seeds: [5, 3, 9, 14, 1, 16],
        tones: [0, 22, 23, 24],
      },
    ],
    le = C.length - 1,
    ue = [
      [`.X.`, `XXX`, `.X.`],
      [`X`],
      [`..X..`, `..X..`, `XXXXX`, `..X..`, `..X..`],
    ],
    de = class {
      wall;
      drifters = [];
      loop = [];
      lead = [];
      heat;
      rockets = [];
      sparks = [];
      frame = 0;
      lastPair = -1;
      constructor(e) {
        ((this.wall = e), this.rebuild());
      }
      rebuild() {
        let { wall: e } = this,
          t = Math.ceil(e.W / 3),
          n = Math.min(58, Math.max(22, Math.round(e.vrows * 4 * 0.3))),
          r = Math.min(n, Math.round(t * 0.26)),
          i = h(11),
          a = ([e, t]) => e + i() * (t - e);
        ((this.drifters = []),
          C.forEach((e, o) => {
            let s = Math.max(1, Math.round(t / e.every)),
              c = [];
            for (let t = 0; t < s; t++) {
              let s = _(
                  e.seeds[t % e.seeds.length],
                  Math.max(5, Math.round(r * a(e.tall))),
                  e.plain,
                ),
                l =
                  !e.plain && i() < 0.4
                    ? {
                        x: s.left - 3 - Math.floor(i() * 5),
                        y: s.base - Math.round(s.tall * (0.55 + i() * 0.4)),
                        phase: i() * 9,
                      }
                    : null;
              c.push({
                art: s,
                row: o,
                at: 0,
                up: Math.round(n * a(e.up)),
                glint: l,
              });
            }
            ((this.lead[o] = Math.max(...c.map((e) => e.art.w)) + 8),
              (this.loop[o] = t + this.lead[o] + 10),
              c.forEach(
                (n, r) =>
                  (n.at =
                    (this.lead[o] + e.first * t + (r * this.loop[o]) / s) %
                    this.loop[o]),
              ),
              this.drifters.push(...c));
          }),
          (this.heat = new Float32Array(e.cols * e.rows)));
      }
      touch(e, t) {
        e < 0 ||
          t < 0 ||
          e >= this.wall.cols ||
          t >= this.wall.rows ||
          (this.heat[t * this.wall.cols + e] = 1);
      }
      launch(e, t) {
        let n = this.wall.theme.sparks,
          r = Math.floor(Math.random() * n.length);
        if (
          (r === this.lastPair && (r = (r + 1) % n.length),
          (this.lastPair = r),
          this.wall.reducedMotion)
        ) {
          this.burst(e, t, n[r]);
          return;
        }
        let i = this.wall.H + 6;
        this.rockets.push({
          x: e,
          y0: i,
          y1: t,
          t: 0,
          dur: 0.32 + (i - t) * 0.0012,
          pair: n[r],
        });
      }
      burst(e, t, [n, r]) {
        let i = 44 + Math.floor(Math.random() * 28),
          a = 0.8 + Math.random() * 0.5;
        for (let o = 0; o < i; o++) {
          let s = (o / i) * Math.PI * 2 + Math.random() * 0.4,
            c = (70 + Math.random() * 140) * a,
            l = 0.75 + Math.random() * 0.8;
          this.sparks.push({
            x: e,
            y: t,
            vx: Math.cos(s) * c,
            vy: Math.sin(s) * c,
            life: l,
            max: l,
            c: Math.random() < 0.3 ? r : n,
          });
        }
      }
      update(e) {
        this.frame++;
        let t = this.wall.reducedMotion ? 1 : e * 1.7;
        for (let e = 0; e < this.heat.length; e++)
          this.heat[e] > 0 && (this.heat[e] = Math.max(0, this.heat[e] - t));
        for (let t of this.rockets)
          ((t.t += e), t.t >= t.dur && this.burst(t.x, t.y1, t.pair));
        this.rockets = this.rockets.filter((e) => e.t < e.dur);
        for (let t of this.sparks) {
          let n = Math.max(0, 1 - 2.1 * e);
          ((t.vx *= n),
            (t.vy = t.vy * n + 70 * e),
            (t.x += t.vx * e),
            (t.y += t.vy * e),
            (t.life -= e));
        }
        this.sparks = this.sparks.filter((e) => e.life > 0);
      }
      drawRow(e, t, n) {
        let r = C[t],
          { W: i, H: a, buf: o } = e,
          s = this.wall.vrows * 4 - 1,
          c = this.wall.reducedMotion ? 0 : (n / 1e3) * r.speed;
        for (let l of this.drifters) {
          if (l.row !== t) continue;
          let { art: u } = l,
            d = this.loop[t],
            f = Math.floor((((l.at - c) % d) + d) % d) - this.lead[t],
            p = s - l.up - u.base;
          for (let e = 0; e < u.h; e++) {
            let t = (p + e) * 3;
            if (!(t < 0 || t + 3 > a))
              for (let n = 0; n < u.w; n++) {
                let a = u.tones[e * u.w + n],
                  s = (f + n) * 3;
                if (!a || s < 0 || s + 3 > i) continue;
                let c = r.tones[a];
                for (let e = 0; e < 3; e++) {
                  let n = (t + e) * i + s;
                  o[n] = o[n + 1] = o[n + 2] = c;
                }
              }
          }
          if (!l.glint) continue;
          let m = this.wall.reducedMotion ? 9 : (n / 1e3 + l.glint.phase) % 7,
            h = m < 0.22 ? 1 : m < 0.5 ? 2 : 0,
            g = h === 2 ? 2 : h === 1 ? 0 : 1;
          e.sprite(
            ue[h],
            (f + l.glint.x - g) * 3,
            (p + l.glint.y - g) * 3,
            r.tones[1],
            3,
          );
        }
      }
      drawBack(e, t, n) {
        let { cols: r, rows: i } = this.wall;
        for (let t = 0; t < i; t++)
          for (let n = 0; n < r; n++) {
            let i = this.heat[t * r + n];
            i > 0.02 && e.dither(n * 12, t * 12, 12, 12, 32, i, 3);
          }
        if (n) for (let n = 0; n < le; n++) this.drawRow(e, n, t);
        let a = (e, t) => Math.round(e / t) * t;
        for (let t of this.rockets) {
          let n = t.t / t.dur,
            r = a(t.y0 + (t.y1 - t.y0) * (1 - (1 - n) * (1 - n)), 6),
            i = a(t.x, 6);
          e.rect(i, r, 6, 6, t.pair[0]);
          for (let n = 1; n < 6; n++)
            S(this.frame + n, n) < 0.75 - n * 0.1 &&
              e.rect(i, r + n * 6, 3, 3, t.pair[1]);
        }
        let o = 0;
        for (let t of this.sparks) {
          o++;
          let n = t.life / t.max;
          if (n < 0.35 && S(this.frame, o) < 0.5) continue;
          let r = n > 0.45 ? 6 : 3;
          e.rect(a(t.x, r), a(t.y, r), r, r, t.c);
        }
      }
      drawFront(e, t, n) {
        n && this.drawRow(e, le, t);
      }
    },
    fe = 36,
    pe = 24,
    me = 3;
  function he(e) {
    let t = e.vcols,
      n = e.vrows,
      r = Math.min(t, n) < pe,
      i = r || t < fe,
      a = i ? 1 : 2,
      o = {
        cols: t,
        rows: n,
        width: e.VW,
        height: e.VH,
        stacked: i,
        small: r,
        pad: a,
        top: 4,
      };
    if (i) {
      let e = r ? 1.5 : 2,
        i = t - a;
      return {
        ...o,
        rail: { x: a, y: 4, w: 0, h: 0 },
        view: { x: a, y: 4, w: t - 2 * a, h: n - 4 - me },
        chip: e,
        swatches: { rest: [i - e, 1], open: [i - e, 1] },
        toggle: [i - 2 * e - 1, 1],
        exit: [i - 2, n - me],
      };
    }
    let s = t >= 44 ? 12 : 10,
      c = a + s + 2;
    return {
      ...o,
      rail: { x: a, y: 4, w: s, h: n - 4 },
      view: { x: c, y: 4, w: Math.max(12, t - a - c), h: n - 4 },
      chip: 2,
      swatches: { rest: [t - 7, 1], open: [t - a - 2, 1] },
      toggle: [t - a - 2, 1],
      exit: [a, 1],
    };
  }
  var ge = { hover: !1, click: !1 },
    _e = -99,
    ve = 6,
    ye = 5,
    be = 40,
    xe = 90,
    Se = class {
      fx = _e;
      fy = _e;
      touch = matchMedia(`(pointer: coarse)`).matches;
      pressed = !1;
      clicked = !1;
      consumed = !1;
      released = !1;
      dragged = 0;
      flung = 0;
      swiped = 0;
      held = !1;
      axis = null;
      x0 = 0;
      y0 = 0;
      movedAt = 0;
      speed = 0;
      move(e, t, n, r) {
        (this.held && n && this.drag(e, t, r),
          (this.touch = n),
          (this.fx = e),
          (this.fy = t));
      }
      drag(e, t, n) {
        if (!this.axis) {
          let n = Math.abs(e - this.x0),
            r = Math.abs(t - this.y0);
          if (Math.max(n, r) <= ve) return;
          this.axis = n > r ? `x` : `y`;
        }
        if (this.axis === `y`) {
          let e = t - this.fy,
            r = n - this.movedAt;
          ((this.dragged += e),
            r > 0 && (this.speed = (e / r) * 0.6 + 0.4 * this.speed));
        }
        this.movedAt = n;
      }
      down(e, t, n, r) {
        (this.move(e, t, n, r),
          (this.held = !0),
          (this.axis = null),
          (this.x0 = e),
          (this.y0 = t),
          (this.movedAt = r),
          (this.speed = 0),
          (this.pressed = !0),
          (this.clicked = !n));
      }
      up(e, t, n) {
        let r = this.held;
        ((this.fx = e),
          (this.fy = t),
          (this.held = !1),
          (this.released = !0),
          r &&
            this.touch &&
            (this.axis
              ? this.axis === `x`
                ? (this.swiped =
                    Math.abs(e - this.x0) < be ? 0 : e < this.x0 ? -1 : 1)
                : n - this.movedAt < xe && (this.flung = this.speed * 1e3)
              : (this.clicked = !0)));
      }
      leave() {
        this.touch || (this.fx = this.fy = _e);
      }
      cancel() {
        this.held = !1;
      }
      over(e, t, n, r) {
        if (this.axis) return !1;
        let i = this.touch ? ye : 0;
        return (
          this.fx >= e - i &&
          this.fx < e + n + i &&
          this.fy >= t - i &&
          this.fy < t + r + i
        );
      }
      hit(e, t, n, r) {
        let i = this.over(e, t, n, r),
          a = i && this.clicked && !this.consumed;
        return (
          i && (this.pressed || this.clicked) && (this.consumed = !0),
          { hover: i, click: a }
        );
      }
      block(e, t, n, r) {
        (this.pressed || this.clicked) &&
          this.over(e, t, n, r) &&
          (this.consumed = !0);
      }
      endFrame() {
        ((this.pressed = this.clicked = this.consumed = this.released = !1),
          (this.dragged = this.flung = this.swiped = 0),
          this.touch &&
            !this.held &&
            ((this.fx = this.fy = _e), (this.axis = null)));
      }
    };
  function w(e) {
    let t = e.reduce((e, t) => Math.max(e, t.length), 0);
    return e.map((e) => e.padEnd(t, `.`));
  }
  function T(e, t) {
    return w(e).map((e, n) => {
      let r = t[n] ?? ``,
        i = ``;
      for (let t = 0; t < e.length; t++)
        i += r[t] && r[t] !== `.` ? r[t] : e[t];
      return i;
    });
  }
  function Ce(e) {
    return w(e).map((e) => [...e].reverse().join(``));
  }
  function we(e) {
    return w(e).reverse();
  }
  function Te(e) {
    let t = w(e).map((e) => [...e]);
    for (let e = 0; e < t.length; e++)
      for (let n = 0; n < t[e].length; n++)
        if (t[e][n] === `@` && ((t[e][n] = `X`), t[e + 1]?.[n] !== `@`))
          for (let r = -1; r <= 1; r++)
            for (let i = -1; i <= 1; i++)
              t[e + r]?.[n + i] !== void 0 &&
                (t[e + r][n + i] = (i === 0) == (r === 0) ? `e` : `X`);
    return t.map((e) => e.join(``));
  }
  function Ee(e) {
    return we(Te(e));
  }
  function De(e) {
    let t = e.length,
      n = e[0].length,
      r = -99;
    for (let i = 1; i < t - 1; i++)
      for (let t = 1; t < n - 1; t++)
        [
          e[i][t],
          e[i - 1][t - 1],
          e[i - 1][t + 1],
          e[i + 1][t - 1],
          e[i + 1][t + 1],
        ].every((e) => e === `e`) && (r = t);
    let i = [];
    for (let a = 0; a < n; a++) {
      let n = t - 1;
      for (; n >= 0 && e[n][a] === `.`;) n--;
      i.push(Math.abs(a - r) <= 4 ? 0 : n < 0 ? t : t - 1 - n);
    }
    for (let e = 0; e < n; e++)
      for (let e = 0; e < n; e++)
        i[e] = Math.min(i[e], (i[e - 1] ?? t) + 1, (i[e + 1] ?? t) + 1);
    let a = Array.from({ length: t }, () => Array(n).fill(`.`));
    for (let r = 0; r < n; r++)
      for (let n = 0; n + i[r] < t; n++)
        e[n][r] !== `.` && (a[n + i[r]][r] = e[n][r]);
    for (; a.length > 1 && a[0].every((e) => e === `.`);) a.shift();
    return a.map((e) => e.join(``));
  }
  function Oe(e, t) {
    let n = Te(e),
      r = n[0].length,
      i = Array.from({ length: r - t }, () => Array(n.length).fill(`.`));
    for (let e = 0; e < n.length; e++)
      for (let a = t; a < r; a++) i[r - 1 - a][e] = n[e][a];
    return i.map((e) => e.join(``));
  }
  function E(e, t, n = -1) {
    let r = w([...e, ...t[0]]);
    return {
      stand: r,
      walk: [w([...e, ...t[1]]), w([...e, ...t[2]])],
      hit: Te(r),
      dead: n < 0 ? Ee(r) : Oe(r, n),
    };
  }
  var ke = E(
      [
        `.............XXXXXXXXX..`,
        `............XXXXXXXXXXX.`,
        `...........XXXXX@XXXXXXX`,
        `...........XXXXXXXXXXXXX`,
        `...........XXXXXXXXXXXXX`,
        `...........XXXXXXXXXXXXX`,
        `...........XXXXXXXeeeeee`,
        `...........XXXXXXXXXXX..`,
        `...........XXXXXXee.....`,
        `.........XXXXXXXXXe.....`,
        `.......XXXXXXXXXXXX.....`,
        `.......XXXXXXXXXXXXe.X..`,
        `X.....XXXXXXXXXXXXXXXX..`,
        `XX...XXXXXXXXXXXXXXe....`,
        `XXXXXXXXXXXXXXXXXXXX....`,
        `.XXXXXXXXXXXXXXXXXXX....`,
        `..oXXXXXXXXXXXXXXXX.....`,
        `....ooXXXXXXXXXXXX......`,
        `.......XXXXeXXXXX.......`,
      ],
      [
        [
          `.......XXX..e:::........`,
          `.......XXX..e:::e.......`,
          `.......XXX..e:::e.......`,
          `.......XXXX.e::::e......`,
        ],
        [
          `.......XXX..e:::........`,
          `........XXX.e:::e.......`,
          `........XXX..e::::e.....`,
          `........XXXX............`,
        ],
        [
          `.......XXX..e:::........`,
          `.......XXX..e:::e.......`,
          `......XXXX..e:::e.......`,
          `............e::::e......`,
        ],
      ],
      6,
    ),
    Ae = [
      `...................XXXXX......`,
      `..................XXXXXXX.....`,
      `.................XXXXXXXXX....`,
      `.................XXX@XXXXX....`,
      `.................XXXXXXXXX....`,
      `.................XXXXXXeee....`,
      `................XXXXXXXXX.....`,
      `................XXXXX.........`,
      `................XXXXX.........`,
      `...............XXXXXX.........`,
      `..........XXXXXXXXXXX.........`,
      `.........XXXXXXXXXXXX.........`,
      `........XXXXXXXXXXXXX.........`,
      `X......XXXXXXXXXXXXXX.........`,
      `XX....XXXXXXXXXXXXXXo.........`,
      `.XXooXXXXXXXXXXXXXXo..........`,
      `..oXXXXXXXXXXXXXXXo...........`,
      `....oXXXXXXXXXXXXX............`,
    ],
    je = [
      `..............................`,
      `..............................`,
      `..............................`,
      `..............................`,
      `..............................`,
      `..............................`,
      `..............................`,
      `..............................`,
      `..............................`,
      `..............................`,
      `..........XXXXXXXXXXX.........`,
      `.........XXXXXXXXXXXXXX.......`,
      `........XXXXXXXXXXXXXXXXX.....`,
      `X......XXXXXXXXXXXXXXXXXXXX...`,
      `XX....XXXXXXXXXXXXXXo.XXXXXXX.`,
      `.XXooXXXXXXXXXXXXXXo.XXXXXXXXX`,
      `..oXXXXXXXXXXXXXXXo..XXX@XXXXX`,
      `....oXXXXXXXXXXXXX...XXXXXXXXX`,
    ],
    Me = [
      [
        `......XXXe::..XXXe::..........`,
        `......XXXe::..XXXe::..........`,
        `......XXXe::..XXXe::..........`,
      ],
      [
        `......XXXe::..XXXe::..........`,
        `......XXX.....XXXe::..........`,
        `......XXX.........::..........`,
      ],
      [
        `......XXXe::..XXXe::..........`,
        `......XXXe::..XXX.............`,
        `..........::..XXX.............`,
      ],
    ],
    Ne = [
      [`.....................XXXXXXeee`, `.....................XXXXXXXX.`],
      [`.....................XXXXXXXXX`, `.....................XXXXXXXX.`],
    ].map((e) => T([...je, ...Me[0]], [...Array(je.length).fill(``), ...e])),
    Pe = { ...E(Ae, Me), graze: Ne, dead: Ee(Ne[1].slice(Ae.length - 8)) },
    Fe = E(
      [
        `...............ooo............`,
        `..............ooooo...........`,
        `..........oo..ooooo..oo.......`,
        `.........oooo.ooooo.oooo......`,
        `.........oooo..ooo..ooooo.....`,
        `........o.oo.........ooo......`,
        `.......ooo...XXXXXXX..........`,
        `.......ooo.XXXXXXXXXX..XXXXX..`,
        `.....oo...XXXXXXXXXXX.XXXXXXX.`,
        `.....ooo.XXXXXXXXXXXXXXXX@XXXX`,
        `.....oo..XXXXXXXXXXXXXXXXXXXXX`,
        `X.......XXXXXXXXXXXXXXXXXXXXXX`,
        `X......XXXXXXXXXXXXXXXXXXXXXee`,
        `XXX...XXXXXXXXXXXXXXXXXXXXXXX.`,
        `.XXXXXXXXXXXXXXXXXXXXXXXX.....`,
        `..XXXXXXXXXXXXXXXXXXXXXo......`,
        `....XXXXXXXXXXXXXXXXXX........`,
      ],
      [
        [
          `.........XXXe::...XXXe::......`,
          `.........XXXe::...XXXe::......`,
          `.........XXXe::...XXXe::......`,
          `.........XXXe::...XXXe::......`,
        ],
        [
          `.........XXXe::...XXXe::......`,
          `.........XXXe::...XXXe::......`,
          `.........XXX......XXXe::......`,
          `.........XXX..........::......`,
        ],
        [
          `.........XXXe::...XXXe::......`,
          `.........XXXe::...XXXe::......`,
          `.........XXXe::...XXX.........`,
          `.............::...XXX.........`,
        ],
      ],
    ),
    Ie = E(
      `..................o...........,..................oo..........,..................ooo.........,............Xoo....XXXXXXXX...,............XXoo.XXXXXXXXXXX..,............ooo.XXXXXXXXXXXXX.,.............o.XXXXXXXXXXXXXX.,...............XXXXXXXX@XXXXXX,...........oo.XXXXXXXXX@XXXXXX,..........ooo.XXXXXXXXXXXXXXXX,...........oo.XXXXXXXXXXXoooXX,.............XXXXXXXXXXXXXXXX.,.........ooo.XXXXXXXXXXXXXXX..,........oooooXXXXXXXXXo.......,.........oo.XXXXXXXXXXX.......,...........XXXXXXXXXXXX.......,......ooo.oXXXXXXXXoXXX.o.....,......Xoo.XXXXXXXXXXoXXooo....,...o..oo.XXXXXXXXXXXXeXooo....,X..oo..XXXXXXXXXXXeeeXX.o.....,XXo...XXXXXXXXXXXXXXXXX.......,oXXXXXXXXXXXXXXXXXXXXXX.......,.XXXXXXXXXXXXXXXXXXXXXo.......,..XXXXXXXXXXXXXeXXXXXX........,...XXXXXXXXXXXXeXXXXX.........,.....XXXXXXXXXXeXXXoo.........`.split(
        `,`,
      ),
      [
        [
          `.........XXXXX....oooo........`,
          `.........XXXXX....oooo........`,
          `.........XXXXXX...ooooo.......`,
        ],
        [
          `..........XXXXX...oooo........`,
          `..........XXXXXX..oooo........`,
          `..................ooooo.......`,
        ],
        [
          `.........XXXXX.....oooo.......`,
          `.........XXXXX.....ooooo......`,
          `.........XXXXXX...............`,
        ],
      ],
      8,
    ),
    Le = E(
      [
        `......................XXXXXXX..........`,
        `.....................XXXXXXXXXXX.......`,
        `.....................X....XXXXXXX......`,
        `...........................XXXXXXX.....`,
        `............................XXXXXXX....`,
        `...........................XXXXXXXXXX..`,
        `..........................XXXXXX@XXXXX.`,
        `..........................XXXXXX@XXXXXX`,
        `..........................XXXXXXXXXXXXX`,
        `..........................XXXXXXXXXXeXX`,
        `.........................XXXXXXXXXXXXX.`,
        `........................XXXXXXX........`,
        `...............oooXXXXXXXXXXXX.........`,
        `.............oXXoXXXXXXXXXXXXX.........`,
        `............XXXXXXXXXXXXXXXXXX.........`,
        `...........XXXXXXXXXXXXXXXXXX..........`,
        `..........XXXXXXXXXXXXXXXXXXX..........`,
        `..........XXXXXXXXXXXXXXXXXXX..........`,
        `.........XXXXXXXXXXXXXXXXXoXX..........`,
        `.........XXXXXXXXXXXXXXXXX...XX........`,
        `.........XXXXXXXXXXXXXXoXXXX..XX.......`,
        `........XXXXXXXXXXXXXXXX..XXX.XX.......`,
        `.......XXXXXXXXXXXXXXXXXX..XX..X.......`,
        `......XXXXXXXXXXXXXoXXXX.X.X...........`,
        `....XXXXXXXXXXXXXXXoXX..XX.............`,
      ],
      [
        [
          `XXXXXXXXXX.XXXXXXX.....XXX.............`,
          `..XXXXXXX..XXXXXX.....XXXX.............`,
          `...........XXXXX.....XXXX..............`,
          `...........XXXX......XXXX..............`,
          `...........XXXXX.....XXXXX.............`,
          `...........XXXXXX....XXXXX.............`,
        ],
        [
          `XXXXXXXXXX.XXXXXXX.....XXX.............`,
          `..XXXXXXX..XXXXXX.....XXXX.............`,
          `...........XXXXX.....XXXX..............`,
          `............XXXX.....XXXX..............`,
          `............XXXXXX...XXXXX.............`,
          `.....................XXXXX.............`,
        ],
        [
          `XXXXXXXXXX.XXXXXXX.....XXX.............`,
          `..XXXXXXX..XXXXXX.....XXXX.............`,
          `...........XXXXX.....XXXX..............`,
          `...........XXXX.......XXXX.............`,
          `...........XXXXX......XXXXX............`,
          `...........XXXXXX......................`,
        ],
      ],
    ),
    Re = { ...Le, dead: De(Le.dead) },
    ze = E(
      [
        `............................o.o.o.........`,
        `...........................XXXXXX.........`,
        `...........................XXXXXX.........`,
        `.........................oXXXXXXX........X`,
        `.........................oXXXXXXX......XX.`,
        `...............oXXXXXX..oXXXXXXXXX..oXXX..`,
        `.............XXXXXXXXXXXeXXXXXXXXXoXXXX...`,
        `............XXXXXXXXXXXooXXXXXXXXXXXXX....`,
        `...........XXXXXXXXXXXXooXXXXXXXXXXXXX...X`,
        `..........XXXXXXXXXXXXXXeXXXXXXXXX@XXXX.XX`,
        `.........XXXXXXXXXXXXXXXXoXXXXXXXX@XXXX.XX`,
        `.........XXXXXXXXXXXXXXXXeXXXXXXXXXXXXXXXX`,
        `........XXXXXXXXXXXXXXXXXeoXXXXXXXXXXXXXXX`,
        `.......XXXXXXXXXXXXXXXXXXXooXooXXXXXXXXXXX`,
        `XX....XXXXXXXXXXXXXXXXXXXXXXXXXoXXXXXXeXXX`,
        `XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX...XXXXXoX.`,
        `.XXXXXXXXXXXXXXXXXXXXXXXXXXXXX............`,
        `...XXXXXXXXXXXXXXXXXXXXXXXXXX.............`,
      ],
      [
        [
          `.....XXXX..XXXXX.XXXXXoXXXXX::............`,
          `...........XXXXX.......XXXX.::............`,
          `...........XXXX.::.....XXXX.::............`,
          `...........XXXX.::.....XXXX.::............`,
          `...........XXXXX.::....XXXXX.::...........`,
        ],
        [
          `.....XXXX..XXXXX.XXXXXoXXXXX::............`,
          `...........XXXXX.......XXXX.::............`,
          `...........XXXX.::.....XXXX.::............`,
          `...........XXXXX::.....XXXX..::...........`,
          `................::.....XXXXX..............`,
        ],
        [
          `.....XXXX..XXXXX.XXXXXoXXXXX::............`,
          `...........XXXXX.......XXXX.::............`,
          `...........XXXX.::.....XXXX.::............`,
          `...........XXXX..::....XXXXX::............`,
          `...........XXXXX............::............`,
        ],
      ],
    ),
    Be = E(
      [
        `...................X......X..........`,
        `...................XX.....X..........`,
        `...................XXo...XX..........`,
        `....................XX...XX..........`,
        `....................XXX.oXX..........`,
        `................XXo.XXXo.XX...X......`,
        `................oXXX.XXX.XX.oX.......`,
        `...........ooo...XXXXooXXXX.oo.......`,
        `...........XXoo...oXXXXXXXXXo........`,
        `...........Xoo.ooooooXXXXXXXX........`,
        `.......oo....XXXXXoXoXXXXXXXXXoX.....`,
        `.......ooo.XXXXoXooXXoXXXXXXXXXX.....`,
        `.......oo.XXoXXXooXXXXXXXXXXXXXXX....`,
        `.........XoXXoXXXXoooooXXXXXXX@XXXX..`,
        `.......XXXXXXXXXXXXXXXXoXXXXXX@XXXXX.`,
        `Xo...XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXoX`,
        `XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX`,
        `.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXoXXX`,
        `...XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXoX.`,
        `.....XXXXXXXXXXXXXXXXXXXXXX.....XXX..`,
        `.........XXXXXeXXXXXXXXXXX...........`,
        `.........XXXXXeXXXXXXXXXX::..........`,
      ],
      [
        [
          `.........XXXX.::.....XXXX::..........`,
          `.........XXXX.::.....XXXX::..........`,
          `.........XXXX.::.....XXXX::..........`,
          `.........XXXXX.::....XXXXX::.........`,
        ],
        [
          `.........XXXX.::.....XXXX::..........`,
          `.........XXXX.::.....XXXX::..........`,
          `.........XXXXX::.....XXXX.::.........`,
          `...............::....XXXXX...........`,
        ],
        [
          `.........XXXX.::.....XXXX::..........`,
          `.........XXXX.::.....XXXX::..........`,
          `.........XXXX..::....XXXXX::.........`,
          `.........XXXXX............::.........`,
        ],
      ],
    ),
    Ve = [
      `..................o..X.....................`,
      `..............Xo..ooXX..X..................`,
      `.............oXXooXXXoooXo............XX.X.`,
      `..........Xo.XXXXooXXXoXXX.XX........XXXXXX`,
      `..........XXXoXXXo.XX.XXXo.XXX.......XXXXXX`,
      `........oXXXX.oX...oo.....XXXooo......XXXXX`,
      `........XXXXXo..XXXXXXXXXX..oo.o....XXXXXX.`,
      `...XXXX..X...XXXXXXXXXXXXXXXo.ooXXXXXX.XX..`,
      `..XXXXXXo.XXXXXXXXXXXXXXXXXXXXXXXXXXX......`,
      `.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX........`,
      `XXXX@XXXXXXXXXXXXXXXXXXXXXXXXXXXX..........`,
      `XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.............`,
      `XXXXXXXXXXXXXXXXXXXXXXXXXXXXX..............`,
      `.XXXXXXX..XXXXXXXXXXXoXXXXX::..............`,
      `.........::XXXXooooXX.XXXXX::..............`,
    ],
    He = [
      [
        `.........::.XXX........XXXX::..............`,
        `.........::.XXX........XXXX::..............`,
        `........::.XXXX.......XXXXX::..............`,
      ],
      [
        `.........::.XXX........XXXX::..............`,
        `.........::XXXX........XXXX::..............`,
        `........::............XXXXX................`,
      ],
      [
        `.........::.XXX........XXXX::..............`,
        `........::..XXX.......XXXXX::..............`,
        `...........XXXX.............::.............`,
      ],
    ],
    Ue = {
      stand: Ce([...Ve, ...He[0]]),
      walk: [Ce([...Ve, ...He[1]]), Ce([...Ve, ...He[2]])],
      hit: Te(Ce([...Ve, ...He[0]])),
      dead: Ee(Ce([...Ve, ...He[0]])),
    },
    We =
      `......................XX..oo....,......................XXXXXXX...,.......................XXXXXX...,......................XXXXXXXXX.,......................XXXX@XXXXX,......................XXXXXXXXXX,......................XXXXXXXXXX,......................XXXXXXXXX.,......................oXXXX.....,......................XXXXX.....,......................XXXXX.....,......................oXXXX.....,......................oXXXX.....,......................XXXXX.....,......................XXXXX.....,......................oXXXX.....,.....................oXXXXX.....,.....................oXXXXX.....,.....................oXXXXX.....,.....................XXXXXX.....,....................XoXXXXX.....,....................XXXXXXX.....,..................oooXXXXXX.....,..................oooXXXXXX.....,...........oo.oooXXXXXXXXXX.....,...........o..XXoXooXXXXXXX.....,............ooXXXXXXXXXXXXX.....,..........oXooXXoXXXXXXXXXX.....,.......oo.XXXXXXXXXXXXXXXXX.....,.......o.XXXXXXXXXXXXXXXXXX.....,....o...XXXXXXXXXXXXXXXXXXX.....,....o..XXXXXXXXXXXXXXXXXXX......,.....XXXXXXXXXXXXXXXXXXXXX......,XXXXXXXXXXXXXXXoXXXoXXXX.::.....`.split(
        `,`,
      ),
    Ge = [
      [
        `..XXXXXXX..XXXX::...XXXX.::.....`,
        `...........XXX.::...XXXX.::.....`,
        `...........XXX.::...XXXX.::.....`,
        `...........XXXX.::..XXXXX.::....`,
      ],
      [
        `..XXXXXXX..XXXX::...XXXX.::.....`,
        `...........XXX.::...XXXX.::.....`,
        `...........XXXX::...XXXX..::....`,
        `................::..XXXXX.......`,
      ],
      [
        `..XXXXXXX..XXXX::...XXXX.::.....`,
        `...........XXX.::...XXXX.::.....`,
        `...........XXX..::..XXXXX::.....`,
        `...........XXXX...........::....`,
      ],
    ],
    Ke = [``, ``, ``, ``, ``, ``, `.............................eee`];
  function qe() {
    let e = Te(w([...We, ...Ge[0]])),
      t = we(e.slice(22)),
      n = e.slice(0, 22).map((e) => e.slice(20)),
      r = n[0].length,
      i = t.map((e) => [...e.slice(0, 27).padEnd(49, `.`)]);
    for (let e = 0; e < 22; e++)
      for (let t = 0; t < r; t++) {
        let a = i.length - r + (r - 1 - t);
        n[e][t] !== `.` && i[a] && (i[a][26 + (21 - e)] = n[e][t]);
      }
    return i.map((e) => e.join(``));
  }
  var Je = {
      ...E(We, Ge),
      munch: [w([...We, ...Ge[0]]), T([...We, ...Ge[0]], Ke)],
      dead: qe(),
    },
    Ye = E(
      [
        `................................oooooX.....`,
        `...............................ooXXXXXX....`,
        `..............................XXXXXX@XXXXX.`,
        `..............................XXXXXX@XXXXXX`,
        `..............................XXXXXXXXXXXXX`,
        `..............................XXXXXXXXo....`,
        `..............................XXXXXXXXXXXX.`,
        `XXXXXX........................XXXXX........`,
        `...XXXXXXXX..................XXXXX.........`,
        `.....XXXXXXXXXo.....oXoXXoXoXXXXXX.........`,
        `........XXXXXXXXXoXXoXoXXXXXXXXXXX.........`,
        `..........XXXXXXXXXXXXoXXXXXXXXXX..........`,
        `............XXXXXXXXXXXXXXXXXXXXX..........`,
        `..............XXXXXXXXXXXXXXXXXX...........`,
        `...............XXXXXXXXXXXXXXX.............`,
        `................XXXXXXXXXXXXXXoooXX........`,
      ],
      [
        [
          `.................XXXXXXXXXXX.XXX..XX.......`,
          `..................XXXXXXoo.....XX..X.......`,
          `..................XXXXXXoo.....XX.X........`,
          `................XXXXXXXoo.....XX...........`,
          `...............XXXXXXooo...................`,
          `...............XXX.ooo.....................`,
          `...............XX..oo......................`,
          `...............XX..oo......................`,
          `...............XX..oo......................`,
          `...............XXX.ooo.....................`,
          `................XXXX.oooo..................`,
        ],
        [
          `.................XXXXXXXooXX.XXX..XX.......`,
          `..................XXXXXX.oo....XX..X.......`,
          `..................XXXXXX...oo..XX.X........`,
          `................XXXXXXX..ooo..XX...........`,
          `...............XXXXXX...ooo................`,
          `...............XXX......ooo................`,
          `...............XX........XXXX..............`,
          `...............XX.........XXXX.............`,
          `...............XX..........XX..............`,
          `...............XXX.........................`,
          `................XXXX.......................`,
        ],
        [
          `.................XXXXXXXXXXX.XXX..XX.......`,
          `..................ooo.XXXXXX...XX..X.......`,
          `..................oooo..XXXXX..XX.X........`,
          `................oooooo...XXXX.XX...........`,
          `...............ooooo....XXXX...............`,
          `...............ooo......XXX................`,
          `................oo.......XXXX..............`,
          `................oo........XXXX.............`,
          `................oo.........XX..............`,
          `................ooo........................`,
          `.................oooo......................`,
        ],
      ],
    ),
    Xe = { ...Ye, dead: De(Ye.dead) },
    Ze = w([
      `............................XXXXX...`,
      `..........................XXXXXXXX..`,
      `..........................XXXXXXXXX.`,
      `.........................XXXXX@XXXXX`,
      `.........................XXXXXXXXXXX`,
      `.........................XXXXXXXXXXX`,
      `.........................XXXXXXXXXo.`,
      `.........................XXXXo......`,
      `.........................XXXXX......`,
      `.........................XXXXX......`,
      `.........................XXXXX......`,
      `.........................XXXXX......`,
      `.........................XXXXX......`,
      `..............ooXXoo.....XXXXX......`,
      `............XXoXXoooXX...XXXXX......`,
      `...........XXXoXXXXXXoXXXXXXXX......`,
      `.........XXXXXXXXXXXXXXXXXXXXX......`,
      `.........XXXXXXXXXXXXXXXXXXXXX......`,
      `.......XXXXXXXXXXXXXXXXXXXXXXX......`,
      `XXX..XXXXXXXXXXXXXXXXXXXXXXX........`,
      `.XXXXXXXXXXXXXXXXXXXXXXXXXXX........`,
      `...XXXXXXoXXXXXoXXXXXoXXXXoX........`,
      `.........XXXXXX.::::.XXXXX..........`,
      `.........XXXXX.......XXXXX..........`,
    ]),
    Qe = [
      `.......................oooo............`,
      `........................XXXXXo.........`,
      `.........................XXXXXX........`,
      `...........................XXXXXX......`,
      `.............................XXXXX.....`,
      `............................XXXXXXXX...`,
      `............................XXXX@XXXX..`,
      `...........................XXXXXXXXXXX.`,
      `..........................XXXXXXXXXXXXX`,
    ],
    $e = [
      `Xoooooooo..............................`,
      `..XXXXXXXXXXo..........................`,
      `....XXXXXXoXXXXo.......................`,
      `......XXXXXXXoooX......................`,
      `.......XXXXXXooooX.....................`,
      `........XXXXooXXXXX....................`,
      `..........XooXXXXXXX.o.................`,
      `...........oXXXXXXXXXo.................`,
      `............XXXXXXXoX..................`,
      `............XXXXXXXXoXo.XXXXXXXXX......`,
      `.............XXXXXXXXoXXXXXXX..........`,
      `.............XXXXXXXXXXXXXXXX..........`,
      `.............XXXXXXXXXXXXXXX...........`,
      `...........XXXXXXXXXXXXXX..............`,
      `.........XXXXXXXXXXXXXXX...............`,
      `.......XXXXXXXXXXXXXXX.................`,
      `.......XXXX..XXXXXXXXXX................`,
      `........XX..Xo.XXXXXX..................`,
      `...........oX..........................`,
    ],
    et = [
      ``,
      ``,
      ``,
      ``,
      ``,
      ``,
      ``,
      ``,
      ``,
      `......................XXXXXXXXXXX......`,
      `..................XXXXXXXXXXX..........`,
      `...............XXXXXXXXXXXXXX..........`,
      `.............XXXXXXXXXXXXXXX...........`,
      `...........XXXXXXXXXXXXXX..............`,
      `.........XXXXXXXXXXXXXXX...............`,
      `.......XXXXXXXXXXXXXXX.................`,
      `.......XXXX..XXXXXXXXXX................`,
      `........XX..Xo.XXXXXX..................`,
      `...........oX..........................`,
    ],
    tt = [
      ``,
      ``,
      ``,
      ``,
      ``,
      ``,
      ``,
      ``,
      ``,
      `.oXXXXXXXXXXXXXXXXXXXo.................`,
      `.....XXXXXXXXXXXXXo....................`,
      `..........oooooo.......................`,
    ],
    nt =
      `,,,,,,,,,,,........................o..............,........................o..............,...............o........Xo.............,...............o........XXo............,...............o......XXXXo............,...............oXXXXXXXXXXo............,................oXXXXXXXXo.............,................XXXXXXXXXo.............,.................XXXXXXXo..............,.................XXXXXXXo..............,..................XXXXXo...............,..................XXXXXo...............,...................XXXo................,...................XXXo................,....................Xo.................,....................o..................`.split(
        `,`,
      ),
    rt = {
      fly: [
        T($e, Qe),
        T(T(et, tt), Qe),
        T(T([...et, ``, ``, ``, ``, ``, ``, ``, ``], nt), Qe),
      ],
      perch: w([
        `oooo............`,
        `.XXXXXo.........`,
        `..XXXXXX........`,
        `....XXXXXX......`,
        `......XXXXX.....`,
        `.....XXXXXXXX...`,
        `.....XXXX@XXXX..`,
        `....XXXXXXXXXXX.`,
        `...XXXXXXXXXXXXX`,
        `..XXXXXXXX......`,
        `..XXXXXXX.......`,
        `.XXXXXXXX.......`,
        `.XXoXXXXXX......`,
        `XXXoXXXXXX......`,
        `XXXXoXXXXX......`,
        `XXXXoXXXX.......`,
        `.XXXXoXXX.......`,
        `.XXXXXoX........`,
        `..XXX.X.X.......`,
        `..XX............`,
      ]),
    },
    it = {
      root: [18, 13],
      art: w([
        `......ooooooooo.........................`,
        `.....oooooooooo.........................`,
        `...oooooooooooooo........oooooooo.......`,
        `..ooooooooooooooo........oooooooo.......`,
        `..oooooooooooooooo.......ooooooooo......`,
        `..oooo..ooooooooooo...ooooooooooooo.....`,
        `...........oooooooo..oooooooooooooooo...`,
        `...........:ooooooo..oooooooooo:oooooo..`,
        `..............ooooo.ooooo.......oooooo..`,
        `..............ooooooooooo.......:ooooo..`,
        `.....oooooooooooooooooooooooo.....ooo...`,
        `....oooooooooooooooooooooooooo..........`,
        `..ooooooooooooo:ooooo:oooooooo..........`,
        `..ooooooooooo:..........:ooooooo........`,
        `..ooooooooooo............oooooooo.......`,
        `..ooooooooo::............:ooooooo.......`,
        `oooooooo...................ooooooo......`,
        `oooooooo...................:oooooo......`,
        `ooooo:.......................ooooo......`,
        `ooooo........................:oooo......`,
        `ooo:...........................ooo......`,
        `ooo............................ooo......`,
        `ooo............................ooo......`,
      ]),
    },
    at = {
      root: [14, 11],
      art: w([
        `.................oooooo.....`,
        `....oooooo......oooooooo....`,
        `....oooooo......oooooooooo..`,
        `..oooooooooo..ooooooo:oooo..`,
        `..oooooooooo..ooooooo.......`,
        `oooo:::oooooo.ooo:..........`,
        `oooo......ooo.ooo...........`,
        `oooo.......ooooo.ooooooo....`,
        `......oooooooooooooooooooo..`,
        `.....oooooooooooooooooooooo.`,
        `....ooooooo:ooooo:..:oooooo.`,
        `....oooooo:...........oooooo`,
        `...oooo:................:ooo`,
        `..ooooo...................oo`,
        `..oooo:...................oo`,
        `..ooo.......................`,
        `..ooo.......................`,
        `..ooo.......................`,
      ]),
    },
    ot = w([
      `...........XXXXXXXXXX.............`,
      `..........XXXXXXXXXXXo............`,
      `.........XXXXXXXXXXoooo...........`,
      `........oXXoXXXXXXoooooo..........`,
      `........XXXooXXXXooooooo:.........`,
      `........XXXXXoXXXooooooo:.........`,
      `....XXXX:XooXXXooooooooo:oooooo...`,
      `...XXXXoo:ooooooooooooo:oooooooo..`,
      `..XXXXooo::oooooooooooo:ooooooooo.`,
      `.XXXXoooooo:oooooooooo:oooooooooo.`,
      `.XXXooooooo:oooooooooo:ooo::oooooo`,
      `XXXoooooooo:ooooooooo::ooo::oooooo`,
      `Xoooooooooooooooooooo:oooooooooooo`,
    ]),
    st = w([
      `........XXXXXXXX........`,
      `.......XXooXXXoooo......`,
      `......XXXooXXXooooo.....`,
      `......ooXXooooooooo.....`,
      `..XXXX:oooooooooooo:ooo.`,
      `.XXXooo:ooooooooooo:oooo`,
      `.XXoooo:oooooooooo:ooooo`,
      `XXooooo::ooooooooo::oooo`,
      `Xoooooooooooooooo:::oooo`,
    ]),
    ct = w([
      `....X....`,
      `..X.X.X..`,
      `.XXX:XXX.`,
      `..XXXXX..`,
      `...X.X...`,
      `o...o...o`,
      `.o..o..o.`,
      `..o.o.o..`,
      `...ooo...`,
    ]),
    D = w([`...o...`, `o..o..o`, `.o.o.o.`, `..ooo..`]),
    lt = w([
      `.....XX.....`,
      `.....XX.....`,
      `....oooo....`,
      `..oooooooo..`,
      `.oooooooooo.`,
      `oooooooooooo`,
      `oooooooooooo`,
    ]),
    ut = w([
      `...ooo...`,
      `...oXo...`,
      `...oXo.o.`,
      `.o.oXo.o.`,
      `.o.oooooo`,
      `.ooooo...`,
      `...ooo...`,
      `...ooo...`,
      `...ooo...`,
      `...oo:...`,
    ]),
    dt = w([
      `.......oo......`,
      `.ooooooooooooo.`,
      `ooooooooooooooo`,
      `ooooooooeeooooo`,
      `oooooooooeeoooo`,
      `ooeeeeeeeeeeooo`,
      `oooooooooeeoooo`,
      `ooooooooeeooooo`,
      `ooooooooooooooo`,
      `.ooooooooooooo.`,
      `.......::......`,
      `.......oo......`,
      `.......oo......`,
      `.......oo......`,
      `.......oo......`,
    ]),
    ft = {
      root: [22, 19],
      art: w([
        `.......................oooo...................`,
        `....................oooooooooo................`,
        `...................oooooooooooo...............`,
        `.........oooooooo.oooooooXoooooo..............`,
        `.......ooooooooooooooooXooooooooo.............`,
        `......oooooooooooooooooooooXoooooooooooo......`,
        `.....oooooooXooooooooooooooooooooooooooooo....`,
        `....oooooooXooooooooooooooooooooooooooooooo...`,
        `....ooooooooooooooooooooooooooooooooXoooooo...`,
        `...ooooooXoooooooooooooooooooooooooooooooooo..`,
        `...oooooooooooooooooooooooooooooooooooooooooo.`,
        `...ooooooooooooooooooooooooooooooooooooooooo..`,
        `..oooooooooooooo:ooooooooooooo:oooooooooooooo.`,
        `.oooooooooooo:o:o:ooooooooo:o:o:oooooooooooo..`,
        `.ooooooooooo:o:::o:ooooooo:o:::o:ooooo:oooooo.`,
        `.oooooooo:o:::::::o:ooooo:::::::::oo:o:o:oooo.`,
        `.oooooo:o:::::::::::ooo:::::::::::::::::o:ooo.`,
        `.ooo:o:::::::::::::::o:::::::::::::::::::oooo.`,
        `..o:::::::::::::::::::::::::::::::::::::::oo..`,
        `...:::::::::::.:::::::::::::.::::::::::::::...`,
        `....::::::::....:::::::::::....:::::::::......`,
        `......::::........:::::::........:::::........`,
      ]),
    },
    pt = w([
      `............................o.`,
      `.........................o.oo.`,
      `........................ooooo.`,
      `....................oooooo....`,
      `..............ooooooo:::......`,
      `......ooooooooo:::::..........`,
      `oooooooo:::::::...............`,
      `o:::::::......................`,
    ]),
    mt = w([
      `...XX........`,
      `...XX....XX..`,
      `...XX....XX..`,
      `...XX....XX..`,
      `...o.....XX..`,
      `...o.....o...`,
      `.o.o.....o...`,
      `.o.o..o..o..o`,
      `..oo..o..o.o.`,
      `...o...o.oo..`,
      `...o...ooo...`,
      `...o....o....`,
      `...o....o....`,
      `...o....o....`,
    ]),
    ht = w([
      `.....oooo.......`,
      `...oooooooo.oo..`,
      `..oooXoooooooooo`,
      `.oooooooo:oooXoo`,
      `oooooo:ooooooooo`,
      `oo:oooooooXoo:oo`,
      `ooooooooo::ooooo`,
      `:ooo:::ooooo:::o`,
      `.::::::::::::::.`,
    ]),
    gt = w([
      `....o.....o....`,
      `...ooo...ooo...`,
      `..oooo...oooo..`,
      `..ooooo.ooooo..`,
      `o..oooo.oooo..o`,
      `oo.oooo:oooo.oo`,
      `ooo.ooo:ooo.ooo`,
      `.ooo.oo:oo.ooo.`,
      `..oooooooooo...`,
      `....o:ooo:o....`,
    ]),
    _t = w([
      `...ooooo...`,
      `..ooXooooo.`,
      `.ooooooXooo`,
      `ooXoooooooo`,
      `ooooooXoooo`,
    ]),
    vt = w([`.XXX.`, `XXoXX`, `..o..`, `..o..`]),
    yt = w([
      `....ooooo....`,
      `..ooooooooo..`,
      `.oooXooooooo.`,
      `ooooooooooXoo`,
      `ooooooooooooo`,
      `oooo:ooooo:oo`,
      `.oo:::ooo:::.`,
      `..:::::::::..`,
      `.....oo:.....`,
      `.....oo:.....`,
      `.....oo:.....`,
      `.....oo:.....`,
      `....ooo::....`,
    ]),
    bt = w([
      `.......XX.....XX......`,
      `......XXXX...XXXX.....`,
      `......XXoX...XXXX..XX.`,
      `......XXXX...XoXX.XXXX`,
      `..:o:.XXXX:o:XXXXoXXoX`,
      `.o::o:oXXo::o:XX:o:XXo`,
      `.:o::o:::o:o::o:::o:::`,
      `..:o:::o:::o::o:o:::o.`,
      `...::::::::::::::::::.`,
    ]),
    xt = w([
      `.XXX..............`,
      `XX.XX.X.X.X.X.....`,
      `XXXXXXXXXXXXXXXXX.`,
      `.XX...X.X.X.X...XX`,
    ]),
    St = w([
      `..XXXX..`,
      `.X....X.`,
      `X..XX..X`,
      `X.X..X.X`,
      `X.X.XX.X`,
      `X..X...X`,
      `.X..XXX.`,
      `..XX....`,
    ]),
    Ct = [`X.XXX.`, `XXXXXX`, `X.XXX.`],
    wt = [`o.o`, `.o.`, `.o.`],
    Tt = {
      fine: [
        [
          `.......X....XX..`,
          `........X..X....`,
          `..XXXX...XX..XXX`,
          `.X....X..X..X..X`,
          `X..o.ooXX.XX..oX`,
          `X.o.ooo.XXo..oX.`,
          `.X.ooo.oX..ooX..`,
          `..XXXXXXXXXXXX..`,
          `..X....X....X...`,
          `.X..ooX.XooXo...`,
          `.X.ooX..X.Xo....`,
          `..XXX....Xo.....`,
        ],
        [
          `.......X....XX..`,
          `........X..X....`,
          `....XXX..XX.XX..`,
          `...X...X.X.Xo.X.`,
          `..X..oooXXXo.oX.`,
          `..X.ooo.XX..oXo.`,
          `...Xoo.oX..oXo..`,
          `....XXXXXXXXX...`,
          `....X..X...X....`,
          `...X..X.XoX.....`,
          `...X.X..XX......`,
          `....X....X......`,
        ],
        [
          `.......X....XX..`,
          `........X..X....`,
          `......X..XX.....`,
          `.....X.X.X.X....`,
          `.....X.oXX.X....`,
          `.....X..XX.X....`,
          `......XoX.Xo....`,
          `......XXXXX.....`,
          `......X.X.X.....`,
          `......X.XXo.....`,
          `.......XX.......`,
          `.........X......`,
        ],
      ],
      small: [
        [
          `...X..X.`,
          `.XX.XX.X`,
          `X.oXXXoX`,
          `XXXXXXXo`,
          `.XoX.Xo.`,
          `.XX.X...`,
        ],
        [
          `...X..X.`,
          `..X.XXX.`,
          `.XoXXXoX`,
          `.XXXXXX.`,
          `..XoXo..`,
          `..X.X...`,
        ],
        [
          `...X..X.`,
          `...XXX..`,
          `...XoX..`,
          `...XXXo.`,
          `...XX...`,
          `....X...`,
        ],
      ],
    },
    Et = w([
      `.......XXXXXX.......`,
      `.....XXXXXXXXXX.....`,
      `...XXXXXXXXXXXXXX...`,
      `..XXXXXXXXXXX::XXX..`,
      `..XXX:::XXXXX::XXo..`,
      `.XXX:::::XXXXXXXXoo.`,
      `.XXX:::::XXXXXXXXoo.`,
      `XXXX:::::XXXXXXXXooo`,
      `XXXXX:::XXXXXXXXXooo`,
      `XXXXXXXXXXXX:::XXooo`,
      `XX:XXXXXXXX:::::Xooo`,
      `XXXXXXXXXXX:::::oooo`,
      `XXXXXXXXXXXX:::ooooo`,
      `.XXXXX::XXXXXXXoooo.`,
      `.XXXXX::XXXXXXooooo.`,
      `..XXXXXXXXX:Xooooo..`,
      `..oXXXXXXXXXoooooo..`,
      `...oooXXXooooooo:...`,
      `.....oooooooooo.....`,
      `.......oooooo.......`,
    ]),
    Dt = [
      [`X`],
      [`.X.`, `XXX`, `.X.`],
      [`..X..`, `..X..`, `XXXXX`, `..X..`, `..X..`],
    ],
    Ot = [
      `............`,
      `............`,
      `.....XXX....`,
      `...XXXXXXX..`,
      `..XXXXXXXX..`,
      `.XXXXXXXXXX.`,
      `XXXXXXXXXXXX`,
      `XXXXXXXXXXXX`,
      `.XXXXXXXXXX.`,
      `............`,
      `............`,
      `............`,
    ],
    kt = [
      `............`,
      `...XXXXXXX..`,
      `..XXXXXXXXX.`,
      `..XX.XXXXXXX`,
      `..XXXXXXXXXX`,
      `..XXXXXXXXXX`,
      `..XXXXXX....`,
      `..XXXXXXXXX.`,
      `..XXXXX.....`,
      `..XXXX......`,
      `.XXXXX......`,
      `............`,
    ],
    At = [
      `...XXXXXXXXXXX.......`,
      `.XXX.........X.......`,
      `.X.X..XXXXXXXXX......`,
      `.X.X..X.......X......`,
      `.X.X..X..XXXXXXXX....`,
      `.X.X..X..X.....X.X...`,
      `.X.X..X..X.....X..X..`,
      `.X.X..X..X.....XXXX..`,
      `.X.X..X..X........X..`,
      `XXXXXXXXXXXXXXXXXXXXX`,
      `XXXXXXXX............X`,
      `XX....XX............X`,
      `XXX..XXX............X`,
      `XXXXXXXX............X`,
      `XXXXXXXX............X`,
      `XXXXXXXX.....X....X.X`,
      `XXXXXXXX.......XX...X`,
      `XXXXXXXX............X`,
      `XXXXXXXX.....XXXXXX.X`,
      `XXXXXXXX............X`,
      `XXXXXXXXXXXXXXXXXXXXX`,
    ],
    jt = [
      `......XXXXXXXXX.....`,
      `.....X.........X....`,
      `....X..XXXXXXX..X...`,
      `...X..XXXXXXXXXX.X..`,
      `...X.XXXXXXXXXXXXX..`,
      `...X.XXXXXXXXXXXXX..`,
      `..XXXXXX....X...XX..`,
      `.X....X...XX.....XX.`,
      `X..X...X.........X.X`,
      `X.X....X.........X.X`,
      `X.X....X..X....X.X.X`,
      `X......X..X....X.X.X`,
      `.X....X..........XX.`,
      `..XXXX.....X...X.X..`,
      `.....X......XXX..X..`,
      `......X.........X...`,
      `.......XXXXXXXXX....`,
      `.......X......X.....`,
      `.....XXXXX....XXX...`,
      `...XXXXXXXXXXXXXXXX.`,
    ],
    Mt = [
      `..............XXXX...`,
      `..............X..X...`,
      `..............XXXX...`,
      `..............X......`,
      `.....XXXXXXXXXXXXXX..`,
      `....XXXXXX....X....X.`,
      `...XXXXXXXX...X.....X`,
      `...XXXXXXXX...X.....X`,
      `...XX.....X.........X`,
      `...XX.X...X.........X`,
      `...XX..X..X.........X`,
      `...XX...X.X.........X`,
      `...XX....XX.........X`,
      `...XX.....X.........X`,
      `..XXXXXXXXXXXXXXXXXX.`,
      `.X.......XX...X......`,
      `X......XX.X...X......`,
      `X.....X...X...X......`,
      `.XXXXX....X...X......`,
      `..........X...X......`,
      `..........X...X......`,
    ],
    Nt = [
      [
        `...XXXXXXXXXXXXXXX...`,
        `..X...............X..`,
        `..X.XXXXXXXXXXXXX.X..`,
        `..X.X...........X.X..`,
        `..X.X...........X.X..`,
        `..X.X...X...X...X.X..`,
        `..X.X...........X.X..`,
        `..X.X...X...X...X.X..`,
        `..X.X....XXX....X.X..`,
        `..X.X...........X.X..`,
        `..X.X...........X.X..`,
        `..X.XXXXXXXXXXXXX.X..`,
        `..X...............X..`,
        `...XXXXXXXXXXXXXXX...`,
        `....X...........X....`,
        `.XXXXXXXXXXXXXXXXXXX.`,
        `.X.................X.`,
        `.X..XX......XXXXX..X.`,
        `.X..XX.............X.`,
        `.X.................X.`,
        `.XXXXXXXXXXXXXXXXXXX.`,
      ],
      [
        `.XXXXXXXXXXXXXXXXXXX.`,
        `X...................X`,
        `X.X.X.X.............X`,
        `X...................X`,
        `XXXXXXXXXXXXXXXXXXXXX`,
        `X...................X`,
        `X...................X`,
        `X..XXXXXXXXXXXXXXX..X`,
        `X..X..........X..X..X`,
        `X..X.XX.....XX...X..X`,
        `X..X.XX...XX.....X..X`,
        `X..X.....X.......X..X`,
        `X..XXXXXXXXXXXXXXX..X`,
        `X...................X`,
        `X...................X`,
        `X..XXXXXXXX...XXXX..X`,
        `X...................X`,
        `X..XXXXXXXX...XXXX..X`,
        `X...................X`,
        `X...................X`,
        `.XXXXXXXXXXXXXXXXXXX.`,
      ],
      [
        `.....................`,
        `.....................`,
        `.....................`,
        `......XXX...XXXXXXX..`,
        `.....X...X.X.......X.`,
        `...XXXXXXXX....XXX..X`,
        `..X...........X...X.X`,
        `.X..XX.........XXX..X`,
        `.X.......XXXX.......X`,
        `.XXXXXXXX....XXXXXXXX`,
        `.X.....X..XX..X.....X`,
        `.X.....X.XX.X.X.....X`,
        `.X.....X.XXXX.X.....X`,
        `.X.....X..XX..X.....X`,
        `.X......X....X......X`,
        `.X.......XXXX.......X`,
        `..X................X.`,
        `...XXXXXXXXXXXXXXXX..`,
        `.....................`,
        `.....................`,
        `.....................`,
      ],
      [
        `.....................`,
        `.....................`,
        `....XXXXX...XXXXX....`,
        `...X.....X.X.....X...`,
        `...X.....X.X.....X...`,
        `...X.....XXX.....X...`,
        `..X...............X..`,
        `..X......XXX......X..`,
        `..X.....XXXXX.....X..`,
        `.X.......XXX.......X.`,
        `.X.XXXX.......XXXX.X.`,
        `.XX....X..X..X....XX.`,
        `.X.XXXX.XX.XX.XXXX.X.`,
        `X.X...XX.X.X.X...XX.X`,
        `X.X..XXX.X.X.X..XXX.X`,
        `X.X.XXXX.X.X.X.XXXX.X`,
        `X.XXXXXX.X.X.XXXXXX.X`,
        `.X.XXXX.X...X.XXXX.X.`,
        `..X....X.....X....X..`,
        `...XXXX.......XXXX...`,
        `.....................`,
      ],
      [
        `.............XXX.....`,
        `............X...X....`,
        `.....XXXXXXX....X....`,
        `....X...........X....`,
        `....XXXXXXXXXXXXX....`,
        `...X.............X...`,
        `...X.............X...`,
        `...XXXXXXXXXXXXXXX...`,
        `....X...........X....`,
        `....XXXXXXXXXXXXX....`,
        `....X...........X....`,
        `....XXXXXXXXXXXXX....`,
        `....XX.X.X.X.X.XX....`,
        `....XXX.X.X.X.XXX....`,
        `.....XXXXXXXXXXX.....`,
        `.....X.........X.....`,
        `.....XXXXXXXXXXX.....`,
        `.....X.........X.....`,
        `......X.......X......`,
        `......X.......X......`,
        `......XXXXXXXXX......`,
      ],
      [
        `.......XXXXXXXX......`,
        `......XXXXX..XXX.....`,
        `.....XXXXXXXX.XXX....`,
        `....XXXXXXXXXX.XXX...`,
        `....XXXXXXXXXXXXXX...`,
        `.....XX...XXXX.XX....`,
        `.....X.....XX...X....`,
        `.....X..........X....`,
        `.....X..........X....`,
        `.....X...X..X...X....`,
        `.....X..........X....`,
        `.....X..X....X..X....`,
        `.....X...XXXX...X....`,
        `.....X..........X....`,
        `......X........X.....`,
        `.......XXXXXXXX......`,
        `.........X..X........`,
        `.........X..X........`,
        `.........X..X........`,
        `.........X..X........`,
        `..........XX.........`,
      ],
      [
        `..........XX.........`,
        `.........X..X........`,
        `........X....X.......`,
        `.......XXXXXXXX......`,
        `.......X......X......`,
        `......X...XX...X.....`,
        `......X..X.XX..X.....`,
        `......X..XXXX..X.....`,
        `.....XX...XX...XX....`,
        `....X.X........X.X...`,
        `...X..X......X.X..X..`,
        `...X..X........X..X..`,
        `...X.XX......X.XX.X..`,
        `...XX.X........X.XX..`,
        `...X...XXXXXXXX...X..`,
        `........X....X.......`,
        `.........XXXX........`,
        `.....................`,
        `......XX.X..X.XX.....`,
        `.XX.XX...X..X...XX.XX`,
        `X..X....X....X....X..`,
      ],
      [
        `..XXXXXXXXXXXXXXX....`,
        `..X.X.X........X.X...`,
        `..X.X.X........X..X..`,
        `..XXXXXXXXXXXXXX...X.`,
        `...XXXXXXXXXXXXXX...X`,
        `....X...........XX..X`,
        `....XXXXXXXXXXXXXX..X`,
        `....XXX........XXX..X`,
        `....XXX..X..X..XXX..X`,
        `....XXX........XXX..X`,
        `....XXX.X....X.XXX..X`,
        `....XXX..XXXX..XXX..X`,
        `....XXX........XXX..X`,
        `....XXXXXXXXXXXXXX..X`,
        `...XX.XX.XXXXXXXX...X`,
        `..XX.XX.XXX...XX....X`,
        `.XXXXXXXXXXXXXX.....X`,
        `X.............X.....X`,
        `X.............X.....X`,
        `X.........XXX.X.....X`,
        `X.........X.X.X.....X`,
      ],
      [
        `.........XXX.........`,
        `........X...X........`,
        `.........XXX.........`,
        `..........X..........`,
        `..........X..........`,
        `.X........X........X.`,
        `.X....XXXXXXXXX....X.`,
        `.X...X.........X...X.`,
        `.X..X...........X..X.`,
        `.X..X...........X..X.`,
        `.X.X.............X.X.`,
        `.XXX..XX.....XX..XXX.`,
        `XXXX.X..X...X..X.XXXX`,
        `XXXX.X..X...X..X.XXXX`,
        `XXXX..XX.....XX..XXXX`,
        `XXXX.............XXXX`,
        `.XXX.....XXX.....XXX.`,
        `...X.............X...`,
        `....XXXXXXXXXXXXX....`,
        `.....X.........X.....`,
        `......XXXXXXXXX......`,
      ],
      [
        `......XXXXXXXXX......`,
        `.....X.........X.....`,
        `....X...........X....`,
        `...X.............X...`,
        `..X...............X..`,
        `..X...............X..`,
        `..X...............X..`,
        `..X....X.....X....X..`,
        `..X....X.....X....X..`,
        `..X.....X...X.....X..`,
        `..X.....X...X.....X..`,
        `..X......X.X......X..`,
        `...X.....X.X.....X...`,
        `....X....X.X....X....`,
        `.....X...X.X...X.....`,
        `......XXXXXXXXX......`,
        `.......X.....X.......`,
        `.......XXXXXXX.......`,
        `.......XXXXXXX.......`,
        `.......X.....X.......`,
        `........XXXXX........`,
      ],
      [
        `........XXXXX........`,
        `......XX.....XX......`,
        `....XXX........XX....`,
        `...XXXXXX........X...`,
        `..XXXXXXXX........X..`,
        `..XXXXXXXX.....XXXX..`,
        `.XXXXXX.X......XXXXX.`,
        `.XXXXX........XXXXXX.`,
        `XXX...........XXXXXXX`,
        `XX.....XX.....XXXXXXX`,
        `XXX....XX......XXXXXX`,
        `XXXX....X.......XXXXX`,
        `XXXXX........XXXXXXXX`,
        `.XXXX.......XXXXXXXX.`,
        `.XXXX..........XXXXX.`,
        `..XX...........XXXX..`,
        `..X...........XXXXX..`,
        `...X..........XXXX...`,
        `....XX.XXX.....XX....`,
        `......XXXXX..XX......`,
        `........XXXXX........`,
      ],
      [
        `.....................`,
        `.....................`,
        `.....X.........X.....`,
        `....X.X.......X.X....`,
        `....X..X.....X..X....`,
        `...X....XXXXX....X...`,
        `...X...X..X..X...X...`,
        `..X....X..X..X....X..`,
        `..X...............X..`,
        `.X.................X.`,
        `.X.....X....X......X.`,
        `.X.................X.`,
        `XXXX....XXXX.....XXXX`,
        `.X...X...XX....X...X.`,
        `XXXX.............XXXX`,
        `.X...X.....X...X...X.`,
        `..X......XX.......X..`,
        `...X.............X...`,
        `....XX.........XX....`,
        `......XXXXXXXXX......`,
        `.....................`,
      ],
      [
        `.....................`,
        `.......XX..........XX`,
        `.....................`,
        `.....XXXXXXXX...XX...`,
        `XX..X........X.......`,
        `....X.X......X.......`,
        `....X.X......X.......`,
        `....X.....XXXX....X..`,
        `....X........X....X.X`,
        `....X....XXXX.....XXX`,
        `....X....X......X.X..`,
        `...X...XXX......XXX..`,
        `X..X..X..X........X..`,
        `XX.X..XXXXXX......X..`,
        `X.X...X..X.X......X..`,
        `X.....XXXX...XXXXXXXX`,
        `.X...X...X...........`,
        `..X...XXXX...X...X..X`,
        `...XXXXX.XX..........`,
        `....X................`,
        `....XX...............`,
      ],
      [
        `.....................`,
        `.....................`,
        `.....................`,
        `.XXXXXXXXXXXXXXXXXXX.`,
        `X...................X`,
        `X.X...............X.X`,
        `X...XXXXXXXXXXXXX...X`,
        `X..X..XX.....XX..X..X`,
        `X.X.XX.X.X.X.X.XX.X.X`,
        `X.X.XX.X.....X.XX.X.X`,
        `X.X.XX.XXXXXXX.XX.X.X`,
        `X..X..XXXXXXXXX..X..X`,
        `X...XXXXXXXXXXXXX...X`,
        `X...................X`,
        `X.X..XXXXXXXXXXX..X.X`,
        `X...X...........X...X`,
        `.X.X...XXXXXXX...X.X.`,
        `..XXXXXXXXXXXXXXXXX..`,
        `.....................`,
        `.....................`,
        `.....................`,
      ],
    ],
    Pt = person.wordmark,
    Ft = 8;
  const wordmarkWidth = Pt.length * Ft - 1;
  function It(e) {
    let t = Array.from({ length: e }, (e, t) => t);
    for (let n = e - 1; n > 0; n--) {
      let e = Math.floor(Math.random() * (n + 1));
      [t[n], t[e]] = [t[e], t[n]];
    }
    return t;
  }
  var Lt = class {
      face;
      tall;
      became = Array(Pt.length).fill(-1);
      line = [];
      constructor(e) {
        ((this.face = e), (this.tall = e[Pt[0]].length));
      }
      get turning() {
        return this.line.length > 0;
      }
      reset() {
        (this.became.fill(-1), (this.line = []));
      }
      shuffle(e = !1) {
        let t = It(Nt.length);
        this.line = It(Pt.length).map((n, r) => ({
          letter: n,
          icon: e ? -1 : t[r % t.length],
        }));
      }
      turn(e, t, n, r) {
        let i = this.line.shift();
        if (!i) return;
        let a = t + i.letter * Ft * r,
          o = Math.floor(a / 12),
          s = Math.floor(n / 12),
          c = Math.ceil((a + 7 * r) / 12) - o,
          l = Math.ceil((n + this.tall * r) / 12) - s;
        (e.ripple(o + (c >> 1), s + (l >> 1), { x: o, y: s, w: c, h: l }, 5),
          (this.became[i.letter] = i.icon));
      }
      draw(e, t, n, r, i) {
        for (let a = 0; a < Pt.length; a++) {
          let o = t + a * Ft * r,
            s = this.became[a];
          if (s < 0) {
            e.sprite(this.face[Pt[a]], o, n, i, r);
            continue;
          }
          let c = Nt[s],
            l = Math.max(1, Math.floor(r / 3)),
            u = (e, t) => Math.floor((e * r - t * l) / 2 / l) * l;
          e.sprite(c, o + u(7, c[0].length), n + u(this.tall, c.length), i, l);
        }
      }
    },
    O = [
      {
        name: `paper`,
        trail: `#DEE1D8`,
        land: [`#D8DBD2`, `#CBCEC5`, `#A4A79E`, `#4A4C46`, `#8B8E85`],
        slots: [
          `#ECEEE8`,
          `#000000`,
          `#CFC3FF`,
          `#000000`,
          `#5B2BD9`,
          `#5F6359`,
          `#ECEEE8`,
          `#000000`,
        ],
        rule: `96,98,92`,
        ruleAlpha: [0.36, 0.2, 0.1],
        cloud: [`#CFC3FF`, `#AD9CF4`, `#8A74E6`],
        sparks: [
          [4, 1],
          [12, 1],
          [13, 1],
          [12, 4],
          [15, 13],
        ],
      },
      {
        name: `grape`,
        trail: `#6A3EE0`,
        land: [`#4B21BF`, `#431CAE`, `#7F5EE8`, `#CFC5F2`, `#A08DE8`],
        slots: [
          `#5B2BD9`,
          `#F3F4EE`,
          `#DCF87A`,
          `#180848`,
          `#DCF87A`,
          `#CDC1F8`,
          `#F3F4EE`,
          `#180848`,
        ],
        rule: `255,255,255`,
        ruleAlpha: [0.26, 0.14, 0.07],
        cloud: [`#F3F4EE`, `#C6B8F7`, `#9F88EE`],
        sparks: [
          [2, 1],
          [16, 1],
          [12, 1],
          [14, 1],
          [13, 16],
          [12, 2],
        ],
      },
      {
        name: `night`,
        trail: `#1D1E21`,
        land: [`#2A2B2F`, `#202124`, `#56575C`, `#B9B6AB`, `#77766F`],
        slots: [
          `#000000`,
          `#ECEEE8`,
          `#DCF87A`,
          `#000000`,
          `#A891FF`,
          `#8E9189`,
          `#ECEEE8`,
          `#000000`,
        ],
        rule: `255,255,255`,
        ruleAlpha: [0.2, 0.12, 0.06],
        cloud: [`#ECEEE8`, `#A6A9A1`, `#6C6F68`],
        sparks: [
          [2, 1],
          [15, 1],
          [12, 1],
          [14, 1],
          [13, 16],
          [12, 15],
          [16, 1],
        ],
      },
      {
        name: `lime`,
        trail: `#CEEC68`,
        land: [`#C6E65C`, `#B7D94D`, `#8CAD2C`, `#3E4912`, `#73881F`],
        slots: [
          `#DCF87A`,
          `#000000`,
          `#FFFFFF`,
          `#000000`,
          `#5B2BD9`,
          `#4F5E0B`,
          `#DCF87A`,
          `#000000`,
        ],
        rule: `50,60,0`,
        ruleAlpha: [0.28, 0.16, 0.08],
        cloud: [`#FFFFFF`, `#B4D650`, `#8DB431`],
        sparks: [
          [4, 1],
          [12, 1],
          [2, 1],
          [15, 1],
          [13, 1],
        ],
      },
    ];
  function Rt(e, t, n) {
    let r = parseInt(e.slice(1), 16),
      i = parseInt(t.slice(1), 16),
      a = 0;
    for (let e of [16, 8, 0])
      a |=
        Math.round(
          ((r >> e) & 255) + (((i >> e) & 255) - ((r >> e) & 255)) * n,
        ) << e;
    return `#` + a.toString(16).padStart(6, `0`);
  }
  function k(e) {
    let t = parseInt(e.slice(1), 16);
    return (
      (255 << 24) |
      ((t & 255) << 16) |
      (((t >> 8) & 255) << 8) |
      ((t >> 16) & 255)
    );
  }
  var A = 12,
    zt = 500,
    Bt = 210,
    Vt = 64,
    Ht = 34,
    Ut = 52,
    Wt = 70,
    Gt = class {
      canvas;
      ctx;
      off = document.createElement(`canvas`);
      offctx = this.off.getContext(`2d`);
      img;
      img32;
      lut = new Uint32Array(128);
      browserTint = document.querySelector(`meta[name="theme-color"]`);
      fpx = 3;
      dpr = 1;
      cols = 0;
      rows = 0;
      vcols = 0;
      vrows = 0;
      W = 0;
      H = 0;
      VW = 0;
      VH = 0;
      scene;
      old;
      out;
      force;
      asked;
      level;
      oldLevel;
      turned;
      laid = [];
      lifted = [];
      stale = !0;
      g;
      theme = O[0];
      reducedMotion = matchMedia(`(prefers-reduced-motion: reduce)`).matches;
      tr = { on: !1, t0: 0, ox: 0, oy: 0, x0: 0, y0: 0, x1: 0, y1: 0, k: 9 };
      constructor(e) {
        ((this.canvas = e),
          (this.ctx = e.getContext(`2d`, { alpha: !1 })),
          this.applyTheme(this.theme, !1),
          this.resize());
      }
      resize() {
        let e = window.innerWidth,
          t = window.innerHeight;
        this.dpr = window.devicePixelRatio || 1;
        let n = Math.min(e, t),
          r = e >= 2600 ? 36 : n < zt ? 20 : 24;
        this.fpx = Math.max(
          1,
          Math.min(
            Math.round((r / A) * this.dpr),
            Math.floor((n * this.dpr) / Bt),
          ),
        );
        let i = this.fpx * A;
        ((this.canvas.width = Math.ceil(e * this.dpr)),
          (this.canvas.height = Math.ceil(t * this.dpr)),
          (this.canvas.style.width = e + `px`),
          (this.canvas.style.height = t + `px`),
          (this.cols = Math.ceil(this.canvas.width / i)),
          (this.rows = Math.ceil(this.canvas.height / i)),
          (this.vcols = Math.floor(this.canvas.width / i)),
          (this.vrows = Math.floor(this.canvas.height / i)),
          (this.W = this.cols * A),
          (this.H = this.rows * A),
          (this.VW = Math.floor(this.canvas.width / this.fpx)),
          (this.VH = Math.floor(this.canvas.height / this.fpx)));
        let a = this.W * this.H;
        ((this.scene = new Uint8Array(a)),
          (this.old = new Uint8Array(a)),
          (this.out = new Uint8Array(a)),
          (this.force = new Uint8Array(this.cols * this.rows)),
          (this.asked = new Uint8Array(this.cols * this.rows)),
          (this.level = new Uint8Array(this.cols * this.rows)),
          (this.oldLevel = new Uint8Array(this.cols * this.rows)),
          (this.turned = new Uint8Array(this.cols * this.rows)),
          (this.g = new se(this.scene, this.W, this.H)),
          (this.off.width = this.W),
          (this.off.height = this.H),
          (this.img = this.offctx.createImageData(this.W, this.H)),
          (this.img32 = new Uint32Array(this.img.data.buffer)),
          (this.tr.on = !1),
          (this.laid = []),
          (this.stale = !0));
      }
      toCell(e, t) {
        return [
          Math.floor((e * this.dpr) / this.fpx),
          Math.floor((t * this.dpr) / this.fpx),
        ];
      }
      applyTheme(e, t, n = 0, r = 0) {
        for (let e = 0; e < Vt; e++) this.lut[Vt + e] = this.lut[e];
        for (let t = 0; t < 8; t++) this.lut[t] = k(e.slots[t]);
        (O.forEach((e, t) => (this.lut[8 + t] = k(e.slots[0]))),
          e.land.forEach((e, t) => (this.lut[17 + t] = k(e))),
          (this.lut[32] = k(e.trail)));
        ravenColors.forEach(
          (color, index) => (this.lut[33 + index] = k(color)),
        );
        skylineColors.forEach(
          (color, index) => (this.lut[39 + index] = k(color)),
        );
        let i = 22;
        if (
          ([0, 0.14, 0.3, 0.62].forEach((t, n) => {
            for (let r of e.cloud.slice(0, n < 2 ? 3 : 2))
              this.lut[i++] = k(Rt(r, e.slots[0], t));
          }),
          (this.lut[12] = k(`#FF5C93`)),
          (this.lut[13] = k(`#FF8A3D`)),
          (this.lut[14] = k(`#45D4F5`)),
          (this.lut[15] = k(`#8F6BFF`)),
          (this.lut[16] = k(`#FFE45C`)),
          t && this.out)
        ) {
          this.ripple(n, r);
          for (let e = 0; e < this.old.length; e++)
            this.old[e] = (this.old[e] & 63) | Vt;
        }
        ((this.theme = e),
          (this.stale = !0),
          (document.documentElement.style.background = e.slots[0]),
          this.browserTint && (this.browserTint.content = e.slots[0]));
      }
      ripple(e, t, n, r = 9) {
        if (this.reducedMotion) return;
        (this.old.set(this.out),
          this.oldLevel.set(this.level),
          (this.lifted = this.laid));
        let i = this.tr;
        ((i.on = !0),
          (i.t0 = performance.now()),
          (i.ox = e),
          (i.oy = t),
          (i.k = r),
          (i.x0 = n ? n.x : 0),
          (i.y0 = n ? n.y : 0),
          (i.x1 = n ? n.x + n.w : this.cols),
          (i.y1 = n ? n.y + n.h : this.rows));
      }
      begin() {
        return (
          this.scene.fill(0),
          this.force.fill(0),
          this.g.unclip(),
          this.g
        );
      }
      sharpen(e, t, n, r, i) {
        let a = Math.min(this.cols, e + n),
          o = Math.min(this.rows, t + r);
        for (let n = Math.max(0, t); n < o; n++)
          for (let t = Math.max(0, e); t < a; t++)
            this.force[n * this.cols + t] = i;
      }
      detect(e, t, n) {
        let r = this.W,
          i = n * A * r + t * A,
          a = this.blk;
        for (let t = 0; t < 4; t++)
          for (let n = 0; n < 4; n++) {
            let o = i + t * 3 * r + n * 3,
              s = e[o];
            for (let t = 0; t < 3; t++) {
              let n = o + t * r;
              if (e[n] !== s || e[n + 1] !== s || e[n + 2] !== s) return 3;
            }
            a[t * 4 + n] = s;
          }
        for (let e = 0; e < 4; e++) {
          let t = (e >> 1) * 8 + (e & 1) * 2;
          if (a[t + 1] !== a[t] || a[t + 4] !== a[t] || a[t + 5] !== a[t])
            return 2;
        }
        return a[0] === a[2] && a[0] === a[8] && a[0] === a[10] ? 0 : 1;
      }
      blk = new Uint8Array(16);
      counts = new Uint16Array(128);
      coarsen(e, t, n, r) {
        let i = this.W,
          a = A >> r,
          o = t * A,
          s = n * A,
          c = this.counts,
          l = a * a * 0.2;
        for (let t = 0; t < A; t += a)
          for (let n = 0; n < A; n += a) {
            c.fill(0);
            for (let r = 0; r < a; r++) {
              let l = (s + t + r) * i + o + n;
              for (let t = 0; t < a; t++) c[e[l + t]]++;
            }
            let r = 0;
            for (let e = 1; e < 128; e++) c[e] > c[r] && (r = e);
            let u = -1;
            for (let e = 0; e < 128; e++)
              e !== r && c[e] > 0 && (u < 0 || c[e] > c[u]) && (u = e);
            let d = u >= 0 && a * a - c[r] >= l ? u : r;
            for (let e = 0; e < a; e++) {
              let r = (s + t + e) * i + o + n;
              this.out.fill(d, r, r + a);
            }
          }
      }
      compose(e) {
        let {
            cols: t,
            rows: n,
            W: r,
            scene: i,
            old: a,
            out: o,
            level: s,
            force: c,
            oldLevel: l,
            turned: u,
            tr: d,
          } = this,
          f = !1;
        for (let p = 0; p < n; p++)
          for (let n = 0; n < t; n++) {
            let m = p * t + n,
              h = i,
              g = 3,
              _ = c[m];
            if (d.on && n >= d.x0 && n < d.x1 && p >= d.y0 && p < d.y1) {
              let t = Math.hypot(n - d.ox, p - d.oy),
                r = e - d.t0 - t * d.k - S(n, p) * Wt;
              r < 102
                ? ((h = a),
                  (_ = l[m]),
                  r >= 0 && (g = 2 - ((r / Ht) | 0)),
                  (f = !0))
                : r < 258 && ((g = ((r - 102) / Ut) | 0), (f = !0));
            }
            u[m] = +(h === i);
            let v = this.detect(h, n, p),
              y = Math.min(Math.max(v, _), g);
            if (y < v) this.coarsen(h, n, p, y);
            else {
              let e = p * A * r + n * A;
              for (let t = 0; t < A; t++) {
                let n = e + t * r;
                o.set(h.subarray(n, n + A), n);
              }
            }
            s[m] = y;
          }
        d.on && !f && (d.on = !1);
      }
      get busy() {
        return this.tr.on;
      }
      unchanged(e) {
        let { scene: t, out: n, force: r, asked: i, laid: a } = this;
        if (this.tr.on || this.stale || e.length !== a.length) return !1;
        for (let t = 0; t < e.length; t++) {
          let n = e[t],
            r = a[t];
          if (
            n.moving ||
            n.img !== r.img ||
            n.x !== r.x ||
            n.y !== r.y ||
            n.w !== r.w ||
            n.h !== r.h ||
            n.sx !== r.sx ||
            n.sy !== r.sy ||
            n.sw !== r.sw ||
            n.sh !== r.sh ||
            n.cx !== r.cx ||
            n.cy !== r.cy ||
            n.cw !== r.cw ||
            n.ch !== r.ch
          )
            return !1;
        }
        for (let e = 0; e < r.length; e++) if (r[e] !== i[e]) return !1;
        for (let e = 0; e < t.length; e++) if (t[e] !== n[e]) return !1;
        return !0;
      }
      present(e, t = []) {
        if (this.unchanged(t)) return !1;
        (this.asked.set(this.force), (this.stale = !1), this.compose(e));
        let {
          out: n,
          img32: r,
          lut: i,
          ctx: a,
          fpx: o,
          cols: s,
          rows: c,
          level: l,
        } = this;
        for (let e = 0; e < n.length; e++) r[e] = i[n[e]];
        (this.offctx.putImageData(this.img, 0, 0),
          (a.imageSmoothingEnabled = !1),
          a.drawImage(
            this.off,
            0,
            0,
            this.W,
            this.H,
            0,
            0,
            this.W * o,
            this.H * o,
          ));
        let u = o * A,
          d = Math.max(1, Math.round(this.dpr)),
          f = Math.max(1, Math.round(this.dpr / 2)),
          [p, m, h] = this.theme.ruleAlpha;
        a.fillStyle = `rgba(${this.theme.rule},${p})`;
        for (let e = 0; e <= s; e++) a.fillRect(e * u, 0, d, c * u);
        for (let e = 0; e <= c; e++) a.fillRect(0, e * u, s * u, d);
        let g = new Path2D(),
          _ = new Path2D(),
          v = u / 2,
          y = u / 4;
        for (let e = 0; e < c; e++)
          for (let t = 0; t < s; t++) {
            let n = l[e * s + t];
            if (n < 1) continue;
            let r = t * u,
              i = e * u;
            (g.rect(r + v, i, f, u),
              g.rect(r, i + v, u, f),
              n < 2 ||
                (_.rect(r + y, i, f, u),
                _.rect(r + 3 * y, i, f, u),
                _.rect(r, i + y, u, f),
                _.rect(r, i + 3 * y, u, f)));
          }
        if (
          ((a.fillStyle = `rgba(${this.theme.rule},${m})`),
          a.fill(g),
          (a.fillStyle = `rgba(${this.theme.rule},${h})`),
          a.fill(_),
          this.tr.on)
        )
          for (let e of this.lifted) this.lay(e, 0);
        for (let e of t) this.lay(e, 1);
        return ((this.laid = t), !0);
      }
      lay(e, t) {
        let { ctx: n, fpx: r, cols: i } = this;
        if ((n.save(), n.beginPath(), !this.tr.on))
          n.rect(e.cx * r, e.cy * r, e.cw * r, e.ch * r);
        else {
          let a = e.cx + e.cw,
            o = e.cy + e.ch;
          for (let s = Math.floor(e.cy / A); s * A < o; s++)
            for (let c = Math.floor(e.cx / A); c * A < a; c++) {
              if (this.turned[s * i + c] !== t) continue;
              let l = Math.max(e.cx, c * A),
                u = Math.max(e.cy, s * A);
              n.rect(
                l * r,
                u * r,
                (Math.min(a, (c + 1) * A) - l) * r,
                (Math.min(o, (s + 1) * A) - u) * r,
              );
            }
        }
        (n.clip(),
          (n.imageSmoothingEnabled = !0),
          (n.imageSmoothingQuality = `medium`),
          n.drawImage(
            e.img,
            e.sx,
            e.sy,
            e.sw,
            e.sh,
            e.x * r,
            e.y * r,
            e.w * r,
            e.h * r,
          ),
          n.restore());
      }
    },
    Kt = 3,
    qt = 6e3,
    Jt = 2400,
    Yt = 1e3,
    Xt = new (class {
      name = new Lt(compactWordmark);
      size = [wordmarkWidth * Kt, this.name.tall * Kt];
      icons = !1;
      nextAt = qt;
      drawn = 0;
      draw(e, t, n, r) {
        let { g: i, wall: a, app: o, t: s } = e;
        (s - this.drawn > Yt &&
          (this.nextAt = Math.max(this.nextAt, s + qt / 2)),
          (this.drawn = s),
          s >= this.nextAt &&
            !a.busy &&
            !a.reducedMotion &&
            !o.opening &&
            (this.name.turning ||
              ((this.icons = !this.icons), this.name.shuffle(!this.icons)),
            this.name.turn(a, t, n, Kt),
            (this.nextAt =
              s + (this.name.turning ? 260 : this.icons ? Jt : qt))),
          this.name.draw(i, t, n, Kt, r));
      }
    })(),
    Zt = [
      `XX....XX`,
      `XXX..XXX`,
      `.XXXXXX.`,
      `..XXXX..`,
      `..XXXX..`,
      `.XXXXXX.`,
      `XXX..XXX`,
      `XX....XX`,
    ],
    Qt = [
      `X......`,
      `XX.....`,
      `XXX....`,
      `XXXX...`,
      `XXXXX..`,
      `XXXXXX.`,
      `XXXXXXX`,
      `XXXX...`,
      `XX.XX..`,
      `X..XX..`,
      `....XX.`,
    ];
  function $t(e, t, n) {
    let [r, i] = e.swatches[t ? `open` : `rest`],
      a = (e.chip * 12) / 2;
    return { x: r * 12 + (n % 2) * a, y: i * 12 + (n >> 1) * a, w: a, h: a };
  }
  function en(e, t, n) {
    let { x: r, y: i } = $t(e, t, n);
    return [Math.floor(r / 12), Math.floor(i / 12)];
  }
  function tn(e) {
    let { g: t, ui: n, L: r, app: i } = e,
      a = i.route !== `home`,
      o = -1;
    O.forEach((e, s) => {
      let { x: c, y: l, w: u, h: d } = $t(r, a, s),
        f = n.hit(c, l, u, d);
      (t.rect(c, l, u, d, 8 + s),
        f.hover && !n.touch && (o = s),
        f.click && (n.touch ? i.nextTheme() : i.setTheme(s, en(r, a, s))));
    });
    let { x: s, y: c, w: l } = $t(r, a, 0);
    (t.frame(s - 1, c - 1, 2 * l + 2, 2 * l + 2, 1, 1),
      t.rect(s + l, c, 1, 2 * l, 1),
      t.rect(s, c + l, 2 * l, 1, 1));
    let u = $t(r, a, i.theme),
      d = l / 3;
    if ((t.rect(u.x + d, u.y + d, d, d, 1), o >= 0)) {
      let { x: e, y: n } = $t(r, a, o);
      t.frame(e, n, l + 1, l + 1, 2, 4);
    }
    if (a) {
      let [e, a] = r.exit,
        o = e * 12,
        s = a * 12,
        c = n.hit(o, s, 24, 24);
      (c.hover && t.rect(o, s, 24, 24, 2),
        t.sprite(Zt, o, s, c.hover ? 3 : 1, 3),
        c.click && i.go(`home`, [e + 1, a + 1]));
      return;
    }
    let f = r.pad * 12,
      p = n.hit(f, 12, ...Xt.size);
    (Xt.draw(e, f, 12, p.hover ? 4 : 1), p.click && i.replayIntro());
    let [m, h] = r.toggle,
      g = r.chip * 12,
      _ = m * 12,
      v = h * 12,
      y = n.hit(_, v, g, g);
    (y.hover && t.rect(_, v, g, g, 2),
      t.frame(_ - 1, v - 1, g + 2, g + 2, 1, 1));
    let ee =
        i.backdrop === `skyline`
          ? skylineIcon
          : i.backdrop === `clouds`
            ? Ot
            : kt,
      te = Math.floor(g / ee.length),
      b = (g - ee.length * te) >> 1;
    (t.sprite(ee, _ + b, v + b, y.hover ? 3 : 1, te),
      y.click && i.nextBackdrop([m + r.chip / 2, h + r.chip / 2]));
  }
  function nn(e) {
    let { g: t, ui: n } = e;
    if (!(n.fx < 0 || n.touch)) {
      for (let e = -1; e <= 1; e++)
        for (let r = -1; r <= 1; r++)
          (r || e) && t.sprite(Qt, n.fx + r, n.fy + e, 0);
      t.sprite(Qt, n.fx, n.fy, 1);
    }
  }
  var j = 2,
    rn = 4,
    an = 600,
    on = 0.5,
    sn = 1500,
    cn = 1300,
    ln = 14,
    un = 8,
    M = 6,
    dn = 6,
    fn = 350,
    pn = 900,
    mn = 9e3,
    hn = 2200,
    gn = 1600,
    _n = { X: 1, o: 20, ":": 21, e: 0, "@": 0 },
    vn = { ..._n, "@": 1 },
    yn = { X: 3, o: 2, ":": 2, e: 3, "@": 3 },
    bn = { X: 1, o: 4 },
    xn = [0, 1, 2, 1],
    Sn = 3400,
    Cn = 46,
    wn = 9,
    Tn = [21, 0];
  function N(e, t, n, r, i = !1, a = _n) {
    e.paint(t, n, r, a, j, i);
  }
  var En = {
      rex: { art: ke, pace: 3.6, stride: 2.2, turns: 1, stamps: !0 },
      long: { art: Pe, pace: 3, stride: 2.2, turns: 2 },
      steg: { art: Fe, pace: 2.2, stride: 2.2, turns: 2 },
      club: { art: Ue, pace: 2, stride: 2.4, turns: 2 },
      crest: { art: Re, pace: 3.8, stride: 2.8, turns: 2 },
      tall: { art: Je, pace: 2.6, stride: 2.6, turns: 2, slide: 8 },
      horn: { art: ze, pace: 2.6, stride: 2.6, turns: 2 },
      baby: { art: Ie, pace: 3, stride: 2, turns: 1, stamps: !0 },
      raptor: { art: Xe, pace: 15, stride: 3.2, turns: 2, dashes: !0 },
      spike: { art: Be, pace: 2.4, stride: 2.4, turns: 2 },
    },
    Dn = (e) => En[e].art.stand[0].length,
    On = [`eeeee`, `eXXXe`, `eXeXe`, `eXXXe`, `eeeee`],
    kn = [`.X.`, `.X.`, `XXX`, `XXo`, `.X.`],
    An = {
      rex: { eye: [14, 0], sweat: [7, -1] },
      long: { eye: [18, 1], sweat: [13, -1] },
      steg: { eye: [23, 7], sweat: [25, 1] },
      club: { eye: [36, 8], sweat: [36, 1] },
      crest: { eye: [30, 4], sweat: [21, 5] },
      tall: { eye: [24, 2], sweat: [18, -1] },
      horn: { eye: [32, 8], sweat: [20, 0] },
      baby: { eye: [21, 5], sweat: [14, -3] },
      raptor: { eye: [34, 1], sweat: [26, -1] },
      spike: { eye: [28, 11], sweat: [33, 5] },
    },
    jn = [yt, yt, yt, ct, gt, ht, ut, vt, D],
    P = (e, t) => e + Math.random() * (t - e),
    Mn = (e) => e[Math.floor(Math.random() * e.length)],
    F = (e) => Math.round(e / j) * j,
    Nn = [
      [0.099, 0.274, !0],
      [0.207, 0.356, !1],
      [0.137, 0.505, !1],
      [0.041, 0.573, !1],
      [0.192, 0.846, !1],
      [0.587, 0.88, !1],
      [0.796, 0.238, !1],
      [0.962, 0.154, !1],
      [0.771, 0.531, !1],
      [0.833, 0.642, !1],
      [0.955, 0.511, !0],
    ],
    Pn = class {
      wall;
      g;
      shrink = 1;
      W = 0;
      ground = 0;
      moonTop = 0;
      short = !1;
      squat = !1;
      land = 0;
      cam = 0;
      pan = null;
      hills;
      hillW = 0;
      hillRoom = 0;
      soil;
      soilH = 0;
      volcano = { x: 0, h: 0 };
      pond = { x: 0, rx: 0, depth: 0 };
      props = [];
      hot = null;
      dinos = [];
      fallen = [];
      returns = [];
      flutter = [];
      visitor = { state: `rest`, x: 0, y: 0, vx: 0, vy: 0, until: 0, dir: 1 };
      perch = [0, 0];
      swimmer = { x: 0, dir: 1, state: `swim`, until: 0, sunk: 0, fall: 0 };
      fish = null;
      fishAt = 0;
      flyer = {
        state: `perch`,
        px: 0,
        py: 0,
        span: 0,
        lift: 0,
        u: 0,
        until: 0,
        look: 1,
      };
      munchAt = 0;
      craters = [];
      graves = [];
      meteors = [];
      blasts = [];
      bits = [];
      heldSince = -1;
      frame = 0;
      constructor(e, t) {
        ((this.wall = e), this.rebuild(t));
      }
      rebuild(e) {
        let { wall: t } = this;
        ((this.shrink = e.small ? 2 : 1),
          (this.g = e.small ? new ce(t.g.buf, t.W, t.H) : t.g));
        let n = t.vrows * 12 * this.shrink;
        this.W = t.W * this.shrink;
        let r =
          Math.min(6, Math.max(4, Math.round(t.vrows * 0.17))) *
          6 *
          this.shrink;
        this.ground = n - r;
        let i = t.vrows * (e.small ? 4 / 3 : 1);
        ((this.short = i < 32),
          (this.squat = i < 28),
          (this.moonTop =
            t.vrows > t.vcols
              ? F((e.top + 0.5) * 12 * this.shrink)
              : F(0.388 * this.ground) - Et.length),
          (this.pan = null),
          (this.cam = this.land * this.W));
        let a = this.W >= an,
          o = F(
            Math.min(
              0.3 * this.W,
              Math.max(a ? 96 : 72, Math.min(130, 0.15 * this.W)),
            ),
          );
        ((this.pond = {
          x: F(this.W + (a ? 0.71 : 0.66) * this.W),
          rx: o,
          depth: Math.min(16, r - 12),
        }),
          this.paintBack(),
          this.place(),
          (this.craters = []),
          (this.graves = []),
          (this.meteors = []),
          (this.blasts = []),
          (this.bits = []),
          (this.returns = []),
          (this.fallen = []),
          (this.fish = null),
          (this.heldSince = -1));
      }
      paintBack() {
        let e = this.W,
          t = e * rn;
        ((this.hillRoom = this.short ? 100 : 150),
          (this.hillW = e + Math.ceil(3 * e * on) + j),
          (this.hills = new Uint8Array(this.hillW * this.hillRoom).fill(255)));
        let n = new se(this.hills, this.hillW, this.hillRoom),
          r = (this.squat ? 34 : this.short ? 44 : 62) * j,
          i = F(3 * e * on + 0.79 * e);
        this.volcano = { x: i, h: r - 6 };
        for (let e = 0; e < this.hillW; e += j) {
          let t =
              (46 +
                13 * Math.sin(e * 0.0098 + 0.7) +
                8 * Math.sin(e * 0.0241 + 2.2) +
                4 * Math.sin(e * 0.057 + 4.1)) *
              (this.short ? 0.6 : 1),
            a = Math.abs(e + 1 - i),
            o =
              a < 10
                ? r - (a < 6 ? 4 : 3) * j
                : r -
                  6 -
                  (a - 10) * (a < 30 ? 1.7 : 1.15) -
                  (a < 30 ? 0 : 16.5);
          ((t = F(Math.max(t, o))), n.rect(e, this.hillRoom - t, j, t, 17));
        }
        ((this.soilH = this.wall.H * this.shrink - this.ground),
          (this.soil = new Uint8Array(t * this.soilH)));
        let a = new se(this.soil, t, this.soilH);
        (a.rect(0, 0, t, 2, 1),
          a.rect(0, 2, t, 4, 20),
          a.rect(0, M, t, this.soilH - M, 18));
        for (let e = M; e < this.soilH; e += j) {
          let n = (e - M) / j,
            r = n < 5 ? 0.8 - n * 0.17 : 0.01;
          for (let n = 0; n < t; n += j) {
            let t = S(n / j, e / j);
            t < r ? a.rect(n, e, j, j, 19) : t > 0.992 && a.rect(n, e, j, j, 0);
          }
        }
        for (
          let e = 30 + S(1, 9) * 60;
          e < t;
          e += 70 + S(Math.floor(e), 5) * 90
        )
          a.sprite(wt, F(e), M + F(8 + S(Math.floor(e), 2) * 6), 19, j);
        this.soilH - M >= 30 &&
          (a.sprite(St, F(e + 0.27 * e), 18, 19, j),
          a.sprite(xt, F(3 * e + 0.52 * e), 20, 19, j));
        let { x: o, rx: s, depth: c } = this.pond;
        for (let e = -s; e < s; e += j) {
          let t = F(c * Math.sqrt(1 - (Math.abs(e + 1) / s) ** 2.6));
          if (t < j) continue;
          let n = o + e;
          (a.rect(n, 0, j, t, 19),
            a.rect(n, 0, j, 2, 21),
            a.rect(n, t, j, 2, 1),
            a.rect(n, t + 2, j, 4, 20),
            a.rect(n, t + M, j, j, 18));
          for (let e = 4; e < t - j; e += j)
            S(n / j, e) < 0.05 && a.rect(n, e, 4, j, 21);
        }
      }
      place() {
        let e = this.W;
        ((this.props = []), (this.dinos = []));
        let t = e >= an,
          n = (t, n, r, i = {}) => {
            this.props.push({
              art: n,
              x: t * e + F(r),
              flip: !1,
              soft: !1,
              food: !1,
              backAt: 0,
              trunk: 0,
              lean: 0,
              root: [0, 0],
              broad: !1,
              sign: 0,
              roost: !1,
              ...i,
            });
          },
          r = (t, n, r, i, a, o) => {
            this.dinos.push(this.hatch(n, t * e + r, i, t * e + a, t * e + o));
          },
          i = (...e) => {
            t && n(...e);
          },
          a = (...e) => {
            t && r(...e);
          },
          o = { soft: !0 },
          s = { soft: !0, food: !0 },
          c = Math.max(34, 0.06 * e),
          l = Math.min(e - 34, 0.945 * e),
          u = 0.11 * e,
          d = 0.89 * e;
        {
          let t = Math.max(46, 0.078 * e),
            a = Math.min(e - 44, 0.94 * e);
          (n(0, it.art, t, {
            trunk: this.short ? 30 : 48,
            lean: 4,
            root: it.root,
          }),
            n(0, ot, t - 16),
            i(0, D, t + 28, s),
            n(0, ct, 0.127 * e + 10, o),
            i(0, D, 0.155 * e + 12, s),
            n(0, D, 0.273 * e, s),
            i(0, lt, 0.329 * e, o),
            n(0, ct, 0.397 * e, o),
            i(0, D, 0.435 * e, s),
            n(0, D, 0.548 * e, s),
            i(0, D, 0.618 * e, s),
            i(0, ct, 0.769 * e, o),
            i(0, D, 0.8 * e, s));
          let c = Math.min(0.863 * e, a - 56);
          (n(0, dt, c, { sign: 1, roost: !0 }),
            (this.perch = [F(c) + 8, this.ground - (dt.length - 1) * j]),
            (this.visitor = {
              state: `rest`,
              x: this.perch[0],
              y: this.perch[1],
              vx: 0,
              vy: 0,
              until: 0,
              dir: 1,
            }),
            n(0, ut, a - 24, o),
            n(0, at.art, a, {
              trunk: this.short ? 20 : 30,
              lean: -4,
              root: at.root,
            }),
            n(0, st, a + 16),
            r(0, `long`, 0.2 * e, 1, u, d),
            r(0, `steg`, 0.49 * e, 1, u, d),
            r(0, `rex`, 0.67 * e, -1, u, d));
        }
        {
          let t = this.pond.x - e,
            s = t - this.pond.rx;
          (n(1, dt, c, { sign: -1, flip: !0 }),
            n(1, ht, 0.135 * e + 8),
            i(1, D, 0.215 * e, o),
            n(1, ct, 0.29 * e, o),
            i(1, _t, 0.37 * e, o),
            i(1, D, 0.44 * e, o),
            n(1, vt, s - 40, o),
            n(1, mt, s - 6),
            n(1, mt, t + this.pond.rx + 10, { flip: !0 }),
            n(1, dt, l, { sign: 1 }),
            n(1, st, e + 6),
            a(1, `club`, 0.2 * e, 1, u, s - 44),
            r(1, `crest`, Math.min(0.42 * e, s - 44), -1, u, s - 44),
            (this.swimmer = {
              x: this.pond.x,
              dir: 1,
              state: `swim`,
              until: performance.now() + P(4e3, 9e3),
              sunk: 0,
              fall: 0,
            }),
            (this.fishAt = performance.now() + P(5e3, 11e3)));
        }
        {
          let t = F(Math.max(124, 0.17 * e)),
            s = this.squat ? 18 : this.short ? 24 : 36;
          (n(2, dt, c, { sign: -1, flip: !0 }),
            n(2, ft.art, t, { trunk: s, root: ft.root, broad: !0 }),
            n(2, vt, t + 20, o),
            i(2, vt, t - 18, o),
            n(2, gt, 0.36 * e + 30, o),
            i(2, D, 0.47 * e, o),
            n(2, ct, 0.55 * e, o),
            i(2, D, 0.66 * e, o),
            i(2, ct, 0.74 * e, o),
            n(2, _t, 0.82 * e, o),
            i(2, gt, 0.9 * e, o),
            n(2, dt, l, { sign: 1 }),
            (this.munchAt = 2 * e + t + 74),
            r(2, `tall`, t + 170, -1, t + 60, d),
            a(2, `horn`, 0.66 * e, -1, t + 150, d));
          let u = this.short ? 12 : 18,
            f = 2 * e + t - 53,
            p = this.ground - (u + 5) * j,
            m = this.squat
              ? 78
              : this.short
                ? 92
                : Math.min(170, this.ground * 0.3);
          this.flyer = {
            state: `perch`,
            px: f,
            py: p,
            span: 2 * e + 0.84 * e - f,
            lift: Math.max(6, m - (u + 5 + 8 + 14) * j),
            u: 0,
            until: performance.now() + P(3500, 7e3),
            look: -1,
          };
        }
        {
          let t = 0.25 * e;
          (n(3, dt, c, { sign: -1, flip: !0 }),
            n(3, gt, 0.135 * e + 6, o),
            n(3, bt, t),
            i(3, D, t + 40, o),
            i(3, _t, 0.4 * e, o),
            n(3, D, 0.5 * e, o),
            n(3, ut, 0.61 * e, o),
            i(3, ct, 0.7 * e, o),
            i(3, D, 0.78 * e, o),
            n(3, gt, e - 96, o),
            n(3, ot, e - 40, { flip: !0 }),
            r(3, `baby`, t + 60, -1, t + 44, t + 150),
            a(3, `spike`, 0.56 * e, 1, t + 60, 0.87 * e),
            r(3, `raptor`, 0.8 * e, -1, t + 60, 0.87 * e));
        }
        this.flutter = [
          { x: 0.305 * e, high: 80 },
          { x: 0.75 * e, high: 70 },
          { x: e + 0.3 * e, high: 74 },
          { x: 2 * e + 0.62 * e, high: 78 },
          { x: 3 * e + 0.45 * e, high: 72 },
        ];
      }
      hatch(e, t, n, r, i) {
        let a = performance.now();
        return {
          kind: e,
          x: t,
          dir: n,
          state: `walk`,
          until: a + P(2500, 7e3),
          walked: P(0, 4),
          hop: 0,
          rise: 0,
          lo: r,
          hi: i,
          goal: null,
          meal: null,
          blinkAt: a + P(1e3, 6e3),
          sight: null,
          sawAt: 0,
        };
      }
      shift(e, t) {
        let n = Math.max(0, Math.min(3, this.land + e));
        n === this.land ||
          this.pan ||
          ((this.land = n),
          this.wall.reducedMotion
            ? (this.cam = n * this.W)
            : (this.pan = { from: this.cam, to: n * this.W, t0: t }));
      }
      update(e, t, n) {
        if ((this.frame++, this.wall.reducedMotion && (e = 0), this.pan)) {
          let e = Math.min(1, (t - this.pan.t0) / sn),
            n = e < 0.5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2;
          ((this.cam = F(this.pan.from + (this.pan.to - this.pan.from) * n)),
            e >= 1 && (this.pan = null));
        }
        this.hot = null;
        for (let e of this.props) {
          if (!e.sign) continue;
          let r = e.art[0].length * j,
            i = e.art.length * j,
            a = 1 / this.shrink,
            o = n.hit(
              (e.x - this.cam - r / 2 - 4) * a,
              (this.ground - i - 6) * a,
              (r + 8) * a,
              (i + 6 + M) * a,
            );
          (o.hover && (this.hot = e), o.click && this.shift(e.sign, t));
        }
        for (let e of this.props) e.backAt && t >= e.backAt && (e.backAt = 0);
        for (let e = this.returns.length - 1; e >= 0; e--) {
          let n = this.returns[e];
          if (t < n.at) continue;
          let r =
              (n.hi < this.pond.x && n.lo > this.pond.x - this.W) ||
              Math.random() < 0.5,
            i = Math.floor(n.lo / this.W) * this.W;
          (this.dinos.push(
            this.hatch(
              n.kind,
              r ? i - 50 : i + this.W + 50,
              r ? 1 : -1,
              n.lo,
              n.hi,
            ),
          ),
            this.returns.splice(e, 1));
        }
        for (let e of this.fallen) {
          let n = En[e.kind];
          if (!e.down && t >= e.at + fn + pn) {
            e.down = !0;
            let t = n.art.dead[0].length * j * 0.5;
            for (let n = 0; n < 12; n++)
              this.bits.push({
                x: e.x + P(-t, t),
                y: this.ground - 2,
                vx: P(-34, 34),
                vy: P(-46, -12),
                life: 0,
                max: P(0.3, 0.65),
                c: 21,
                px: j,
                pull: 120,
              });
          }
          if (!e.grave && t >= e.at + fn + pn + mn - hn) {
            let r = this.lying(e)[0],
              i = F(
                Math.max(18, Math.min(30, n.art.dead[0].length * j * 0.32)),
              );
            ((e.grave = {
              x: r,
              rx: i,
              high: i > 24 ? 8 : 6,
              at: t,
              art: Mn(jn),
              flip: Math.random() < 0.5,
            }),
              this.graves.push(e.grave),
              this.graves.length > un && this.graves.shift());
            for (let e of this.craters)
              !e.shut && Math.abs(e.x - r) < e.rx + i && (e.shut = t);
          }
        }
        ((this.craters = this.craters.filter(
          (e) => !e.shut || t < e.shut + hn,
        )),
          (this.fallen = this.fallen.filter(
            (e) =>
              t < e.at + fn + pn + mn ||
              (this.returns.push({
                at: t + P(2500, 5e3),
                kind: e.kind,
                lo: e.lo,
                hi: e.hi,
              }),
              !1),
          )));
        for (let n of this.dinos) this.live(n, e, t);
        (this.swim(e, t), this.fly(e, t));
        for (let n of this.meteors) {
          n.t += e;
          let [r, i] = this.where(n),
            a = 1 / Math.hypot(n.ix - n.sx, n.iy - n.sy),
            o = (n.ix - n.sx) * a,
            s = (n.iy - n.sy) * a;
          for (let e = 0; e < 2; e++)
            this.bits.push({
              x: r - o * n.r * P(1, 3) + P(-n.r, n.r) * 0.5,
              y: i - s * n.r * P(1, 3) + P(-n.r, n.r) * 0.5,
              vx: -o * P(10, 50) + P(-12, 12),
              vy: -s * P(10, 50) + P(-12, 12),
              life: 0,
              max: P(0.25, 0.7),
              c: Mn([16, 13, 13, 12]),
              px: n.r > 9 ? 3 : 2,
              pull: 0,
            });
          n.t >= n.dur && this.strike(n, t);
        }
        this.meteors = this.meteors.filter((e) => e.t < e.dur);
        for (let t of this.blasts) t.t += e;
        this.blasts = this.blasts.filter((e) => e.t < 0.7);
        for (let t of this.bits)
          ((t.life += e),
            (t.vy += t.pull * e),
            (t.x += t.vx * e),
            (t.y += t.vy * e));
        ((this.bits = this.bits.filter((e) => e.life < e.max)),
          this.visit(e, t));
      }
      nose() {
        let e = this.dinos.find(
          (e) =>
            e.kind === `rex` && this.landOf(e.x) === this.landOf(this.perch[0]),
        );
        if (!e || (e.state !== `walk` && e.state !== `idle`)) return null;
        let t = ke.stand,
          n = e.dir > 0 ? Tn[0] : t[0].length - 1 - Tn[0];
        return {
          x: F(e.x - (t[0].length * j) / 2) + n * j + 1,
          y: this.ground - (t.length - Tn[1]) * j - F(e.hop),
          rex: e,
        };
      }
      visit(e, t) {
        let n = this.visitor,
          [r, i] = this.perch,
          a = (e, t, r) => {
            ((n.x = e), (n.y = t), (n.dir = r));
          };
        if (this.wall.reducedMotion) {
          ((n.state = `rest`), (n.until = 0), a(r, i, 1));
          return;
        }
        let o = this.nose(),
          s = (t, r) => {
            let i = Math.hypot(t - n.x, r - n.y);
            return (
              i <= Cn * e ||
              ((n.dir = t >= n.x ? 1 : -1),
              (n.x += ((t - n.x) / i) * Cn * e),
              (n.y += ((r - n.y) / i) * Cn * e),
              !1)
            );
          };
        switch (n.state) {
          case `rest`:
            (a(r, i, 1),
              n.until
                ? t >= n.until && o && (n.state = `out`)
                : (n.until = t + P(5e3, 11e3)));
            break;
          case `out`:
            o
              ? s(o.x, o.y) &&
                ((n.state = `sit`), (n.until = t + P(2600, 5200)))
              : (n.state = `back`);
            break;
          case `sit`:
            if (o && t < n.until) {
              a(o.x, o.y, o.rex.dir);
              break;
            }
            if (o) {
              o.rex.hop === 0 && (o.rex.rise = 38);
              for (let e = 0; e < 8; e++)
                this.bits.push({
                  x: o.x + n.dir * P(2, 8),
                  y: o.y + P(4, 10),
                  vx: n.dir * P(40, 95),
                  vy: P(-22, 6),
                  life: 0,
                  max: P(0.3, 0.6),
                  c: Mn([1, 20]),
                  px: j,
                  pull: 0,
                });
            }
            ((n.state = `blown`),
              (n.vx = n.dir * P(130, 170)),
              (n.vy = -P(60, 90)),
              (n.until = t + 900));
            break;
          case `blown`: {
            ((n.x += n.vx * e), (n.y += n.vy * e));
            let r = Math.exp(-3.2 * e);
            ((n.vx *= r), (n.vy *= r), t >= n.until && (n.state = `back`));
            break;
          }
          case `back`:
            s(r, i) && ((n.state = `rest`), (n.until = 0));
        }
      }
      live(e, t, n) {
        let r = En[e.kind],
          i = (n) => {
            ((e.x += e.dir * n * j * t), (e.walked += n * t));
          };
        ((e.hop > 0 || e.rise > 0) &&
          ((e.hop = Math.max(0, e.hop + e.rise * t)),
          (e.rise -= 150 * t),
          e.hop === 0 && (e.rise = 0)),
          n >= e.blinkAt + 150 && (e.blinkAt = n + P(2200, 7e3)));
        let a = () => {
          ((e.state = `walk`),
            (e.until = n + (r.dashes ? P(900, 2600) : P(3e3, 9e3))),
            (e.goal = null),
            e.kind === `long` && Math.random() < 0.7 && this.findMeal(e),
            e.kind === `tall` &&
              Math.random() < 0.55 &&
              Math.abs(e.x - this.munchAt) > 6 &&
              ((e.goal = {
                x: this.munchAt,
                face: -1,
                then: `munch`,
                meal: null,
              }),
              (e.dir = this.munchAt >= e.x ? 1 : -1)));
        };
        switch (e.state) {
          case `walk`:
            if (
              (i(r.pace),
              this.dinos.find(
                (t) =>
                  t !== e &&
                  (t.x - e.x) * e.dir > 0 &&
                  Math.abs(t.x - e.x) < (Dn(e.kind) + Dn(t.kind)) * 0.5 * j,
              ))
            )
              ((e.dir = e.dir === 1 ? -1 : 1),
                (e.goal = null),
                (e.state = `idle`),
                (e.until = n + P(500, 1400)));
            else if (e.goal)
              e.goal.meal?.backAt
                ? (e.goal = null)
                : (e.goal.x - e.x) * e.dir <= 0 &&
                  ((e.dir = e.goal.face),
                  (e.state = e.goal.then),
                  (e.meal = e.goal.meal),
                  (e.until =
                    n + (e.state === `munch` ? P(3500, 6500) : P(2200, 3600))),
                  (e.goal = null));
            else if (n >= e.until) {
              let t = Math.random();
              t < 0.5 || r.dashes
                ? ((e.state = `idle`),
                  (e.until = n + (r.dashes ? P(1200, 3600) : P(900, 2800))),
                  r.dashes && t < 0.5 && (e.dir = e.dir === 1 ? -1 : 1),
                  r.stamps && Math.random() < 0.5 && (e.rise = 38))
                : (t < 0.75 && (e.dir = e.dir === 1 ? -1 : 1), a());
            }
            break;
          case `idle`:
            if (n < e.until) break;
            e.sight ? (e.state = `rush`) : a();
            break;
          case `rush`: {
            let r = e.sight;
            if (!r || !this.fallen.includes(r)) {
              ((e.sight = null), a());
              break;
            }
            let o = this.beside(e, r) - e.x;
            Math.abs(o) > 2
              ? ((e.dir = o > 0 ? 1 : -1),
                i(
                  Math.min(
                    80,
                    Math.max(18, Math.abs(o) / j / 0.9),
                    Math.abs(o) / j / Math.max(t, 0.001),
                  ),
                ))
              : ((e.dir = r.x >= e.x ? 1 : -1),
                (e.state = `gawk`),
                (e.sawAt = n),
                (e.until = n + P(4200, 5400)),
                (e.rise = 46),
                (e.hop = 0.01));
            break;
          }
          case `gawk`:
            (n >= e.until || !e.sight || !this.fallen.includes(e.sight)) &&
              ((e.sight = null), a());
            break;
          case `graze`:
            !e.meal || e.meal.backAt
              ? ((e.meal = null), a())
              : n >= e.until &&
                ((e.meal.backAt = n + P(1e4, 22e3)), (e.meal = null), a());
            break;
          case `munch`:
            (t > 0 &&
              Math.random() < t * 1.6 &&
              this.bits.push({
                x: e.x - Dn(`tall`) * j * 0.5 + P(-4, 8),
                y: this.ground - P(60, 70),
                vx: P(-8, 4),
                vy: P(6, 14),
                life: 0,
                max: P(1.1, 1.8),
                c: 20,
                px: j,
                pull: 24,
              }),
              n >= e.until && ((e.dir = 1), a()));
            break;
          case `flee`:
            (i(Math.max(r.pace * 3.4, 9)), n >= e.until && a());
        }
        e.state !== `rush` &&
          e.state !== `gawk` &&
          (e.x < e.lo && e.dir < 0 && (e.dir = 1),
          e.x > e.hi && e.dir > 0 && (e.dir = -1));
      }
      landOf(e) {
        return Math.floor(e / this.W);
      }
      beside(e, t) {
        let n = e.x < t.x ? -1 : 1,
          r = En[t.kind],
          i =
            (r.art.dead[0].length * 0.5 +
              (r.slide ?? 0) +
              Dn(e.kind) * 0.5 +
              3) *
            j;
        for (let n of this.dinos)
          n !== e &&
            n.sight === t &&
            n.x < t.x == e.x < t.x &&
            Math.abs(n.x - t.x) < Math.abs(e.x - t.x) &&
            (i += (Dn(n.kind) + 2) * j);
        let a = this.landOf(t.lo) * this.W,
          o = Dn(e.kind) * 0.5 * j,
          s = Math.max(a + o, Math.min(a + this.W - o, t.x + n * i));
        return (
          t.x < this.pond.x &&
            a === this.landOf(this.pond.x) * this.W &&
            (s = Math.min(s, this.pond.x - this.pond.rx - o)),
          s
        );
      }
      findMeal(e) {
        let t = null;
        for (let n of this.props)
          !n.food ||
            n.backAt ||
            n.x < e.lo ||
            n.x > e.hi ||
            Math.abs(n.x - e.x) < 36 ||
            ((!t || Math.abs(n.x - e.x) < Math.abs(t.x - e.x)) && (t = n));
        !t ||
          Math.abs(t.x - e.x) > this.W * 0.35 ||
          ((e.dir = t.x >= e.x ? 1 : -1),
          (e.goal = {
            x: t.x - e.dir * 14 * j,
            face: e.dir,
            then: `graze`,
            meal: t,
          }));
      }
      swim(e, t) {
        let n = this.swimmer,
          r = Math.max(0, this.pond.rx - 52),
          i = (e) => {
            for (let t = 0; t < e; t++)
              this.bits.push({
                x: n.x + P(-20, 20),
                y: this.ground - 2,
                vx: P(-40, 40),
                vy: P(-110, -40),
                life: 0,
                max: P(0.35, 0.7),
                c: Mn([1, 20, 21]),
                px: j,
                pull: 300,
              });
          };
        switch (n.state) {
          case `swim`:
            ((n.x += n.dir * 2.2 * j * e),
              n.x > this.pond.x + r && (n.dir = -1),
              n.x < this.pond.x - r && (n.dir = 1),
              t >= n.until && (n.state = `dive`));
            break;
          case `dive`:
            ((n.sunk += 20 * e),
              n.sunk >= 23 &&
                ((n.state = `under`), (n.until = t + P(1300, 2600))));
            break;
          case `under`:
            t >= n.until
              ? ((n.x = this.pond.x + P(-r, r)),
                (n.dir = Math.random() < 0.5 ? 1 : -1),
                Math.random() < 0.45
                  ? ((n.state = `leap`), (n.sunk = 23), (n.fall = -104))
                  : (n.state = `rise`))
              : e > 0 &&
                Math.random() < e * 3 &&
                this.bits.push({
                  x: n.x + P(-10, 10),
                  y: this.ground + 4,
                  vx: 0,
                  vy: -8,
                  life: 0,
                  max: 0.5,
                  c: 21,
                  px: j,
                  pull: 0,
                });
            break;
          case `rise`:
            ((n.sunk = Math.max(0, n.sunk - 16 * e)),
              n.sunk === 0 &&
                ((n.state = `swim`), (n.until = t + P(6e3, 13e3))));
            break;
          case `leap`: {
            let r = n.sunk;
            ((n.sunk += n.fall * e),
              (n.fall += 160 * e),
              r > 2 && n.sunk <= 2 && i(8),
              n.fall > 0 &&
                n.sunk >= 0 &&
                ((n.sunk = 0),
                i(12),
                (n.state = `swim`),
                (n.until = t + P(6e3, 13e3))));
            break;
          }
        }
        if (this.fish) {
          let t = this.fish.u;
          if (((this.fish.u += e / 0.8), t === 0 || this.fish.u >= 1)) {
            let e =
              this.fish.x + this.fish.dir * Math.min(1, this.fish.u) * 28 * j;
            for (let t = 0; t < 3; t++)
              this.bits.push({
                x: e,
                y: this.ground - 2,
                vx: P(-25, 25),
                vy: P(-70, -30),
                life: 0,
                max: 0.4,
                c: 1,
                px: j,
                pull: 300,
              });
          }
          this.fish.u >= 1 && (this.fish = null);
        } else if (e > 0 && t >= this.fishAt) {
          let e = Math.random() < 0.5 ? 1 : -1;
          ((this.fish = {
            x: this.pond.x - e * 14 * j + P(-r, r) * 0.6,
            dir: e,
            u: 0,
          }),
            (this.fishAt = t + P(7e3, 16e3)));
        }
      }
      fly(e, t) {
        let n = this.flyer;
        n.state === `perch`
          ? (e > 0 &&
              Math.random() < e * (n.look > 0 ? 0.6 : 0.2) &&
              (n.look = n.look === 1 ? -1 : 1),
            e > 0 && t >= n.until && ((n.state = `fly`), (n.u = 0)))
          : ((n.u += e / 16),
            n.u >= 1 &&
              ((n.state = `perch`),
              (n.look = -1),
              (n.until = t + P(7e3, 15e3))));
      }
      aloft(e) {
        let t = this.flyer,
          n = Math.sin(Math.PI * t.u),
          r =
            t.py -
            16 -
            t.lift * (0.7 * n + 0.3 * Math.sin(2 * Math.PI * t.u)) +
            3 * Math.sin(e * 0.004) * n;
        return [
          t.px + (t.span * (1 - Math.cos(2 * Math.PI * t.u))) / 2,
          r,
          t.u < 0.5 ? 1 : -1,
        ];
      }
      press(e) {
        this.heldSince = e;
      }
      cancel() {
        this.heldSince = -1;
      }
      release(e, t, n) {
        if (this.heldSince < 0) return;
        ((e *= this.shrink), (t *= this.shrink));
        let r = Math.min(1, (n - this.heldSince) / cn);
        this.heldSince = -1;
        let i = 4.5 + r * 7,
          a = this.ground,
          o = e,
          s = e;
        if (t < a - 4)
          for (
            let n = 0;
            n < 12 &&
            ((o = e + P(-0.6, 0.6) * (t - -24)),
            (s = o + ((e - o) * (a - -24)) / (t - -24)),
            !(s > 10 && s < this.W - 10));
            n++
          )
            o = s = e;
        else o = e + P(-0.5, 0.5) * (a - -24);
        let c = {
          sx: o + this.cam,
          sy: -24,
          ix: s + this.cam,
          iy: a,
          t: 0,
          dur: Math.min(1.1, Math.max(0.45, Math.hypot(s - o, a - -24) / 520)),
          r: i,
        };
        this.wall.reducedMotion ? this.strike(c, n) : this.meteors.push(c);
      }
      where(e) {
        let t = Math.min(1, e.t / e.dur),
          n = t * t;
        return [e.sx + (e.ix - e.sx) * n, e.sy + (e.iy - e.sy) * n];
      }
      strike(e, t) {
        let n = e.r * 1.7;
        this.blasts.push({ x: e.ix, r: n, t: 0 });
        let r = Math.abs(e.ix - this.pond.x) < this.pond.rx + n * 0.4;
        ((this.graves = this.graves.filter(
          (t) =>
            Math.abs(t.x - e.ix) > t.rx + n ||
            (this.scatter(t.x, this.ground - 10, 8), !1),
        )),
          r ||
            (this.craters.push({ x: e.ix, rx: n, depth: n * 0.45, shut: 0 }),
            this.craters.length > ln && this.craters.shift()));
        let i = Math.round(14 + n * 1.2);
        for (let t = 0; t < i; t++) {
          let t = P(-Math.PI * 0.95, -Math.PI * 0.05),
            i = P(50, 170);
          this.bits.push({
            x: e.ix + Math.cos(t) * n * 0.5,
            y: e.iy - 2,
            vx: Math.cos(t) * i,
            vy: Math.sin(t) * i,
            life: 0,
            max: P(0.5, 1.1),
            c: Mn(r ? [1, 20, 21, 21] : [19, 21, 1, 13, 16]),
            px: j,
            pull: 280,
          });
        }
        for (let r of this.props)
          !r.soft ||
            r.backAt ||
            Math.abs(r.x - e.ix) > n + 6 ||
            ((r.backAt = t + P(18e3, 4e4)),
            this.scatter(r.x, this.ground - 6, 6));
        let a = [];
        ((this.dinos = this.dinos.filter(
          (r) =>
            Math.abs(r.x - e.ix) >= n + Dn(r.kind) * 0.36 * j ||
            (a.push({
              kind: r.kind,
              x: r.x,
              dir: r.dir,
              at: t,
              lo: r.lo,
              hi: r.hi,
              down: !1,
              grave: null,
            }),
            !1),
        )),
          this.fallen.push(...a));
        for (let r of this.dinos) {
          let i = a.filter((e) => this.landOf(e.lo) === this.landOf(r.lo)),
            o = Math.abs(r.x - e.ix) < n * 4 + 150;
          (i.length || o) &&
            ((r.goal = null),
            (r.meal = null),
            (r.rise = 60),
            (r.hop = 0.01),
            i.length
              ? ((r.sight = i.reduce((e, t) =>
                  Math.abs(t.x - r.x) < Math.abs(e.x - r.x) ? t : e,
                )),
                (r.dir = r.sight.x >= r.x ? 1 : -1),
                (r.state = `idle`),
                (r.until = t + fn + pn + P(100, 450)))
              : ((r.sight = null),
                (r.state = `flee`),
                (r.dir = r.x >= e.ix ? 1 : -1),
                (r.until = t + P(1500, 2800))));
        }
        let o = this.swimmer;
        (Math.abs(e.ix - this.pond.x) < this.pond.rx + 200 &&
          (o.state === `swim` || o.state === `rise`) &&
          (o.state = `dive`),
          this.flyer.state === `perch` &&
            Math.abs(e.ix - this.flyer.px) < 0.5 * this.W &&
            (this.flyer.until = t));
        let s = 12 * this.shrink,
          c = Math.ceil(3 + (n / s) * 2.5),
          l = Math.floor((e.ix - this.cam) / s),
          u = Math.floor(e.iy / s);
        this.wall.ripple(
          l,
          u,
          { x: l - c, y: u - c, w: c * 2 + 1, h: c * 2 + 1 },
          5,
        );
      }
      scatter(e, t, n) {
        for (let r = 0; r < n; r++)
          this.bits.push({
            x: e + P(-14, 14),
            y: t + P(-12, 8),
            vx: P(-90, 90),
            vy: P(-180, -50),
            life: 0,
            max: P(0.5, 1),
            c: Mn([1, 1, 20]),
            px: j,
            pull: 300,
          });
      }
      drawLand(e, t) {
        let { g: n, W: r, ground: i, cam: a, shrink: o } = this,
          s = this.wall.reducedMotion,
          c = (e, n) =>
            t.some(
              (t) =>
                e >= (t.x - 6) * o &&
                e <= (t.x + t.w + 6) * o &&
                n >= (t.y - 6) * o &&
                n <= (t.y + t.h + 6) * o,
            );
        (Nn.forEach(([t, a, o], l) => {
          let u = F(t * r),
            d = F(a * i);
          if (c(u, d)) return;
          let f = (e / 1e3 + l * 1.37) % (4 + (l % 4) * 1.1);
          s || f > 0.5
            ? n.sprite(Dt[+!!o], u - (o ? j : 0), d - (o ? j : 0), 1, j)
            : o
              ? n.sprite(
                  Dt[f < 0.25 ? 0 : 2],
                  u - (f < 0.25 ? 0 : 4),
                  d - (f < 0.25 ? 0 : 4),
                  1,
                  j,
                )
              : n.sprite(Dt[0], u, d, 21, j);
        }),
          N(n, Et, F(0.88 * r) - Et[0].length, this.moonTop));
        let l = F(a * on),
          u = this.volcano.x - l;
        if (u > -80 && u < r + 80) {
          let t = i - this.volcano.h;
          for (let r = 0; r < 3; r++) {
            let i = s ? r / 3 + 0.2 : (e / 9e3 + r / 3) % 1;
            this.disc(
              n,
              u + Math.sin(i * 5 + r * 2) * 10 * i + 8 * i,
              t - 4 - i * (this.squat ? 26 : 44),
              (2.5 + i * (this.squat ? 3 : 5)) * j,
              17,
              1 - i * 0.9,
            );
          }
          !s &&
            Math.floor(e / 420) % 5 == 0 &&
            n.rect(F(u) - j, t + j, j, j, 13);
        }
        (n.blit(
          this.hills,
          this.hillW,
          l,
          0,
          r,
          this.hillRoom,
          0,
          i - this.hillRoom,
        ),
          n.blit(this.soil, r * rn, a, 0, r, this.soilH, 0, i));
        let { x: d, rx: f } = this.pond;
        if (d + f > a && d - f < a + r)
          for (let t = 0; t < 5; t++) {
            if (!s && Math.sin(e * 0.0013 + t * 2.1) < -0.35) continue;
            let r = 2 * f - 40,
              o =
                (((t * 0.23 + (s ? 0 : e * 18e-6 * (t % 2 ? 1 : -1))) % 1) +
                  1) %
                1;
            n.rect(F(d - f + 20 + o * r) - a, i, (2 + (t % 3)) * j, 2, 1);
          }
        for (let t of this.craters)
          if (!(t.x + t.rx < a || t.x - t.rx > a + r))
            for (let r = -t.rx; r < t.rx; r += j) {
              let o = F(t.x + r) - a,
                s = t.shut ? Math.max(0, 1 - (e - t.shut) / hn) : 1,
                c = F(
                  t.depth *
                    s *
                    Math.sqrt(Math.max(0, 1 - ((r + 1) / t.rx) ** 2)),
                );
              c <= 0 ||
                (n.rect(o, i, j, c, 0),
                n.rect(o, i + c, j, 2, 1),
                n.rect(o, i + c + 2, j, 4, 20),
                S(o + a, 7) < 0.3 &&
                  n.rect(o, i + c + M + F(S(o + a, 3) * 6), j, j, 0));
            }
      }
      butterfly(e, t, n, r) {
        this.g.paint(
          (this.shrink > 1 ? Tt.small : Tt.fine)[n],
          e,
          t,
          bn,
          this.shrink,
          r,
        );
      }
      drawLife(e) {
        let { g: t, ground: n, cam: r, W: i } = this,
          a = this.wall.reducedMotion,
          o = (e, t) => e + t > r && e - t < r + i,
          s = (e, i, a = !1, o = 0, s = _n) =>
            N(
              t,
              e,
              F(i - (e[0].length * j) / 2) - r,
              n - e.length * j - F(o),
              a,
              s,
            ),
          c = 0;
        for (let i of this.props) {
          if (i.backAt || !o(i.x, 110)) continue;
          if (i.sign) {
            let o = i === this.hot,
              l = !a && !o && (e + i.x * 3) % 5200 < 170;
            (s(i.art, i.x, i.flip, o || l ? j : 0, o ? yn : _n),
              (o || l) && t.rect(F(i.x) - j - r, n - j, 4, j, o ? 2 : 20),
              i.roost && (o || l) && (c = j));
            continue;
          }
          if (!i.trunk) {
            s(i.art, i.x, i.flip);
            continue;
          }
          let l = F(i.x) - r;
          if (i.broad) {
            for (let e = 0; e < i.trunk; e++) {
              let r = n - (e + 1) * j,
                i = e < 2 ? 2 - e : 0;
              (t.rect(l - (3 + i) * j, r, (7 + 2 * i) * j, j, 20),
                t.rect(l + 4, r, (2 + i) * j, j, 21),
                S(e, 3) < 0.3 && t.rect(l - (1 + (e % 2)) * j, r, 4, j, 21));
            }
            let e = this.short ? 12 : 18;
            N(t, pt, l - 6 - pt[0].length * j, n - (e + pt.length) * j, !0);
          } else {
            let e = (e) => Math.round(i.lean * (e / i.trunk) ** 1.4) * j;
            for (let r = 0; r < i.trunk; r++) {
              let a = Math.floor(r / dn),
                o = l + e(Math.min(i.trunk, a * dn + dn / 2)),
                s = n - (r + 1) * j,
                c = a === 0 ? j : 0;
              (t.rect(o - 4 - c, s, 8 + c, j, 20),
                t.rect(o + 4, s, j, j, 21),
                r % dn === 0 && a > 0 && t.rect(o, s, 4, j, 21),
                r % dn === 3 && a % 2 == 0 && t.rect(o - j, s, j, j, 1));
            }
          }
          let u = i.broad ? 0 : Math.round(i.lean) * j;
          N(t, i.art, l + u - i.root[0] * j, n - (i.trunk + i.root[1]) * j);
        }
        for (let c of this.fallen) {
          if (!o(c.x, 110)) continue;
          let l = En[c.kind],
            u = e - c.at,
            d = c.dir < 0;
          if (!a && u < fn)
            s(l.art.hit, c.x + (Math.floor(u / 60) % 2 ? j : -2), d);
          else if (!a && u < 1250) {
            let e = (u - fn) / pn,
              a = Math.round((l.turns * 90 * e * e) / 15) * 15,
              o = l.art.hit.length / 2,
              s =
                o +
                (l.art.dead.length / 2 - o) * e +
                (l.turns === 2 ? 9 : 2) * Math.sin(Math.PI * e);
            (t.clip(0, 0, i, n),
              this.spin(t, l.art.hit, F(c.x) - r, F(n - s * j), a, d),
              t.unclip());
          } else {
            let [e, o] = this.lying(c),
              d = a ? 0 : (u - 8050) / hn;
            if (d <= 0) s(l.art.dead, e, o, u < 1360 ? j : 0);
            else {
              let a = 1 - Math.round(d * 10) / 20;
              (t.clip(0, 0, i, n),
                this.shrunk(
                  t,
                  l.art.dead,
                  F(e) - r,
                  n + Math.round(l.art.dead.length * a * d * d) * j,
                  a,
                  o,
                ),
                t.unclip());
            }
          }
        }
        for (let s of this.graves) {
          if (!o(s.x, 60)) continue;
          let c = Math.min(1, (e - s.at) / hn);
          for (let e = -s.rx; e < s.rx; e += j) {
            let i = F(
              s.high * c * Math.sqrt(Math.max(0, 1 - ((e + 1) / s.rx) ** 2)),
            );
            if (i <= 0) continue;
            let a = F(s.x + e) - r;
            (t.rect(a, n - i, j, 2, 1), t.rect(a, n - i + 2, j, 4, 20));
            for (let e = n - i + M; e < n + M; e += j)
              t.rect(a, e, j, j, S((a + r) / j, e) < 0.7 ? 19 : 18);
          }
          let l = a ? 1 : (e - s.at - hn - 500) / gn;
          if (l <= 0) continue;
          let u = n - s.high + j;
          (t.clip(0, 0, i, u),
            N(
              t,
              s.art,
              F(s.x - (s.art[0].length * j) / 2) - r,
              u - Math.min(s.art.length, Math.ceil(s.art.length * l)) * j,
              s.flip,
            ),
            t.unclip());
        }
        for (let n of this.dinos) {
          if (!o(n.x, 60)) continue;
          let r = En[n.kind],
            i = r.art.stand;
          (n.state === `rush`
            ? (i = r.art.walk[Math.floor(e / 80) % 2])
            : n.state === `walk` || n.state === `flee`
              ? (i = r.art.walk[Math.floor(n.walked / r.stride) % 2])
              : n.state === `graze`
                ? (i = Pe.graze[Math.floor(e / 300) % 2])
                : n.state === `munch` &&
                  (i = Je.munch[Math.floor(e / 320) % 2]),
            s(i, n.x, n.dir < 0, n.hop, !a && e >= n.blinkAt ? vn : _n),
            n.state === `gawk` && this.fright(t, n, e));
        }
        let l = this.swimmer;
        if (o(this.pond.x, this.pond.rx + 40)) {
          if (l.state !== `under`) {
            let o =
                l.state === `swim` && !a
                  ? Math.round(0.6 + 0.6 * Math.sin(e * 0.0026))
                  : 0,
              s = F(l.x - (Ze[0].length * j) / 2) - r;
            if (
              (t.clip(0, 0, i, n),
              N(t, Ze, s, n - 42 + Math.round(l.sunk + o) * j, l.dir < 0),
              t.unclip(),
              l.sunk < 14 && l.sunk > -3)
            ) {
              let r = a ? 0 : Math.floor(e / 260) % 3,
                i = l.dir > 0 ? [s + 8, s + 62] : [s + 10, s + 64];
              (t.rect(i[0] - (3 + r) * j, n, 6, 2, 1),
                t.rect(i[1] + r * j, n, 6, 2, 1));
            }
          }
          if (this.fish) {
            let e = Math.min(1, this.fish.u),
              i = n - Math.sin(Math.PI * e) * 12 * j;
            i < n - 4 &&
              t.sprite(
                Ct,
                F(this.fish.x + this.fish.dir * e * 28 * j) - r,
                F(i) - 4,
                1,
                j,
                this.fish.dir < 0,
              );
          }
        }
        this.flutter.forEach((t, i) => {
          if (!o(t.x, 60)) return;
          let s = a ? 0 : e,
            c =
              t.x +
              30 * Math.sin(s * 7e-4 + i * 2) +
              9 * Math.sin(s * 0.0023 + i),
            l =
              n -
              (this.short ? 58 : t.high) +
              (this.short ? 3 : 9) * Math.sin(s * 0.0011 + i * 3) +
              4 * Math.sin(s * 0.0041);
          this.butterfly(
            F(c) - r,
            F(l),
            a ? 0 : xn[Math.floor(s / 110 + i) % xn.length],
            Math.cos(s * 7e-4 + i * 2) < 0,
          );
        });
        let u = this.visitor;
        if (o(u.x, 40)) {
          let t = u.state === `rest` || u.state === `sit`,
            n = e % Sn,
            i = t
              ? a || n < 2600
                ? 2
                : +(n < 2800 || n >= 3200)
              : xn[
                  Math.floor(e / (u.state === `blown` ? 55 : 110)) % xn.length
                ],
            o =
              u.state === `rest`
                ? c
                : t
                  ? 0
                  : Math.round(2 * Math.sin(e * 0.011));
          this.butterfly(
            Math.round(u.x) -
              (u.dir > 0 ? wn : Tt.fine[0][0].length - 1 - wn) -
              r,
            Math.round(u.y) - Tt.fine[0].length - o,
            i,
            u.dir < 0,
          );
        }
        let d = this.flyer;
        if (d.state === `perch`)
          o(d.px, 40) &&
            N(
              t,
              rt.perch,
              F(d.px) - r - (d.look < 0 ? 8 : 7) * j,
              d.py - 38,
              d.look < 0,
            );
        else {
          let [n, i, a] = this.aloft(e);
          o(n, 60) &&
            N(
              t,
              rt.fly[[0, 1, 2, 1][Math.floor(e / 120) % 4]],
              F(n) - r - (a < 0 ? 20 : 18) * j,
              F(i) - 26,
              a < 0,
            );
        }
        for (let e of this.blasts) {
          let i = e.t / 0.7,
            a = e.x - r;
          if (e.t < 0.07) this.disc(t, a, n - e.r * 0.3, e.r * 1.5, 6, 1);
          else if (i < 0.6) {
            let r = e.r * (0.7 + i * 1.5);
            (this.disc(t, a, n - r * 0.5, r, 13, 1 - i / 0.6),
              this.disc(t, a, n - r * 0.4, r * 0.6, 16, 1.2 - i / 0.5));
          }
          for (let r of [-1, 1])
            this.disc(
              t,
              a + r * e.r * (1 + i * 3),
              n - 3,
              Math.max(0, e.r * 0.5 * (1 - i)),
              21,
              0.9 - i,
            );
        }
        for (let e of this.meteors) {
          let [n, i] = this.where(e),
            a = n - r,
            o = 1 / Math.hypot(e.ix - e.sx, e.iy - e.sy),
            s = (e.ix - e.sx) * o,
            c = (e.iy - e.sy) * o,
            l = e.r;
          (this.disc(t, a - s * l * 4.2, i - c * l * 4.2, l * 0.45, 12, 0.4),
            this.disc(t, a - s * l * 3, i - c * l * 3, l * 0.7, 13, 0.55),
            this.disc(t, a - s * l * 1.8, i - c * l * 1.8, l * 0.95, 13, 0.8),
            this.disc(t, a - s * l * 0.8, i - c * l * 0.8, l * 1.15, 16, 0.9),
            this.disc(t, a, i, l, 1, 1),
            this.disc(
              t,
              a + s * l * 0.3 - c * l * 0.3,
              i + c * l * 0.3 + s * l * 0.3,
              l * 0.3,
              21,
              1,
            ));
        }
        for (let e of this.bits) {
          let n = 1 - e.life / e.max;
          if (n < 0.3 && S(Math.round(e.x), this.frame) < 0.5) continue;
          let i = n > 0.5 ? e.px : Math.max(1, e.px - 1);
          t.rect(
            Math.round((e.x - r) / i) * i,
            Math.round(e.y / i) * i,
            i,
            i,
            e.c,
          );
        }
      }
      fright(e, t, n) {
        let r = En[t.kind].art.stand,
          i = r[0].length,
          a = t.dir < 0,
          o = F(t.x - (i * j) / 2) - this.cam,
          s = this.ground - r.length * j - F(t.hop),
          c = (t, n, r = 0) =>
            N(
              e,
              t,
              o + (a ? i - n[0] - t[0].length : n[0]) * j,
              s + (n[1] + r) * j,
              a,
            ),
          l = An[t.kind],
          u = n - t.sawAt;
        (c(On, l.eye),
          u > 450 &&
            c(kn, l.sweat, Math.min(0, Math.floor((u - 450) / 280) - 3)));
      }
      lying(e) {
        let t = En[e.kind],
          n = t.turns === 2 ? e.dir > 0 : e.dir < 0;
        return [e.x + (n ? -1 : 1) * (t.slide ?? 0) * j, n];
      }
      shrunk(e, t, n, r, i, a) {
        let o = t[0].length,
          s = t.length,
          c = Math.max(1, Math.round(o * i)),
          l = Math.max(1, Math.round(s * i)),
          u = n - F((c * j) / 2);
        for (let n = 0; n < l; n++) {
          let i = t[Math.min(s - 1, Math.floor(((n + 0.5) * s) / l))];
          for (let t = 0; t < c; t++) {
            let s = Math.min(o - 1, Math.floor(((t + 0.5) * o) / c)),
              d = i[a ? o - 1 - s : s];
            d !== `.` && e.rect(u + t * j, r - (l - n) * j, j, j, _n[d]);
          }
        }
      }
      spin(e, t, n, r, i, a) {
        let o = t[0].length,
          s = t.length,
          c = Math.cos((i * Math.PI) / 180),
          l = Math.sin((i * Math.PI) / 180),
          u = Math.ceil(Math.hypot(o, s) / 2);
        for (let i = -u; i < u; i++)
          for (let d = -u; d < u; d++) {
            let u = a ? -(d + 0.5) : d + 0.5,
              f = i + 0.5,
              p =
                t[Math.floor(s / 2 + u * l + f * c)]?.[
                  Math.floor(o / 2 + u * c - f * l)
                ];
            p && p !== `.` && e.rect(n + d * j, r + i * j, j, j, _n[p]);
          }
      }
      disc(e, t, n, r, i, a) {
        if (!(r < j / 2 || a <= 0))
          for (let o = Math.floor((n - r) / j) * j; o <= n + r; o += j)
            for (let s = Math.floor((t - r) / j) * j; s <= t + r; s += j) {
              let c = (s + j / 2 - t) / r,
                l = (o + j / 2 - n) / r;
              c * c + l * l > 1 ||
                (a < 1 && a <= oe(s / j, o / j)) ||
                e.rect(s, o, j, j, i);
            }
      }
      drawReticle(e, t, n) {
        let { fx: r, fy: i } = t;
        if (this.heldSince < 0 || r < 0) return;
        let a = Math.min(1, (n - this.heldSince) / cn),
          o = Math.floor(a * 5),
          s = a >= 1,
          c =
            (t.touch ? 16 : 6) + o * 3 + (s && Math.floor(n / 70) % 2 ? 1 : 0),
          l = 3 + o,
          u = s && Math.floor(n / 110) % 2 ? 1 : 4;
        for (let t of [-1, 1])
          for (let n of [-1, 1]) {
            let a = r + t * c,
              o = i + n * c;
            (e.rect(t < 0 ? a : a - l + 1, o, l, 2, u),
              e.rect(a, n < 0 ? o : o - l + 1, 2, l, u));
          }
      }
    },
    Fn = 2.6;
  function In(e, t, n) {
    let r = t / n,
      i = e.naturalWidth / e.naturalHeight,
      a = i > r ? e.naturalHeight * r : e.naturalWidth,
      o = i > r ? e.naturalHeight : e.naturalWidth / r;
    return [(e.naturalWidth - a) / 2, (e.naturalHeight - o) / 2, a, o];
  }
  function Ln(e, t, n, r = 1) {
    let i = Math.ceil(t / r),
      a = Math.ceil(n / r),
      o = document.createElement(`canvas`);
    ((o.width = i), (o.height = a));
    let s = o.getContext(`2d`, { willReadFrequently: !0 });
    ((s.imageSmoothingQuality = `high`),
      s.drawImage(e, ...In(e, t, n), 0, 0, i, a));
    let c = s.getImageData(0, 0, i, a).data,
      l = i * a,
      u = new Float32Array(l),
      d = new Uint32Array(256);
    for (let e = 0; e < l; e++) {
      let t = 0.299 * c[e * 4] + 0.587 * c[e * 4 + 1] + 0.114 * c[e * 4 + 2];
      ((u[e] = t), d[t | 0]++);
    }
    let f = 0,
      p = 255;
    for (let e = 0; f < 255 && (e += d[f]) < l * 0.02; f++);
    for (let e = 0; p > 0 && (e += d[p]) < l * 0.02; p--);
    let m = Math.max(24, p - f);
    for (let e = 0; e < l; e++)
      u[e] = Math.min(1, Math.max(0, (u[e] - f) / m)) ** 0.9 * 255;
    let h = new Uint8Array(l);
    for (let e = 0; e < a; e++)
      for (let t = 0; t < i; t++) {
        let n = e * i + t,
          r = u[n],
          o = r < 128;
        h[n] = o ? 7 : 6;
        let s = (r - (o ? 0 : 255)) / 8;
        (t + 1 < i && (u[n + 1] += s),
          t + 2 < i && (u[n + 2] += s),
          e + 1 < a &&
            (t > 0 && (u[n + i - 1] += s),
            (u[n + i] += s),
            t + 1 < i && (u[n + i + 1] += s)),
          e + 2 < a && (u[n + 2 * i] += s));
      }
    if (r === 1) return h;
    let g = new Uint8Array(t * n);
    for (let e = 0; e < n; e++) {
      let n = Math.floor(e / r) * i;
      for (let i = 0; i < t; i++) g[e * t + i] = h[n + Math.floor(i / r)];
    }
    return g;
  }
  function Rn(e, t, n, r, i, a) {
    let o = Math.max(i.y, n.y),
      s = r < 1 ? Math.floor((r * n.h) / 3) * 3 : n.h,
      c = Math.min(i.y + i.h, n.y + s);
    if (c <= o) return [];
    let l = (r, i, a, o) => ({
      img: e,
      sx: t[0],
      sy: t[1],
      sw: t[2],
      sh: t[3],
      ...n,
      cx: r,
      cy: i,
      cw: a,
      ch: o,
    });
    if (!a || a.y >= c) return [l(n.x, o, n.w, c - o)];
    let u = Math.max(o, a.y),
      d = a.x + a.w;
    return [
      ...(a.y > o ? [l(n.x, o, n.w, a.y - o)] : []),
      l(n.x, u, a.x - n.x, c - u),
      l(d, u, n.x + n.w - d, c - u),
    ];
  }
  var zn = { X: 1, h: 4, ":": 21, m: 5 },
    Bn = [
      [`.mmm.`, `mmmmm`, `mmmmm`, `mmmmm`, `.mmm.`],
      [
        `..XXX..`,
        `.XXXXX.`,
        `XXXXXXX`,
        `XXXXXXX`,
        `XXXXXXX`,
        `.XXXXX.`,
        `..XXX..`,
      ],
      [
        `XX.........`,
        `X:..hhX....`,
        `..XhhXXhh..`,
        `..hhXXhhX..`,
        `.hhXXhhXXh.`,
        `.hXXhhXXhh.`,
        `.XXhhXXhhX.`,
        `..hhXXhhX..`,
        `..hXXhhXX..`,
        `....hhX..:X`,
        `.........XX`,
      ],
      [
        `..XXX..........`,
        `.X:XX..........`,
        `XX:X...........`,
        `XXX:..hhX......`,
        `XX..XhhXXhh....`,
        `....hhXXhhX....`,
        `...hhXXhhXXh...`,
        `...hXXhhXXhh...`,
        `...XXhhXXhhX...`,
        `....hhXXhhX....`,
        `....hXXhhXX..XX`,
        `......hhX..:XXX`,
        `...........X:XX`,
        `..........XX:X.`,
        `..........XXX..`,
      ],
    ],
    Vn = [1, 3, 6, 12],
    Hn = Vn.length - 1,
    Un = 70,
    Wn = 260,
    Gn = Hn * Un,
    Kn = Gn + Wn + (Hn - 1) * Un,
    qn = 5200,
    Jn = 14,
    Yn = 12,
    Xn = 15,
    Zn = [4, 2],
    Qn = Xn + 2 * Zn[1],
    $n = 0.6,
    er = 96;
  function tr(e, t, n) {
    return { w: e, h: Math.round(e / t / 2) * 2, foot: n > 1 ? Qn >> 1 : 0 };
  }
  var nr = class {
      y;
      slides;
      at = 0;
      from = 0;
      want = 0;
      way = 1;
      turn = Kn;
      rest = 0;
      driven = !1;
      reveal = 0;
      wrap;
      hovered = -1;
      x;
      w;
      h;
      foot;
      constructor(e, t, n, r, i, a, o) {
        this.y = r;
        let s = (n, r) => {
            let a = tr(i, t, e.length);
            for (; a.h + a.foot > n && a.w - 24 >= r;)
              a = tr(a.w - 24, t, e.length);
            return a;
          },
          c = s(a, $n * i);
        c.h + c.foot > a && (c = s(o, er));
        let { w: l, h: u } = c;
        ((this.x = n + ((i - l) >> 1)),
          (this.w = l),
          (this.h = u),
          (this.foot = c.foot),
          (this.slides = e.map((e) => {
            let t = new Image(),
              n = { img: t, crop: [0, 0, 1, 1], grains: null };
            return (
              (t.alt = e.alt),
              (t.onload = () => {
                ((n.crop = In(t, l, u)),
                  (n.grains = Vn.map((e) => Ln(t, l, u, e))));
              }),
              (t.src = e.src),
              n
            );
          })),
          (this.wrap = this.slides.map((e, t) =>
            t === 0 ? Bn.length - 1 : 0,
          )));
      }
      trayAt(e, t) {
        let n = (this.slides.length - 1) * Yn + Xn + 2 * Zn[0];
        return {
          x: e + ((this.w - n) >> 1),
          y: t + this.h + this.foot - Qn,
          w: n,
          h: Qn,
        };
      }
      choose(e, t) {
        ((this.want = e), (this.way = t), (this.driven = !0));
      }
      next() {
        return (
          this.choose((this.want + 1) % this.slides.length, 1),
          this.want
        );
      }
      advance(e, t, n, r) {
        this.turn < Kn
          ? (this.turn += e)
          : this.want === this.at
            ? t &&
              !n &&
              !r &&
              !this.driven &&
              this.slides.length > 1 &&
              this.slides[this.at].grains &&
              ((this.rest += e),
              this.rest >= qn &&
                ((this.want = (this.at + 1) % this.slides.length),
                (this.way = 1)))
            : this.slides[this.want].grains &&
              !n &&
              ((this.from = this.at),
              (this.at = this.want),
              (this.turn = r ? Kn : 0),
              (this.rest = 0));
        let i = this.turn >= Kn && !n && !!this.slides[this.at].grains;
        this.reveal = i
          ? Math.min(1, this.reveal + (r ? 1 : (e / 1e3) * Fn))
          : 0;
        let a = (e / 1e3) * Jn;
        this.wrap = this.wrap.map((e, t) =>
          t === this.want ? Math.min(Bn.length - 1, e + a) : Math.max(0, e - a),
        );
      }
      paint(e, t, n) {
        let { w: r, h: i, turn: a } = this,
          o = (a, o, s = 0) => {
            a.grains && e.blit(a.grains[o], r, 0, 0, r, i, t + s, n);
          },
          s = this.slides[this.at],
          c = this.slides[this.from];
        if (a >= Kn) o(s, 0);
        else if (a < Gn) o(c, 1 + Math.floor(a / Un));
        else if (a < Gn + Wn) {
          let e = Vn[Hn],
            t = (a - Gn) / Wn,
            n = Math.min(r, Math.round((t * t * (3 - 2 * t) * r) / e) * e);
          (o(c, Hn, -this.way * n), o(s, Hn, this.way * (r - n)));
        } else o(s, Hn - 1 - Math.floor((a - Gn - Wn) / Un));
        this.reveal > 0 &&
          this.reveal < 1 &&
          e.rect(t, n + Math.floor((this.reveal * i) / 3) * 3, r, 2, 4);
      }
      toffees(e, t) {
        (e.rect(t.x, t.y, t.w, t.h, 0),
          this.wrap.forEach((n, r) => {
            let i = Bn[Math.max(Math.round(n), +(r === this.hovered))],
              a = (Xn - i.length) >> 1;
            e.paint(i, t.x + Zn[0] + r * Yn + a, t.y + Zn[1] + a, zn);
          }));
      }
      draw({ g: e, ui: t, dt: n, wall: r }, i, a, o, s) {
        let c = Math.max(a, o.y),
          l = o.y + o.h,
          u = Math.min(a + this.h, l),
          d = Math.min(a + this.h + this.foot, l),
          f = this.slides.length > 1,
          p = this.trayAt(i, a),
          m = !1;
        if (((this.hovered = -1), f && d > c)) {
          let e = Math.max(c, p.y);
          this.slides.forEach((n, r) => {
            let i = t.hit(p.x + Zn[0] + r * Yn + 1, e, Yn, d - e);
            (i.hover && (this.hovered = r),
              i.click &&
                r !== this.want &&
                this.choose(r, r > this.want ? 1 : -1));
          });
          let n = t.hit(i, c, this.w, u - c);
          ((m = n.hover || this.hovered >= 0),
            n.click && this.choose((this.want + 1) % this.slides.length, 1));
        }
        (this.advance(n * 1e3, u > c && !m && !s, r.busy, r.reducedMotion),
          d <= c ||
            (e.clip(i, c, this.w, d - c),
            this.paint(e, i, a),
            f && this.toffees(e, p),
            f && s && e.frame(p.x, p.y, p.w, p.h, 1, 4)));
      }
      overlays(e, t, n) {
        let r = this.slides[this.at];
        return this.reveal <= 0
          ? []
          : Rn(
              r.img,
              r.crop,
              { x: e, y: t, w: this.w, h: this.h },
              this.reveal,
              n,
              this.slides.length > 1 ? this.trayAt(e, t) : void 0,
            );
      }
    },
    rr = 24,
    ir = 108,
    ar = 240,
    or = 8,
    sr = 6,
    cr = { h: 24, pad: 9, gap: 6 },
    lr = 6,
    ur = `pictures`,
    dr = 2400,
    fr = class {
      w;
      tall;
      h;
      inked = 0;
      writing = [];
      marked = null;
      sought = null;
      bmp;
      links = [];
      spots = new Map();
      images = [];
      shows = [];
      scroll = 0;
      target = 0;
      glide = 0;
      slot = { x: 0, y: 0, h: 0 };
      constructor(e, t, n = 1 / 0) {
        ((this.w = t), (this.tall = n));
        let r = new Uint8Array(t * dr).fill(255);
        ((this.h = Math.min(dr, this.lay(new se(r, t, dr), e, 0, t, 0))),
          (this.bmp = r.slice(0, t * this.h)));
        for (let e = 0; e < this.bmp.length; e++)
          this.bmp[e] !== 255 &&
            (this.inked = Math.max(this.inked, (e % t) + 1));
      }
      write(e, t, n, r, i, a = 1, o = 11, s) {
        this.writing.push({
          x: n,
          y: r,
          scale: a,
          pitch: o,
          lines: t,
          link: s,
        });
        for (let s of t) (e.text(s, n, r, i, a), (r += o));
        return r;
      }
      lay(e, t, n, r, i) {
        let a = Math.floor((r + 1) / 6);
        for (let o of t)
          switch (o.k) {
            case `h1`:
              i = this.write(e, x(o.s, Math.floor(a / 4)), n, i, 1, 4, 36) + 6;
              break;
            case `h2`:
              i = this.write(e, x(o.s, Math.floor(a / 2)), n, i, 1, 2, 20) + 4;
              break;
            case `p`:
            case `meta`:
              i = this.write(e, x(o.s, a), n, i, o.k === `p` ? 1 : 5) + 6;
              break;
            case `li`:
              (e.text(`•`, n, i, 1),
                (i = this.write(e, x(o.s, a - 2), n + 12, i, 1) + 3));
              break;
            case `link`: {
              let t = b(o.s),
                r = { x: n - 2, y: i - 2, w: t + 4, h: 14, href: o.href };
              (this.links.push(r),
                this.write(e, [o.s], n, i, 4, 1, 11, r),
                e.rect(n, i + 9, t, 1, 4),
                (i += 16));
              break;
            }
            case `button`: {
              let { h: t, pad: r, gap: a } = cr,
                s = o.icon[0].length,
                c = 2 * r + s + a + b(o.s);
              (e.rect(n + 1, i, c - 2, 1, 4),
                e.rect(n + 1, i + t - 1, c - 2, 1, 4),
                e.rect(n, i + 1, 1, t - 2, 4),
                e.rect(n + c - 1, i + 1, 1, t - 2, 4),
                e.sprite(o.icon, n + r, i + ((t - o.icon.length) >> 1), 4));
              let l = { x: n + 1, y: i + 1, w: c - 2, h: t - 2, href: o.href };
              (this.links.push(l),
                this.write(
                  e,
                  [o.s],
                  n + r + s + a,
                  i + ((t - 8) >> 1),
                  4,
                  1,
                  11,
                  l,
                ),
                (i += t + 6));
              break;
            }
            case `img`: {
              let t = r,
                a = Math.round(t / o.ratio / 2) * 2;
              (e.clip(n, i, t, a), e.dither(n, i, t, a, 5, 0.2, 3), e.unclip());
              let s = new Image(),
                c = o.plain ?? !1,
                l = {
                  x: n,
                  y: i,
                  w: t,
                  h: a,
                  img: s,
                  live: null,
                  face: s,
                  ready: !1,
                  crop: [0, 0, 1, 1],
                  reveal: 0,
                  plain: c,
                  shown: !1,
                };
              (this.images.push(l),
                (s.alt = o.alt),
                (s.onload = () => {
                  let e = c ? new Uint8Array(t * a).fill(255) : Ln(s, t, a);
                  for (let n = 0; n < a; n++)
                    this.bmp.set(
                      e.subarray(n * t, (n + 1) * t),
                      (l.y + n) * this.w + l.x,
                    );
                  ((l.crop = In(s, t, a)),
                    (l.live = o.live?.(s) ?? null),
                    (l.ready = !0));
                }),
                (s.src = o.src),
                (i += a + sr));
              break;
            }
            case `slides`: {
              let t = new nr(
                o.shots,
                o.ratio,
                n,
                i,
                r,
                this.tall - i - sr,
                this.tall - sr,
              );
              (e.clip(t.x, i, t.w, t.h),
                e.dither(t.x, i, t.w, t.h, 5, 0.2, 3),
                e.unclip(),
                this.shows.push(t),
                (i += t.h + t.foot + sr));
              break;
            }
            case `gap`:
              i += o.h;
              break;
            case `row`: {
              o.id && this.spots.set(o.id, i);
              let t = r - ir - rr,
                s = t >= ar,
                c = this.write(
                  e,
                  x(o.label.toUpperCase(), s ? 18 : a),
                  n,
                  i,
                  5,
                ),
                l = s
                  ? this.lay(e, o.body, n + ir + rr, t, i)
                  : this.lay(e, o.body, n, r, c + 2);
              i = Math.max(c, l) + or;
              break;
            }
          }
        return i;
      }
      wheel(e) {
        ((this.glide = 0), (this.target += e));
      }
      drag(e) {
        ((this.glide = 0), (this.target += e), (this.scroll += e));
      }
      fling(e) {
        this.glide = e;
      }
      seek(e) {
        let t = this.spots.get(e);
        t !== void 0 && ((this.glide = 0), (this.target = t));
      }
      get placed() {
        return { ...this.slot, w: this.w, top: Math.round(this.scroll) };
      }
      key(e) {
        let t = Math.max(11, this.slot.h - 22),
          n = {
            ArrowDown: 33,
            ArrowUp: -33,
            PageDown: t,
            PageUp: -t,
            " ": e.shiftKey ? -t : t,
            End: this.h,
            Home: -this.h,
          };
        return !(e.key in n) || this.h <= this.slot.h
          ? !1
          : (this.wheel(n[e.key]), !0);
      }
      turn() {
        return this.shows[0]?.next() ?? -1;
      }
      *linksInView() {
        let { y: e, h: t } = this.slot,
          n = Math.round(this.scroll);
        for (let r of this.links) {
          let i = e + r.y - n;
          i + r.h >= e && i <= e + t && (yield [r, i]);
        }
      }
      linkAt(e) {
        let { x: t, y: n, h: r } = this.slot;
        if (!e.over(t, n, this.w, r)) return null;
        for (let [n, r] of this.linksInView())
          if (e.over(t + n.x, r, n.w, n.h)) return n.href;
        return null;
      }
      boxOf(e) {
        for (let [t, n] of this.linksInView())
          if (t.href === e)
            return { x: this.slot.x + t.x, y: n, w: t.w, h: t.h };
        return null;
      }
      draw(e, t, n, r) {
        let { g: i, ui: a, dt: o, wall: s } = e;
        this.slot = { x: t, y: n, h: r };
        let c = a.over(t, n, this.w, r),
          l = Math.max(0, this.h - r),
          u = (e) => Math.min(l, Math.max(0, e));
        if (this.marked !== this.sought) {
          this.sought = this.marked;
          let e = this.shows[0],
            t =
              this.marked === `pictures`
                ? e && { y: e.y, h: e.h + e.foot }
                : this.links.find((e) => e.href === this.marked);
          t &&
            (this.target = Math.min(
              t.y - 22,
              Math.max(this.target, t.y + t.h + 22 - r),
            ));
        }
        let d = this.glide * o;
        ((this.glide *= Math.exp(-2 * o)),
          (this.target = u(this.target + d)),
          (this.scroll += d),
          (this.scroll = u(
            this.scroll + (this.target - this.scroll) * Math.min(1, o * 16),
          )),
          Math.abs(this.target - this.scroll) < 0.5 &&
            (this.scroll = this.target),
          (this.target === (this.glide < 0 ? 0 : l) ||
            Math.abs(this.glide) < lr ||
            (a.pressed && c)) &&
            (this.glide = 0));
        let f = Math.round(this.scroll);
        (i.clip(t, n, this.w, r),
          i.blit(this.bmp, this.w, 0, f, this.w, r, t, n));
        for (let [e, n] of this.linksInView())
          (e.href === this.marked &&
            i.frame(t + Math.max(0, e.x - 3), n - 3, e.w + 6, e.h + 6, 2, 4),
            c &&
              a.hit(t + e.x, n, e.w, e.h).hover &&
              (i.rect(t + e.x, n, e.w, e.h, 4),
              i.blit(this.bmp, this.w, e.x, e.y, e.w, e.h, t + e.x, n, 0)));
        for (let e of this.images) {
          let l = n + e.y - f,
            u = e.ready && c && !e.plain ? a.hit(t + e.x, l, e.w, e.h) : ge;
          if (
            (a.touch ? u.click && (e.shown = !e.shown) : (e.shown = u.hover),
            e.plain)
          )
            e.reveal = +!!e.ready;
          else if (s.busy || !e.ready) e.reveal = 0;
          else {
            let t = s.reducedMotion ? 1 : o * Fn;
            e.reveal = Math.min(
              1,
              Math.max(0, e.reveal + (e.shown ? t : -t * 1.6)),
            );
          }
          if (e.reveal > 0 && e.reveal < 1) {
            let n = l + Math.floor((e.reveal * e.h) / 3) * 3;
            i.rect(t + e.x, n, e.w, 2, 4);
          }
          let d =
            e.reveal === 1 && l < n + r && l + e.h > n && !s.reducedMotion;
          e.live && (e.face = d ? e.live.frame(o) : e.img);
        }
        for (let i of this.shows)
          i.draw(
            e,
            t + i.x,
            n + i.y - f,
            { x: t, y: n, w: this.w, h: r },
            this.marked === ur,
          );
        if ((i.unclip(), a.block(t, n, this.w, Math.min(r, this.h)), l > 0)) {
          let e = t + this.w + 9;
          i.dither(e, n, 3, r, 1, 0.3, 3);
          let a = Math.max(12, Math.round((r * r) / this.h / 3) * 3),
            o = Math.round(((r - a) * f) / l / 3) * 3;
          i.rect(e, n + o, 3, a, 1);
        }
      }
      overlays(e, t, n) {
        let r = Math.round(this.scroll),
          i = { x: e, y: t, w: this.w, h: n };
        return [
          ...this.images.flatMap((n) => {
            let a = Rn(
              n.face,
              n.crop,
              { x: e + n.x, y: t + n.y - r, w: n.w, h: n.h },
              n.reveal,
              i,
            );
            for (let e of a) e.moving = n.face !== n.img;
            return a;
          }),
          ...this.shows.flatMap((n) => n.overlays(e + n.x, t + n.y - r, i)),
        ];
      }
    },
    pr = person.intro,
    mr = person.tagline,
    hr = { work: "Work", about: "About", contact: "Say hi" },
    gr = {
      home: person.description,
      work: "Selected projects in document retrieval, frontend engineering, and networking.",
    },
    I = projects,
    yr = about,
    br = contact,
    xr = 1672,
    Sr = 1.2,
    Cr = 2e3,
    wr = 836,
    Tr = 1455,
    Er = 619 / Cr,
    Dr = 1 / Math.hypot(1, Er),
    Or = Er * Dr;
  function L(e, t, n) {
    let r = Cr / (e * Dr - t * Or);
    return { x: wr + (e * Or + t * Dr) * r, y: 176 + (Sr - n) * r, scale: r };
  }
  function kr(e, t) {
    let n = (Cr * Sr) / (t - 176),
      r = ((e - wr) * n) / Cr;
    return [r * Or + n * Dr, r * Dr - n * Or];
  }
  function Ar(e, t) {
    return ((Cr * t) / ((e - Tr) * Dr) + t * Or) / Dr;
  }
  var R = -6.73,
    jr = [1.125, 0.47, 0.3],
    Mr = 0.07,
    Nr = [
      140, 356, 508, 628, 700, 748, 807, 857, 900, 938, 972, 1006, 1022, 1036,
      1050,
    ].map((e) => Ar(e, R)),
    Pr = [6, Nr[Nr.length - 1]],
    Fr = -5.15,
    Ir = -12.6,
    Lr = -0.6,
    z = [
      [4.7, -1.19],
      [4.71, -0.89],
    ],
    Rr = [5, -0.6],
    zr = [
      [1352, 0],
      [1352, 199],
      [1340, 191],
      [1330, 185],
      [1318, 181],
      [1303, 181],
      [1290, 184],
      [1276, 191],
      [1266, 198],
      [1258, 207],
      [1250, 218],
      [1243, 228],
      [1240, 240],
      [1243, 252],
      [1262, 253],
      [1266, 262],
      [1272, 272],
      [1273, 286],
      [1281, 292],
      [1289, 299],
      [1291, 306],
      [1288, 312],
      [1296, 330],
      [1280, 348],
      [1262, 360],
      [1244, 346],
      [1216, 339],
      [1192, 346],
      [1176, 356],
      [1141, 328],
      [1108, 341],
      [1110, 398],
      [1076, 402],
      [1056, 410],
      [1040, 440],
      [1016, 488],
      [980, 526],
      [958, 531],
      [922, 541],
      [894, 554],
      [902, 567],
      [960, 586],
      [1008, 597],
      [1004, 612],
      [990, 632],
      [962, 643],
      [940, 658],
      [942, 677],
      [1e3, 683],
      [1066, 683],
      [1068, 652],
      [1062, 602],
      [1054, 588],
      [1100, 602],
      [1180, 624],
      [1245, 636],
      [1288, 642],
      [1288, 697],
      [1672, 697],
      [1672, 0],
    ],
    Br = 2.9,
    Vr = 1.5,
    Hr = 1.1,
    Ur = 4.6,
    Wr = 25,
    Gr = 3,
    Kr = 2.6,
    qr = 4.5,
    Jr = 6,
    Yr = 0.25,
    Xr = 3,
    Zr = 14,
    Qr = [150, 260],
    $r = 0.05,
    ei = 0.03,
    ti = 4,
    ni = 0.9,
    ri = `255, 249, 236`,
    ii = `255, 206, 128`,
    ai = (e, t) => (1 - (1 - Math.min(1, Math.max(0, e))) ** t) ** (1 / t);
  function oi(e) {
    let t = Math.min(e, 75 - e),
      n = ai(t / 3.6, 2.4);
    return {
      half: (Br / 2) * n,
      top: Hr + 2.75 * ai(t / Ur, 1.6),
      waist: Hr + 0.3999999999999999 * n,
      foot: Hr - 0.7000000000000001 * ai(t / 1.2, 3),
    };
  }
  function si(e, t) {
    let n = t > e.waist,
      r = n
        ? (t - e.waist) / (e.top - e.waist)
        : (e.waist - t) / (e.waist - e.foot);
    if (!(r < 1)) return -1;
    let i = n ? Kr : qr;
    return e.half * (1 - r ** i) ** (1 / i);
  }
  function ci(e, t) {
    let n = oi(e),
      r = Math.cos(t),
      i = Math.sin(t),
      a = i > 0 ? Kr : qr,
      o = n.half * Math.sign(r) * Math.abs(r) ** (2 / a),
      s =
        (i > 0 ? n.top - n.waist : n.waist - n.foot) *
        Math.sign(i) *
        Math.abs(i) ** (2 / a);
    return [e, Br / 2 - o, n.waist + s];
  }
  var li = ([e, t]) => [e, Br / 2 - si(oi(e), t), t];
  function ui(e, t) {
    let n = 0,
      r = Ur;
    for (let i = 0; i < 24; i++) {
      let i = (n + r) / 2;
      si(oi(i), t) >= Math.abs(e) ? (r = i) : (n = i);
    }
    return r;
  }
  function di(e, t, n = Yr) {
    let r = [];
    return (
      e.forEach(([n, i], a) => {
        let o = [e[(a + e.length - 1) % e.length], e[(a + 1) % e.length]].map(
          ([e, r]) => {
            let a = Math.hypot(e - n, r - i),
              o = Math.min(t, a / 2) / a;
            return [n + (e - n) * o, i + (r - i) * o];
          },
        );
        for (let e = 0; e <= 6; e++) {
          let t = e / 6;
          r.push(
            [0, 1].map(
              (e) =>
                (1 - t) ** 2 * o[0][e] +
                2 * t * (1 - t) * [n, i][e] +
                t ** 2 * o[1][e],
            ),
          );
        }
      }),
      fi([...r, r[0]], n)
    );
  }
  function fi(e, t = Yr) {
    return e.flatMap(([n, r], i) => {
      if (i === 0) return [[n, r]];
      let [a, o] = e[i - 1],
        s = Math.ceil(Math.hypot(n - a, r - o) / t);
      return Array.from({ length: s }, (e, t) => [
        a + ((n - a) * (t + 1)) / s,
        o + ((r - o) * (t + 1)) / s,
      ]);
    });
  }
  var pi = [],
    mi = [];
  function hi(e, t = $r, n = !1, r = 1) {
    pi.push({ path: e, weight: t, fine: n, ink: r });
  }
  var gi = ([e, t]) => [ui(e, t), Br / 2 - e, t];
  function _i([e, t]) {
    let n = 0.02;
    return [
      (ui(e + n, t) - ui(e - n, t)) / (2 * n),
      (ui(e, t + n) - ui(e, t - n)) / (2 * n),
    ];
  }
  function vi(e) {
    pi.push({ path: e.map(gi), lean: e.map(_i), weight: $r, fine: !1, ink: 1 });
  }
  function yi(e, t, n, r) {
    let i = di(
      [
        [e, n],
        [t, n],
        [t, r],
        [e, r],
      ],
      0.24,
      Xr,
    ).map(li);
    (mi.push(i), hi(i));
  }
  var bi = (e, t = -1.45, n = ei) =>
      hi(
        Array.from({ length: 25 }, (n, r) => ci(e, t + ((1.4 - t) * r) / 24)),
        n,
        !0,
      ),
    xi = [
      [0.8, 1.22],
      [-0.8, 1.22],
    ];
  vi(
    di(
      [
        [-1.1, 2.02],
        [1.1, 2.02],
        [0.84, 3.2],
        [-0.84, 3.2],
      ],
      0.3,
    ),
  );
  for (let [e, t] of xi)
    vi(
      di(
        [
          [e - 0.27, t - 0.14],
          [e + 0.27, t - 0.14],
          [e + 0.27, t + 0.14],
          [e - 0.27, t + 0.14],
        ],
        0.1,
      ),
    );
  for (let e of [!1, !0]) {
    let t = (t) => (e ? 75 - t : t);
    (hi(
      Array.from({ length: 33 }, (e, n) => {
        let r = n / 32,
          i = (e, t, n, i) =>
            (1 - r) ** 3 * e +
            3 * r * (1 - r) ** 2 * t +
            3 * r ** 2 * (1 - r) * n +
            r ** 3 * i;
        return [t(i(5.2, 3.4, 1.9, 1.05)), i(Vr, Vr, 1.25, 0.5)];
      }).map(li),
    ),
      bi(t(5.2), 0),
      hi(
        di(
          [
            [t(3.45), 2.15],
            [t(4.5), 2.15],
            [t(4.5), 3.02],
            [t(3.75), 3.02],
          ],
          0.2,
        ).map(li),
      ));
  }
  (hi(
    fi(
      [
        [5.2, Vr],
        [69.8, Vr],
      ],
      Xr,
    ).map(li),
  ),
    hi(
      fi(
        [
          [4.2, 0.92],
          [70.8, 0.92],
        ],
        Xr,
      ).map(li),
      ei,
    ));
  for (let e = 0; e < Gr; e++) {
    let t = e * Wr;
    e > 0 && bi(t, -1.45, $r);
    let n = [e === 0 ? 5.9 : 1.4, e === 2 ? 18.4 : 22.4];
    for (let e of n) yi(t + e, t + e + 0.7, 2, 2.95);
    for (let e = t + n[0] + 1.5; e + 3.9 < t + n[1] - 0.6; e += 4.75)
      (yi(e, e + 3.9, 2, 2.95),
        hi(
          [
            [e + 1.95, 2],
            [e + 1.95, 2.95],
          ].map((e) => li(e)),
          ei,
          !0,
        ));
  }
  for (let [e, t, n] of [
    [3, 4.3, 9],
    [16, 4.55, 14],
    [41, 4.25, 11],
  ])
    hi(
      [
        [e, Br / 2, t],
        [e + n, Br / 2, t],
      ],
      ei,
      !1,
      0.45,
    );
  var Si = [0, 75].flatMap((e) =>
      Array.from({ length: 15 }, (e, t) => Ur * (t / 14) ** 2).flatMap((t) =>
        Array.from({ length: 28 }, (n, r) =>
          ci(Math.abs(e - t), (r / 28) * 2 * Math.PI),
        ),
      ),
    ),
    Ci = xi.map((e) => ({ at: gi(e), lean: _i(e) }));
  function wi([e, t, n], r) {
    return L(Math.max(Jr, r + e), Ir - t, Lr + n);
  }
  function Ti(e) {
    let t = Math.min(1, Math.max(0, (Qr[1] - e) / (Qr[1] - Qr[0])));
    return t * t * (3 - 2 * t);
  }
  function Ei([e, t, n], [r, i], a) {
    let o = [a + e, t - Ir, Sr - Lr - n];
    return (
      (o[0] + r * o[1] + i * o[2]) / (Math.hypot(1, r, i) * Math.hypot(...o))
    );
  }
  function Di(e) {
    let t = Si.map((t) => wi(t, e)).sort((e, t) => e.x - t.x || e.y - t.y),
      n = (e, t, n) => (t.x - e.x) * (n.y - e.y) - (t.y - e.y) * (n.x - e.x),
      r = (e) => {
        let t = [];
        for (let r of e) {
          for (; t.length > 1 && n(t[t.length - 2], t[t.length - 1], r) <= 0;)
            t.pop();
          t.push(r);
        }
        return t.slice(0, -1);
      };
    return [...r(t), ...r(t.reverse())];
  }
  function Oi(e, t, n) {
    (e.beginPath(),
      t.forEach((t, n) => (n ? e.lineTo(t.x, t.y) : e.moveTo(t.x, t.y))),
      (e.fillStyle = `rgba(6, 7, 10, ${0.74 * Ti(n)})`),
      e.fill());
  }
  function ki(e, t, n, r) {
    let i = (e) => Math.round(Math.min(ti, Math.max(ni, e.scale * n)) * 2) / 2;
    for (let n = 0, a = 1; a < t.length; a++)
      if (!(a < t.length - 1 && i(t[a]) === i(t[n]))) {
        (e.beginPath(), e.moveTo(t[n].x, t[n].y));
        for (let r = n + 1; r <= a; r++) e.lineTo(t[r].x, t[r].y);
        ((e.lineCap = `butt`),
          (e.strokeStyle = `rgba(${ri}, ${0.13 * r})`),
          (e.lineWidth = i(t[n]) * 4),
          e.stroke(),
          (e.lineCap = `round`),
          (e.strokeStyle = `rgba(${ri}, ${0.95 * r})`),
          (e.lineWidth = i(t[n])),
          e.stroke(),
          (n = a));
      }
  }
  function Ai(e, t, n) {
    let r = Ti(n);
    e.lineJoin = `round`;
    for (let t of mi) {
      if (n + Math.max(...t.map(([e]) => e)) <= Jr) continue;
      let i = t.map((e) => wi(e, n)),
        a = i.map((e) => e.y);
      (e.beginPath(),
        i.forEach((t, n) => (n ? e.lineTo(t.x, t.y) : e.moveTo(t.x, t.y))));
      for (let [t, n] of [
        [0.4, 0.04],
        [0.2, 0.06],
      ])
        ((e.strokeStyle = `rgba(${ii}, ${n * r})`),
          (e.lineWidth = t * i[0].scale),
          e.stroke());
      let o = e.createLinearGradient(0, Math.min(...a), 0, Math.max(...a));
      (o.addColorStop(0, `rgba(255, 236, 190, ${0.86 * r})`),
        o.addColorStop(0.3, `rgba(${ii}, ${0.66 * r})`),
        o.addColorStop(1, `rgba(${ii}, ${0.4 * r})`),
        (e.fillStyle = o),
        e.fill());
    }
    ki(e, [...t, t[0]], $r, r);
    for (let { path: t, lean: i, weight: a, fine: o, ink: s } of pi) {
      if (n + t[0][0] <= Jr && n + t[t.length - 1][0] <= Jr) continue;
      let c = t.map((e) => wi(e, n)),
        l = o
          ? Math.min(1, Math.max(0, (c[c.length >> 1].scale - Zr) / Zr))
          : 1;
      if (l <= 0) continue;
      if (!i) {
        ki(e, c, a, r * l * s);
        continue;
      }
      let u = [];
      t.forEach((o, d) => {
        (Ei(o, i[d], n) > 0 && u.push(c[d]),
          u.length &&
            (d === t.length - 1 || Ei(o, i[d], n) <= 0) &&
            (u.length > 1 && ki(e, u, a, r * l * s), (u = [])));
      });
    }
  }
  function ji(e) {
    return e <= 0
      ? []
      : Ci.map(({ at: t, lean: n }) => {
          let r = e + t[0],
            i = Ir - t[1],
            a = r / Math.hypot(r, i),
            o = Math.min(1, Math.max(0, Ei(t, n, e) * 4)),
            s = Ti(e);
          return {
            ...L(r, i, Lr + t[2]),
            along: r,
            across: i,
            power: s,
            glare: s * a ** 3 * o,
          };
        });
  }
  function Mi(e) {
    return Ti(e) <= 0
      ? []
      : mi
          .filter((t) => e + Math.min(...t.map(([e]) => e)) > Jr)
          .map((t) => {
            let n = t.map((t) => wi(t, e).x);
            return [Math.min(...n), Math.max(...n)];
          });
  }
  var B = 6,
    V = Math.ceil(xr / B),
    H = Math.ceil(697 / B),
    Ni = (Math.floor(176 / B) + 1) * V,
    U = [255, 214, 152],
    Pi = 0.8,
    Fi = 2.6,
    Ii = 0.5,
    Li = 0.16,
    Ri = 30,
    zi = 0.012,
    Bi = 2.4,
    Vi = 4.75,
    Hi = 6,
    Ui = 0.2,
    Wi = 0.42,
    Gi = R - Ir,
    Ki = (e, t, n) => {
      let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
      return r * r * (3 - 2 * r);
    },
    qi = new Float32Array(Math.ceil(Pr[1] * 100)).map((e, t) =>
      Math.min(...Nr.map((e) => Math.abs(e - t / 100))),
    ),
    Ji = Float32Array.from(
      [0.1, 0.5, 0.9].flatMap((e) => [
        z[0][0] + (z[1][0] - z[0][0]) * e,
        z[0][1] + (z[1][1] - z[0][1]) * e,
      ]),
    ),
    Yi = 0.07,
    Xi = [z[1][0] + 0.5, z[0][1] - 0.2],
    Zi = (e) =>
      Math.abs(e) < 1
        ? e / (1 + 0.28 * e * e)
        : (Math.PI / 2) * Math.sign(e) - e / (e * e + 0.28);
  function Qi(e, t, n, r) {
    let i = t - e.along,
      a = n - e.across,
      o = i * i + a * a + 1e-4,
      s = Math.sqrt(o),
      c = -i / s;
    if (c < -0.3) return 0;
    let l = c * c * c * c,
      u = c > 0 ? Fi * l * l + Ii * c : 0,
      d = (e.power * (u + Li * Ki(-0.3, 0.1, c)) * Ri * Ri) / (o + 16);
    if (d < 0.004 || !r) return d;
    if (n > -6.73) {
      let t = (R - e.across) / a,
        n = e.along + t * i;
      if (n > 0 && n < Pr[1]) {
        let e = Math.abs(a) / s;
        d *= Ki(
          Mr / 2,
          Mr / 2 + 0.02 + s * (1 - t) * zi,
          qi[(n * 100) | 0] * e,
        );
      }
    }
    if (r < 2) return d;
    for (let t = 0; t < Ji.length; t += 2) {
      let n = ((Ji[t] - e.along) * i + (Ji[t + 1] - e.across) * a) / o;
      if (n <= 0 || n >= 1) continue;
      let r = Ji[t] - (e.along + n * i),
        c = Ji[t + 1] - (e.across + n * a);
      d *= Ki(Yi, 0.1 + s * (1 - n) * 4 * zi, Math.sqrt(r * r + c * c));
    }
    return d;
  }
  function $i(e, t) {
    return t < z[0][1]
      ? 0
      : 0.7 *
          (1 - Ki(0.05, 0.2, Math.abs(e - z[0][0]))) *
          Math.exp(-Math.max(0, t - z[1][1]) / 0.7);
  }
  function ea(e, t, n) {
    let r = Math.max(2, Math.abs(n - Ir)),
      i = Zi((e + 75 - t) / r) - Zi((e + Hi - t) / r);
    return i < 0.01
      ? 0
      : ((Bi * i * Gi) / (r * Math.PI)) *
          (1 + Ui * Math.cos(((t - e) / Vi) * 2 * Math.PI));
  }
  var ta = class {
      canvas = document.createElement(`canvas`);
      size = [V * B, H * B];
      ctx = this.canvas.getContext(`2d`, { willReadFrequently: !0 });
      img;
      along = new Float32Array(V * H);
      across = new Float32Array(V * H);
      take = new Float32Array(V * H);
      figure = new Float32Array(V * H);
      gloss = new Path2D();
      constructor(e) {
        let { ctx: t } = this;
        ((this.canvas.width = V),
          (this.canvas.height = H),
          t.save(),
          t.scale(1 / B, 1 / B),
          t.beginPath(),
          zr.forEach(([e, n], r) => (r ? t.lineTo(e, n) : t.moveTo(e, n))),
          t.fill(),
          t.restore());
        let n = t.getImageData(0, 0, V, H).data;
        t.drawImage(e, 0, 0, V, H);
        let r = t.getImageData(0, 0, V, H).data;
        for (let e = 0; e < V * H; e++)
          (e >= Ni &&
            ([this.along[e], this.across[e]] = kr(
              ((e % V) + 0.5) * B,
              (Math.floor(e / V) + 0.5) * B,
            )),
            (this.take[e] =
              1 -
              (0.299 * r[e * 4] + 0.587 * r[e * 4 + 1] + 0.114 * r[e * 4 + 2]) /
                255),
            (this.figure[e] = n[e * 4 + 3] / 255));
        this.img = t.createImageData(V, H);
        for (let e = 3; e < this.img.data.length; e += 4)
          this.img.data[e] = 255;
        ([
          L(Pr[1], R, 0),
          L(Pr[1], Fr, 0),
          L(Pr[0], Fr, 0),
          L(Pr[0], R, 0),
        ].forEach(({ x: e, y: t }, n) =>
          n ? this.gloss.lineTo(e, t) : this.gloss.moveTo(e, t),
        ),
          this.gloss.closePath());
      }
      cast(e, t, n) {
        let { along: r, across: i, take: a, figure: o } = this,
          s = this.img.data,
          c = ea(e, ...Rr);
        for (let e of t) c += Qi(e, ...Rr, 0) / t.length;
        for (let n = 0; n < V * H; n++) {
          let l = 0;
          if (n >= Ni && o[n] < 1) {
            let a = r[n],
              o = i[n],
              s = a < Xi[0] && o > Xi[1] ? 2 : 1;
            for (let e = 0; e < t.length; e++)
              l += Qi(t[e], a, o, s) / t.length;
            l += ea(e, a, o) * (s === 2 ? 1 - $i(a, o) : 1);
          }
          if (((l += (c - l) * o[n]), l < 0.002)) {
            s[n * 4] = s[n * 4 + 1] = s[n * 4 + 2] = 0;
            continue;
          }
          let u = Math.min(Pi, 1 - Math.exp(-l)) * a[n],
            d = u * u;
          ((s[n * 4] = u * U[0]),
            (s[n * 4 + 1] = u * (U[1] + (255 - U[1]) * d)),
            (s[n * 4 + 2] = u * (U[2] + (255 - U[2]) * d)));
        }
        let { ctx: l } = this;
        (l.putImageData(this.img, 0, 0),
          l.save(),
          l.scale(1 / B, 1 / B),
          l.clip(this.gloss),
          (l.globalCompositeOperation = `lighter`));
        let u = (e, t, n) => {
          let r = 6 + (t - e) * 0.5,
            i = l.createLinearGradient(e - r, 0, t + r, 0),
            a = r / (t - e + 2 * r);
          (i.addColorStop(0, `rgba(${U}, 0)`),
            i.addColorStop(a, `rgba(${U}, ${n})`),
            i.addColorStop(1 - a, `rgba(${U}, ${n})`),
            i.addColorStop(1, `rgba(${U}, 0)`),
            (l.fillStyle = i),
            l.fillRect(e - r, 176, t - e + 2 * r, 521));
        };
        for (let e of t) u(e.x - 2, e.x + 2, Wi * Math.min(1, e.glare * 3));
        for (let [e, t] of n) u(e, t, Wi * 0.3);
        l.restore();
      }
    },
    na = 12,
    ra = 96,
    ia = 290,
    aa = 55 / ra - 0.3,
    oa = -185,
    sa = 14,
    ca = 0.1,
    la = `255, 226, 170`,
    ua = class {
      photo;
      canvas = document.createElement(`canvas`);
      ctx = this.canvas.getContext(`2d`);
      lines = document.createElement(`canvas`);
      pencil = this.lines.getContext(`2d`);
      light;
      behind = new Path2D();
      clock = 0;
      constructor(e) {
        this.photo = e;
        for (let e of [this.canvas, this.lines])
          ((e.width = xr), (e.height = 697));
        ((this.light = new ta(e)),
          this.behind.rect(0, 0, xr, 697),
          zr.forEach(([e, t], n) =>
            n ? this.behind.lineTo(e, t) : this.behind.moveTo(e, t),
          ),
          this.behind.closePath());
      }
      arrive() {
        this.clock = 0;
      }
      frame(e) {
        this.clock += e;
        let t = ia - ((this.clock + aa) % na) * ra;
        return t < oa ? this.photo : (this.paint(t), this.canvas);
      }
      paint(e) {
        let { ctx: t, light: n } = this,
          r = ji(e),
          i = Di(e);
        ((t.globalAlpha = 1),
          (t.globalCompositeOperation = `source-over`),
          t.drawImage(this.photo, 0, 0, xr, 697),
          n.cast(e, r, Mi(e)),
          (t.globalCompositeOperation = `color-dodge`),
          t.drawImage(n.canvas, 0, 0, ...n.size),
          (t.globalCompositeOperation = `lighter`),
          (t.globalAlpha = ca),
          t.drawImage(n.canvas, 0, 0, ...n.size),
          (t.globalAlpha = 1),
          (t.globalCompositeOperation = `source-over`),
          t.save(),
          t.clip(this.behind, `evenodd`),
          Oi(t, i, e),
          this.draw(i, e),
          t.drawImage(this.lines, 0, 0),
          (t.globalCompositeOperation = `lighter`));
        for (let e of r) this.glare(e);
        t.restore();
      }
      draw(e, t) {
        let n = this.pencil;
        ((n.globalCompositeOperation = `source-over`),
          n.clearRect(0, 0, xr, 697),
          Ai(n, e, t),
          (n.globalCompositeOperation = `destination-out`),
          (n.strokeStyle = `#000`),
          (n.lineCap = `butt`));
        for (let e of Nr) {
          let t = L(e, R, 0),
            r = L(e, R, jr[0]);
          ((n.lineWidth = Mr * t.scale),
            n.beginPath(),
            n.moveTo(t.x, t.y),
            n.lineTo(r.x, r.y),
            n.stroke());
        }
        jr.forEach((e, t) => {
          let r = L(Pr[0], R, e),
            i = L(Pr[1], R, e),
            a = (t ? 0.03 : 0.05) / 2;
          (n.beginPath(),
            n.moveTo(r.x, r.y - a * r.scale),
            n.lineTo(i.x, i.y - a * i.scale),
            n.lineTo(i.x, i.y + a * i.scale),
            n.lineTo(r.x, r.y + a * r.scale),
            n.fill());
        });
      }
      glare({ x: e, y: t, scale: n, glare: r }) {
        if (r <= 0) return;
        let { ctx: i } = this,
          a = Math.max(1.5, 0.13 * n),
          o = a * 4 + 150 * r ** 0.8,
          s = i.createRadialGradient(e, t, 0, e, t, o);
        (s.addColorStop(0, `rgba(255, 253, 244, ${Math.min(1, 0.5 + r)})`),
          s.addColorStop(
            Math.min(0.2, a / o),
            `rgba(255, 244, 214, ${0.9 * Math.min(1, 0.35 + r)})`,
          ),
          s.addColorStop(0.28, `rgba(${la}, ${0.28 * r})`),
          s.addColorStop(0.58, `rgba(${la}, ${0.09 * r})`),
          s.addColorStop(1, `rgba(${la}, 0)`),
          (i.fillStyle = s),
          i.fillRect(e - o, t - o, 2 * o, 2 * o));
        let c = o * 2.6,
          l = i.createLinearGradient(e - c, 0, e + c, 0);
        (l.addColorStop(0, `rgba(${la}, 0)`),
          l.addColorStop(0.5, `rgba(${la}, ${0.6 * r})`),
          l.addColorStop(1, `rgba(${la}, 0)`),
          (i.fillStyle = l),
          i.fillRect(
            e - c,
            t - Math.max(1, a * 0.3),
            2 * c,
            Math.max(2, a * 0.6),
          ));
        let u = Math.floor(this.clock * sa);
        ((i.strokeStyle = `rgba(${la}, ${0.3 * r})`),
          (i.lineWidth = 1),
          i.beginPath());
        for (let n = 0; n < 9; n++) {
          let r = ((n + S(n, u)) / 9) * 2 * Math.PI,
            s = a * (1.6 + S(u, n + 20)),
            c = o * (0.3 + 0.5 * S(n + 50, u));
          (i.moveTo(e + Math.cos(r) * s, t + Math.sin(r) * s),
            i.lineTo(e + Math.cos(r) * c, t + Math.sin(r) * c));
        }
        i.stroke();
      }
    };
  function da(e, t) {
    let { g: n, L: r } = e;
    return (
      r.stacked || n.text(t, r.rail.x * 12, r.rail.y * 12, 1, 4),
      r.rail.y * 12 + 28 + 26
    );
  }
  function fa(e, t) {
    return e.L.stacked ? [{ k: `h1`, s: t }] : [];
  }
  function pa(e) {
    let { view: t, stacked: n, width: r, pad: i } = e.L;
    return n
      ? {
          x: t.x * 12,
          y: t.y * 12,
          w: (r - 2 * i * 12 - 6) & -2,
          h: t.h * 12 - 6,
        }
      : { x: t.x * 12, y: t.y * 12, w: (t.w * 12 - 12) & -2, h: t.h * 12 };
  }
  function ma(e, t) {
    let n = [
      ...(e.text ?? []).map((e) => ({ k: `p`, s: e })),
      ...(e.list ?? []).map((e) => ({ k: `li`, s: e })),
      ...(e.links ?? []).map((e) => ({ k: `link`, s: e.label, href: e.href })),
    ];
    return (
      e.photo &&
        n.push(
          { k: `gap`, h: 2 },
          { k: `img`, ...e.photo },
          { k: `meta`, s: t },
        ),
      { k: `row`, label: e.label, body: n, id: e.id }
    );
  }
  var ha = class {
      page = null;
      view = { x: 0, y: 0, w: 0, h: 0 };
      marked = null;
      sought = null;
      relayout() {
        this.page = null;
      }
      seek(e) {
        this.sought = e;
      }
      point(e) {
        this.marked = e;
      }
      draw(e) {
        if (
          (da(e, `About`),
          (this.view = pa(e)),
          !this.page || this.page.w !== this.view.w)
        ) {
          let t = `${e.ui.touch ? `Tap` : `Rest the pointer on`} the picture to see it properly.`,
            n = [
              ...fa(e, `About`),
              {
                k: `img`,
                ...yr.banner,
                plain: !0,
              },
              { k: `gap`, h: 6 },
              {
                k: `row`,
                label: `Hello`,
                body: [
                  ...yr.hello.map((e) => ({ k: `p`, s: e })),
                  { k: `meta`, s: yr.place },
                ],
              },
              ...yr.sections.map((e) => ma(e, t)),
              { k: `gap`, h: 24 },
            ];
          this.page = new fr(n, this.view.w);
        }
        (this.sought && this.page.seek(this.sought),
          (this.sought = null),
          (this.page.marked = this.marked),
          this.page.draw(e, this.view.x, this.view.y, this.view.h));
      }
      overlays() {
        return this.page
          ? this.page.overlays(this.view.x, this.view.y, this.view.h)
          : [];
      }
    },
    ga = (e, t, n) => [
      ...Array(Math.max(0, n)).fill(``),
      ...e
        .slice(Math.max(0, -n))
        .map((e) => (t < 0 ? e.slice(-t) : `.`.repeat(t) + e)),
    ],
    raven = w([
      "............lllll",
      "..........llmmmmmlg",
      ".........lmmmmmbbbbgg",
      "........lmmbbbbbbbsssg",
      ".......lmmbbbggggbbsssg",
      ".....ggmmmmbgyXgbbbsssg",
      "...ggmmmmmbbgggbbbbsssg",
      ".ggmmmbbssbbbbbbbbsssg",
      "ggmmgbbsssssbbbbbssssg",
      "gbsbsbbssssbbbbbbsssg",
      ".ssssssssgmbbbbbbssgg",
      "...ssgggmbmbbbbssggg",
      "......gmbbbmbbssgggg",
      "........gmbbbmbbssbsg",
      ".........gmbbbbmlbbssg",
      "..........gmbblmmmlbbsg",
      "...........gmbmbbmmmbbsgg",
      "...........gmbmmbbbmmmbssg",
      "............gmbmbmmbbbmmbsgg",
      "............gmbbmmbmmmbbmmbsg",
      "............gmbbbmbbbsmmmbmbsg",
      ".............gmbbgbmbsbbmmmbbsg",
      ".............gmbbbgmbmbsbbmmbbsg",
      "..............ggbbbsgbmbbssbmmbbsg",
      "..............ggssbbsgbbmbbsbbmmbbg",
      "...............ggsssbsgbbbmbbsbbmmbg",
      "...............ggggsssggbbbmbbssbbmbg",
      "...............gg.ggsssggbbbmbbssbbmbg",
      "...............gs....ggssggbbbmbbsbbmbg",
      "...............gs.gs....gggggsbbmbbsbmbg",
      "..............ggs.gs.........ggggsbsbmbg",
      "............ggggg.ggg............gggsbg",
      "...........gggg.ggggg...............gg",
    ]),
    ravenExpressions = {
      open: [],
      shut: ["", "............mm"],
      glad: ["", "............yy"],
    },
    ya = (e, t) =>
      Object.fromEntries(
        Object.entries(ravenExpressions).map(([n, r]) => [
          n,
          T(e, ga(r, 1, t + 4)),
        ]),
      ),
    ba = ya(raven, 0),
    xa = [16, 33],
    Sa = [4, 11],
    Ca = { from: 98, each: 8.5, reach: [24, 26, 25, 23, 21, 18, 15, 12, 11] };
  function wa(e, t = !1) {
    let n = Math.max(...Ca.reach) + 2,
      r = (n, r) => {
        let i = n + 0.5,
          a = -(r + 0.5) / e,
          o = Math.hypot(i, a),
          s = (Ca.from - (Math.atan2(a, i) * 180) / Math.PI) / Ca.each,
          c = Math.floor(s);
        if (o < 2.5) return "b";
        if (c < 0 || c >= Ca.reach.length) return ".";
        let l = 2 * (s - c) - 1;
        if (o > Ca.reach[c] - 2.6 * l * l) return ".";
        let u = o / Ca.reach[c];
        if (t) return "s";
        if (l < -0.62 && u > 0.48) return u > 0.8 ? "m" : "g";
        if (u > 0.54 && Math.abs(l) < 0.2) return "g";
        return u > 0.45 ? "b" : "s";
      },
      i = [];
    for (let e = -n; e <= n; e++) {
      let t = ``;
      for (let i = -n; i <= n; i++) {
        let n = r(i, e),
          a =
            n === `.` &&
            [r(i - 1, e), r(i + 1, e), r(i, e - 1), r(i, e + 1)].some(
              (e) => e !== `.`,
            );
        t += a ? `e` : n;
      }
      i.push(t);
    }
    let a = i.map((e) => e.search(/[^.]/)).filter((e) => e >= 0),
      o = Math.min(...a),
      s = i.findIndex((e) => /[^.]/.test(e));
    return { art: i.slice(s).map((e) => e.slice(o)), root: [n - o, n - s] };
  }
  var Ta = raven.slice(0, -2),
    Ea = [18, 13],
    Da = 16,
    Oa = 8,
    ka = Array.from({ length: Da + raven.length + 8 }, () =>
      `.`.repeat(raven[0].length + Oa),
    ),
    Aa = (e, { art: t, root: n }, r = 0, i = 0) =>
      T(e, ga(t, Ea[0] + r - n[0], Da + Ea[1] + i - n[1])),
    ja = [1, 0.45, -0.4, -1].map((e) =>
      ya(Aa(T(Aa(ka, wa(e * 0.85, !0), -4, -2), ga(Ta, 0, Da)), wa(e)), Da),
    ),
    Ma = [xa[0], xa[1] + Da],
    Na = [Sa[0], Sa[1] + Da],
    Pa = [
      `eeeeeeeeeee`,
      `eXXXXXXXXXe`,
      `eXeXXXXXeXe`,
      `eXXehXheXXe`,
      `eXXXhhhXXXe`,
      `eXXXXhXXXXe`,
      `eXXXXXXXXXe`,
      `eeeeeeeeeee`,
    ],
    Fa = [
      `XXXXXXXXXXX`,
      `XX.......XX`,
      `X.X.....X.X`,
      `X..X...X..X`,
      `X...X.X...X`,
      `X....X....X`,
      `X.........X`,
      `XXXXXXXXXXX`,
    ],
    Ia = [`.hh.hh.`, `hhhhhhh`, `hhhhhhh`, `.hhhhh.`, `..hhh..`, `...h...`],
    La = w([`..eX`, `.eXo`, `eXo`, `eo`]),
    Ra = [
      [`XXXX`, `..X.`, `.X..`, `XXXX`],
      [`XXXXXX`, `....X.`, `...X..`, `..X...`, `.X....`, `XXXXXX`],
    ];
  function za(e) {
    let t = Math.max(...e.map(([e, , t]) => e + t + 1)),
      n = Math.max(...e.map(([, e, t]) => e + t + 1)),
      r = Array.from({ length: n }, () => Array(t).fill(`.`));
    for (let [t, n, i] of e)
      for (let e = Math.max(0, n - i); e <= n + i; e++)
        for (let a = Math.max(0, t - i); a <= t + i; a++) {
          let o = Math.hypot(a - t, e - n);
          if (o > i + 0.5 || (o > i - 1.2 && S(a, e) < 0.45)) continue;
          let s = e - n > i * 0.25 + (((a + 2 * e) & 3) < 2 ? 1.5 : -0.5);
          r[e][a] = s ? `:` : o < i - 1.5 && S(3 * a, 5 * e) < 0.09 ? `X` : `o`;
        }
    return r.map((e) => e.join(``));
  }
  var Ba = [
      za([
        [6, 30, 9],
        [22, 34, 8],
        [38, 32, 7],
        [14, 24, 10],
        [31, 25, 9],
        [46, 26, 6],
        [4, 15, 9],
        [21, 14, 10],
        [37, 16, 8],
        [12, 6, 6],
        [28, 6, 6],
      ]),
      za([
        [6, 16, 8],
        [21, 18, 7],
        [35, 17, 6],
        [13, 9, 8],
        [28, 9, 7],
        [42, 12, 5],
      ]),
    ],
    Va = za([
      [8, 12, 8],
      [36, 13, 7],
      [22, 10, 9],
      [50, 14, 6],
      [62, 15, 5],
    ]),
    Ha = za([
      [4, 7, 4],
      [12, 8, 3],
      [8, 4, 4],
    ]),
    W = {
      X: 1,
      o: 20,
      ":": 21,
      e: 0,
      h: 4,
      s: 33,
      b: 34,
      g: 35,
      m: 36,
      l: 37,
      y: 38,
    },
    Ua = 12,
    Wa = 30,
    Ga = { most: 92, rise: 9, low: 14 },
    Ka = 3,
    qa = 12,
    Ja = 4.5,
    Ya = 0.3,
    Xa = 900,
    Za = {
      homing: {
        pace: 70,
        least: 1.4,
        most: 2.8,
        beat: 0.09,
        ease: (e) => 1 - (1 - e) * (1 - e),
      },
      fetching: {
        pace: 190,
        least: 0.6,
        most: 0.75,
        beat: 0.06,
        ease: (e) => e * e * (3 - 2 * e),
      },
      leaving: {
        pace: 55,
        least: 2.6,
        most: 6,
        beat: 0.1,
        ease: (e) => e ** 1.25,
      },
    },
    Qa = [0, 1, 2, 3, 2, 1],
    $a = [1, 0, -1, -1, 0, 1],
    eo = [
      [0.34, 0.2, 1],
      [0.52, 0.34, 2],
      [0.63, 0.12, 0],
      [0.71, 0.5, 1],
      [0.8, 0.27, 2],
      [0.9, 0.42, 0],
      [0.95, 0.66, 1],
      [0.45, 0.58, 0],
      [0.58, 0.74, 1],
      [0.76, 0.82, 0],
      [0.86, 0.9, 0],
      [0.4, 0.86, 0],
      [0.28, 0.45, 0],
      [0.67, 0.63, 0],
    ],
    to = (e, t) => Math.round(3 + 7 * Math.exp(-e / 9) + 2 * (1 - e / t)),
    no = (e, t) => Math.round(Ga.rise * (e / t) ** 2),
    ro = class {
      wall;
      mode = `away`;
      clock = 0;
      due = 0;
      flight = { from: [0, 0], via: [0, 0], to: [0, 0], began: 0, lasts: 1 };
      spot = null;
      letter = null;
      delivered = !1;
      wake = [];
      feather = null;
      right = !0;
      pointer = [0, 0];
      stirred = 0;
      startled = -9;
      patted = -9;
      blinkAt = 0;
      constructor(e) {
        this.wall = e;
      }
      arrive() {
        ((this.mode = `away`),
          (this.due = this.clock + 0.4),
          (this.letter = null),
          (this.delivered = !1),
          (this.feather = null),
          (this.wake = []));
      }
      send(e) {
        let { spot: t } = this;
        if (!t || this.mode !== `perched` || this.wall.reducedMotion) return 0;
        let { px: n, perch: r } = t,
          i = e.x + e.w + 1,
          a = [i + 2 * n, Math.round(e.y + (e.h - Pa.length * n) / 2)];
        ((this.letter = { at: a, slot: i, since: this.clock }),
          (this.right = a[0] > r[0]));
        let [o, s] = this.held(0, 0, n);
        return (
          this.launch(
            `fetching`,
            r,
            [r[0] + (a[0] - o - r[0]) * 0.25, r[1] + 6 * n],
            [a[0] - o, a[1] - s],
            n,
          ),
          (this.feather = { x: r[0], y: r[1] - 16 * n, at: this.clock }),
          Math.min(Xa, Math.round(this.flight.lasts * 1e3) + 120)
        );
      }
      held(e, t, n) {
        return [
          e +
            ((this.right ? Ma[0] - Na[0] + 3 : Na[0] - Ma[0] - 3) -
              (Pa[0].length >> 1)) *
              n,
          t + (Na[1] - Ma[1]) * n,
        ];
      }
      launch(e, t, n, r, i) {
        let { pace: a, least: o, most: s } = Za[e];
        ((this.mode = e),
          (this.flight = {
            from: t,
            via: n,
            to: r,
            began: this.clock,
            lasts: 1,
          }));
        let c = 0;
        for (let e = 0; e < 12; e++) {
          let [t, n] = this.along(e / 12),
            [r, i] = this.along((e + 1) / 12);
          c += Math.hypot(r - t, i - n);
        }
        this.flight.lasts = Math.min(s, Math.max(o, c / i / a));
      }
      along(e) {
        let { from: t, via: n, to: r } = this.flight,
          i = (1 - e) * (1 - e),
          a = 2 * e * (1 - e);
        return [
          i * t[0] + a * n[0] + e * e * r[0],
          i * t[1] + a * n[1] + e * e * r[1],
        ];
      }
      move(e) {
        let { mode: t, clock: n } = this,
          { px: r, perch: i, door: a } = e;
        if (!(
          t === `perched` ||
          n < (t === `away` ? this.due : this.flight.began + this.flight.lasts)
        )) {
          if (t === `away`) {
            let [e, t] = i;
            this.launch(
              `homing`,
              [a, t - 40 * r],
              [(e + a) / 2, t + 12 * r],
              i,
              r,
            );
          } else if (t === `fetching`) {
            let [e, t] = this.flight.to,
              n = (a - e) / r,
              i = Math.max(0, 150 - n);
            ((this.letter = null),
              (this.delivered = !0),
              this.launch(
                `leaving`,
                [e, t],
                [e + (0.35 * n - 0.7 * i) * r, t + (30 + 0.45 * i) * r],
                [a, t + 6 * r],
                r,
              ));
          } else
            t === `leaving`
              ? ((this.mode = `away`), (this.due = n + Ja))
              : ((this.mode = `perched`),
                (this.right = !0),
                (this.stirred = n),
                (this.blinkAt = n + 1.5),
                this.delivered && (this.patted = n),
                (this.delivered = !1));
        }
      }
      get asleep() {
        return (
          this.mode === `perched` &&
          !this.wall.reducedMotion &&
          this.clock - this.stirred > qa
        );
      }
      place(e, t) {
        let n = t.y + t.h + 12,
          r = ba.open.length,
          i = (t, i) => {
            let a = Math.floor(e.height / t) * t,
              o = Math.floor((a - n) / t),
              s = Math.max(
                Ga.low,
                Math.min(Math.round(o * 0.25), 46, o - r - i.length),
              ),
              c = Math.min(
                Ga.most,
                Math.floor((e.stacked ? e.exit[0] * 12 : e.width) / t) -
                  Ua -
                  12,
              );
            return {
              px: t,
              floor: a,
              canopy: i,
              bough: s,
              reach: c,
              perch: [42 * t, a - (s + no(Wa, c) - Ka) * t],
              door: e.width + ja[0].open[0].length * t,
            };
          };
        for (let t of [2, 1])
          for (let a of Ba)
            if ((e.height - n) / t >= Ga.low + r + a.length) return i(t, a);
        return i(1, Ba[Ba.length - 1]);
      }
      draw(e, t, n) {
        let { g: r, ui: i, dt: a, L: o } = e,
          s = (this.spot = this.place(o, t)),
          { px: c } = s,
          l = (this.clock += a);
        if (
          (this.wall.reducedMotion && (this.mode = `perched`),
          (n ||
            i.pressed ||
            i.fx !== this.pointer[0] ||
            i.fy !== this.pointer[1]) &&
            (this.asleep && (this.startled = l),
            (this.pointer = [i.fx, i.fy]),
            (this.stirred = l)),
          this.move(s),
          this.sky(r, o, s, t),
          this.tree(r, s),
          this.feather)
        ) {
          let e = l - this.feather.at,
            t = Math.sin(e * 4);
          e > 1.8
            ? (this.feather = null)
            : r.paint(
                La,
                this.feather.x + Math.round(t * 4) * c,
                this.feather.y + Math.round(e * 16) * c,
                W,
                c,
                t < 0,
              );
        }
        ((this.wake = this.wake.filter((e) => l - e.at < 1.6)),
          this.wake.forEach((e, t) => {
            t % 9 == 4
              ? r.sprite(Dt[1], e.x - c, e.y - 2 * c, 4, c)
              : t % 3 < 2 && r.rect(e.x, e.y, c, c, 4);
          }));
        let { mode: u } = this;
        if (
          (u === `perched`
            ? this.sit(e, s, n)
            : u !== `away` && this.fly(r, c, u),
          this.letter)
        ) {
          let { at: e, slot: t, since: n } = this.letter,
            i = Math.min(1, (l - n) / Ya);
          (r.clip(t, 0, r.W, r.H),
            r.paint(
              Pa,
              Math.round(e[0] - (1 - i) * (e[0] - t + Pa[0].length * c)),
              e[1],
              W,
              c,
            ),
            r.unclip());
        }
      }
      sit(e, t, n) {
        let { g: r, ui: i } = e,
          { px: a } = t,
          [o, s] = t.perch,
          c = this.clock,
          l = this.wall.reducedMotion,
          u = this.asleep,
          d = ba.open.length,
          f = ba.open[0].length;
        (l ? ge : i.hit(o - (f >> 1) * a, s - d * a, f * a, d * a)).click &&
          c - this.startled > 0.5 &&
          (this.patted = c);
        let p = c - this.patted < 1.4;
        c >= this.blinkAt + 0.14 &&
          (this.blinkAt = c + 2 + Math.random() * 4.5);
        let m =
          u || (!l && !p && c >= this.blinkAt) ? `shut` : p ? `glad` : `open`;
        !l &&
          !u &&
          i.fx >= 0 &&
          Math.abs(i.fx - o) > 24 * a &&
          (this.right = i.fx > o);
        let h = c - Math.max(this.startled, this.patted),
          g = h < 0.3 ? Math.round(3 * Math.sin((Math.PI * h) / 0.3)) : +!!n;
        r.paint(
          ba[m],
          o - (this.right ? f - xa[0] : xa[0]) * a,
          s - (xa[1] + g) * a,
          W,
          a,
          this.right,
        );
        let _ = s - (d + g) * a;
        if (u) {
          let e = c - this.stirred - qa;
          for (let t = 0; t < 3; t++) {
            let n = e - t * 1.1,
              i = (n % 3.3) / 3.3;
            n < 0 ||
              i > 0.8 ||
              r.sprite(
                Ra[i < 0.4 ? 0 : 1],
                o + (this.right ? 1 : -1) * (6 + Math.round(i * 12)) * a,
                _ - (4 + Math.round(i * 14)) * a,
                5,
                a,
              );
          }
        }
        p &&
          r.paint(
            Ia,
            o - (Ia[0].length >> 1) * a,
            _ - (8 + Math.round((c - this.patted) * 8)) * a,
            W,
            a,
          );
      }
      fly(e, t, n) {
        let { began: r, lasts: i } = this.flight,
          { beat: a, ease: o } = Za[n],
          s = this.clock,
          c = Math.min(1, (s - r) / i),
          [l, u] = this.along(o(c)),
          d = this.along(Math.min(1, o(c) + 0.02))[0] - l;
        Math.abs(d) > 0.5 && (this.right = d > 0);
        let f = n === `homing` && c > 0.9,
          p = f ? 0 : Math.floor(s / a) % Qa.length,
          m = Math.round(l / t) * t,
          h = Math.round(u / t) * t + (f ? 0 : $a[p]) * t,
          g = ja[Qa[p]].open;
        if (
          (e.paint(
            g,
            m - (this.right ? g[0].length - Ma[0] : Ma[0]) * t,
            h - Ma[1] * t,
            W,
            t,
            this.right,
          ),
          n !== `leaving`)
        )
          return;
        let [_, v] = this.held(m, h, t);
        e.paint(Pa, _, v, W, t);
        let y = this.wake[this.wake.length - 1];
        (!y || s - y.at > 0.07) &&
          this.wake.push({
            x: m - (this.right ? 12 : -12) * t,
            y: h - 12 * t,
            at: s,
          });
      }
      sky(e, t, n, r) {
        let { px: i } = n,
          a = this.wall.reducedMotion,
          o = (e, t, n) =>
            e >= r.x + r.w + 12 || t >= r.y + r.h + 12 || e + n <= r.x - 12,
          s = {
            w: Et[0].length * i,
            x: t.width - t.pad * 12 - Et[0].length * i - 12,
            y: t.top * 12 + 12,
          },
          c = o(s.x, s.y, s.w);
        (c && e.paint(Et, s.x, s.y, W, i),
          eo.forEach(([r, l, u], d) => {
            let f = Dt[u],
              p = Math.round(r * t.width),
              m = Math.round(l * t.height),
              h = f.length * i,
              g = c && p + h > s.x - 12 && m < s.y + s.w + 12,
              _ =
                p < (Ua + n.reach) * i &&
                m > n.floor - (n.bough + ba.open.length + n.canopy.length) * i;
            m < t.top * 12 ||
              g ||
              _ ||
              !o(p, m, h) ||
              ((a ? 9 : (this.clock * 0.6 + d * 1.7) % 7) > 0.25 &&
                e.sprite(f, p, m, u ? 1 : 5, i));
          }));
      }
      tree(e, t) {
        let { px: n, floor: r, canopy: i, bough: a, reach: o } = t,
          s = a + ba.open.length + i.length,
          c = (e) => r - e * n;
        for (let t = -Math.ceil((e.H - r) / n); t < s - 8; t++) {
          let r =
            Ua +
            Math.round(
              9 * Math.exp(-Math.max(0, t) / 4) +
                3 * Math.exp(-Math.abs(t - a + 4) / 5) +
                Math.sin(t / 6),
            );
          (e.rect(0, c(t + 1), r * n, n, 21),
            e.rect((r - 2) * n, c(t + 1), 2 * n, n, 20));
          for (let i = 1; i < r - 4; i += 3)
            S(i, Math.floor((t + 5 * i) / 8)) < 0.5 &&
              e.rect(i * n, c(t + 1), n, n, 20);
        }
        for (let t = 0; t < o; t++) {
          let r = (10 + t) * n,
            i = c(a + no(t, o));
          (e.rect(r, i, n, to(t, o) * n, 21),
            e.rect(r, i, n, n, 20),
            S(t, 9) < 0.1 && e.rect(r, i + 2 * n, 2 * n, n, 0));
        }
        let l = Math.round(0.64 * o),
          u = l > 54 ? 8 : 0;
        for (let t = 0; t < u; t++)
          e.rect((10 + l + t) * n, c(a + no(l, o) + t + 1), 2 * n, n, 21);
        for (let [t, r] of [
          [l + u, u],
          [o, 0],
        ])
          t < 54 ||
            e.paint(
              Ha,
              (10 + t - (Ha[0].length >> 1)) * n,
              c(a + no(t - r, o) + r + Ha.length - 3),
              W,
              n,
              r > 0,
            );
        (e.paint(i, -12 * n, c(s), W, n),
          e.paint(Va, -6 * n, c(Va.length - 3), W, n));
      }
    },
    io = `mailto:${br.email}`,
    ao = class {
      page = null;
      roost;
      marked = null;
      constructor(e) {
        this.roost = new ro(e);
      }
      relayout() {
        this.page = null;
      }
      arrive() {
        this.roost.arrive();
      }
      point(e) {
        this.marked = e;
      }
      follow(e) {
        let t = e === io ? this.page?.boxOf(e) : null;
        return t ? this.roost.send(t) : 0;
      }
      draw(e) {
        let { ui: t, L: n } = e,
          r = da(e, `Say hi`),
          i = pa(e);
        if (!this.page || this.page.w !== i.w) {
          let t = [
            ...fa(e, `Say hi`),
            { k: `p`, s: br.line },
            { k: `gap`, h: 6 },
            { k: `button`, s: `Send a letter`, href: io, icon: Fa },
          ];
          this.page = new fr(t, i.w);
        }
        ((this.page.marked = this.marked), this.page.draw(e, i.x, i.y, i.h));
        let a = n.pad * 12,
          o = {
            x: a,
            y: i.y,
            w: i.x + this.page.inked - a,
            h: Math.max(r - i.y, Math.min(i.h, this.page.h)),
          };
        this.roost.draw(e, o, this.page.linkAt(t) === io);
      }
    },
    G = [
      { id: `work`, label: hr.work, icon: At },
      { id: `about`, label: hr.about, icon: jt },
      { id: `contact`, label: hr.contact, icon: Mt },
    ],
    oo = 5,
    so = `peer-to-peer`,
    co = 1e3,
    lo = 600,
    uo = 55,
    fo = [-2, -1, 1],
    po = [1, 0, -1, -2],
    mo = { tile: 6, px: 3, label: 2, drop: 48 },
    ho = { tile: 4, px: 2, label: 1, drop: 30 };
  function go(e) {
    let t = 99,
      n = -1,
      r = 99,
      i = -1;
    return (
      e.forEach((e, a) => {
        for (let o = 0; o < e.length; o++)
          e[o] !== `.` &&
            ((t = Math.min(t, o)),
            (n = Math.max(n, o)),
            (r = Math.min(r, a)),
            (i = Math.max(i, a)));
      }),
      { x: t, y: r, w: n - t + 1, h: i - r + 1 }
    );
  }
  var _o = G.map((e) => go(e.icon));
  function vo(e, t, n, r, i, a) {
    let o = _o[t],
      s = (e) => Math.round(e / i) * i;
    e.sprite(
      G[t].icon,
      s(n - (o.x + o.w / 2) * i),
      s(r - (o.y + o.h / 2) * i),
      a,
      i,
    );
  }
  var yo = class {
      phase = `icons`;
      since = 0;
      chosen = -1;
      popAt = -1;
      wantIntro = !1;
      wantSkip = !1;
      wantChoice = -1;
      name = new Lt(largeWordmark);
      nextAt = 0;
      intro() {
        this.wantIntro = !0;
      }
      get showingName() {
        return this.phase === `name` || this.wantIntro;
      }
      skip() {
        this.wantSkip = !0;
      }
      choose(e) {
        this.wantChoice = e;
      }
      arrive(e) {
        ((this.phase = `icons`), (this.popAt = e + 260));
      }
      cover(e) {
        if (this.showingName) return [this.nameBox(e)];
        let { tiles: t, words: n, box: r, label: i, drop: a } = this.menu(e),
          o = Math.max(...n.flat().map((e) => b(e))),
          s = t[0].y + t[0].h;
        return [
          { x: r.x, y: r.y, w: r.w, h: t[0].h + 12 * i },
          { x: r.x + ((r.w - o) >> 1), y: s + a, w: o, h: r.y + r.h - s - a },
        ];
      }
      menu(e) {
        let { L: t, app: n } = e,
          r = t.small ? ho : mo,
          i = G.length,
          a = n.backdrop === `dinos`,
          o = Math.floor((t.width - 2 * t.pad * 12) / 6),
          s = [ne(pr, o), ne(mr, o)],
          c = t.small ? (t.cols >= 20 ? 3 : 2) : t.cols >= 34 ? 4 : 2,
          l = (i * r.tile + (i - 1) * c) * 12,
          u =
            r.tile * 12 + r.drop + s.reduce((e, t) => e + t.length * 11 + 5, 0),
          d = t.small ? 3 : 12,
          f = Math.floor((t.width - l) / 2 / d) * d,
          p;
        if (t.small) {
          let e = Math.round(t.rows * 0.3),
            n = a && t.rows > t.cols ? 3 : 0;
          p =
            t.top +
            n +
            Math.max(0, (t.rows - t.top - n - e - Math.ceil(u / 12)) >> 1);
        } else {
          let e = n.backdrop === "skyline" ? 18 : a && t.rows < 32 ? 10 : 6;
          p = Math.max(t.top, t.top + ((t.rows - t.top - e - 12) >> 1));
        }
        let m = p * 12,
          h = G.map((e, t) => ({
            x: f + t * (r.tile + c) * 12,
            y: m,
            w: r.tile * 12,
            h: r.tile * 12,
          }));
        return { ...r, tiles: h, words: s, box: { x: f, y: m, w: l, h: u } };
      }
      sizeOf(e, t, n) {
        if (this.phase === `leaving`) {
          let r =
              e === this.chosen ? G.length - 1 : e > this.chosen ? e - 1 : e,
            i = Math.floor((t - this.since - r * 85) / uo);
          return i < 0 ? n : i < po.length ? Math.max(0, n + po[i]) : 0;
        }
        if (this.popAt >= 0) {
          let r = Math.floor((t - this.popAt - e * 85) / uo);
          return r < 0
            ? 0
            : (r >= fo.length && e === G.length - 1 && (this.popAt = -1),
              r < fo.length ? Math.max(0, n + fo[r]) : n);
        }
        return n;
      }
      nameBox(e) {
        let { L: t } = e,
          n =
            t.cols >= 45
              ? 12
              : Math.min(6, Math.floor((t.width - 24) / wordmarkWidth)),
          r = wordmarkWidth * n,
          i = n >= 6 ? 2 : 1,
          a = x(pr, Math.floor(r / (6 * i))),
          o = (oo + this.name.tall) * n + 18 + a.length * 11 * i,
          s = n >= 6 ? 12 : n,
          c = t.small ? Math.round(t.rows * 0.3) : 6,
          l = Math.max(
            t.top,
            t.top + ((t.rows - t.top - c - Math.ceil(o / 12)) >> 1),
          );
        return {
          x: Math.round((t.width - r) / 2 / s) * s,
          y: l * 12,
          w: r,
          h: o,
          unit: n,
          scale: i,
          words: a,
        };
      }
      drawName(e) {
        let { g: t } = e,
          { x: n, y: r, unit: i, scale: a, words: o } = this.nameBox(e),
          s = r;
        (t.text(`Hi, I'm`, n, s, 1, Math.max(2, i >> 1)),
          (s += oo * i),
          this.name.draw(t, n, s, i, 1),
          (s += this.name.tall * i + 18));
        for (let e of o) (t.text(e, n, s, 1, a), (s += 11 * a));
      }
      drawIcons(e) {
        let { g: t, ui: n, app: r, t: i } = e,
          { tiles: a, words: o, px: s, label: c, drop: l } = this.menu(e),
          u = this.phase === `icons` && this.popAt < 0;
        if (
          (a.forEach((e, a) => {
            let o = this.sizeOf(a, i, s);
            if (o === 0) return;
            let l = u ? n.hit(e.x, e.y, e.w, e.h + 12 * c) : ge,
              d = l.hover || (u && r.focus === a);
            if (
              (d && t.rect(e.x, e.y, e.w, e.h, 2),
              u &&
                r.focus === a &&
                t.frame(e.x - 4, e.y - 4, e.w + 8, e.h + 8, 2, 4),
              vo(
                t,
                a,
                e.x + e.w / 2,
                e.y + e.h / 2 - (l.hover ? s : 0),
                o,
                d ? 3 : 1,
              ),
              o === s && this.phase !== `leaving`)
            ) {
              let n = G[a].label;
              t.text(n, e.x + ((e.w - b(n, c)) >> 1), e.y + e.h + 4 * c, 1, c);
            }
            l.click && (this.wantChoice = a);
          }),
          this.phase === `leaving`)
        )
          return;
        let d = a[G.length >> 1],
          f = d.x + (d.w >> 1),
          p = a[0].y + a[0].h + l;
        for (let e of o) {
          for (let n of e) {
            let e = f - (b(n) >> 1),
              r = n.indexOf(so);
            (t.text(n, e, p, 1),
              r >= 0 && t.text(so, e + r * 6, p, 4),
              (p += 11));
          }
          p += 5;
        }
      }
      draw(e) {
        let { wall: t, L: n, t: r } = e;
        if (
          (this.wantIntro &&
            ((this.wantIntro = !1),
            (this.popAt = -1),
            t.reducedMotion
              ? (this.phase = `icons`)
              : (t.busy || t.ripple(n.cols >> 1, n.rows >> 1),
                (this.phase = `name`),
                (this.since = r),
                this.name.reset(),
                this.name.shuffle(),
                (this.nextAt = r + co))),
          this.phase === `name`)
        ) {
          if (this.wantSkip || (!this.name.turning && r >= this.nextAt)) {
            let r = this.nameBox(e),
              i = this.menu(e).box,
              a = Math.max(0, Math.floor(Math.min(r.x, i.x) / 12) - 1),
              o = Math.floor(Math.min(r.y, i.y) / 12),
              s = Math.ceil(Math.max(r.y + r.h, i.y + i.h) / 12) - o;
            (t.ripple(
              a,
              o + (s >> 1),
              { x: a, y: o - 1, w: n.cols - 2 * a, h: s + 3 },
              15,
            ),
              (this.phase = `icons`));
          } else if (r >= this.nextAt) {
            let { x: n, y: i, unit: a } = this.nameBox(e);
            (this.name.turn(t, n, i + oo * a, a),
              (this.nextAt = r + (this.name.turning ? 260 : lo)));
          }
        }
        if (
          ((this.wantSkip = !1), this.wantChoice >= 0 && this.phase === `icons`)
        ) {
          if (
            ((this.chosen = this.wantChoice),
            (this.popAt = -1),
            t.reducedMotion)
          ) {
            ((this.wantChoice = -1), this.open(e));
            return;
          }
          ((this.phase = `leaving`), (this.since = r));
        }
        ((this.wantChoice = -1),
          this.phase === `leaving` &&
          r - this.since > (G.length - 1) * 85 + po.length * uo + 60
            ? this.open(e)
            : this.phase === `name`
              ? this.drawName(e)
              : this.drawIcons(e));
      }
      open(e) {
        let t = this.menu(e).tiles[this.chosen];
        ((this.phase = `icons`),
          e.app.go(G[this.chosen].id, [
            Math.floor((t.x + t.w / 2) / 12),
            Math.floor((t.y + t.h / 2) / 12),
          ]));
      }
      key(e, t) {
        if (this.phase !== `icons`) return !1;
        let n = G.length;
        if (e.key === `ArrowRight`) t.app.focus = (t.app.focus + 1) % n;
        else if (e.key === `ArrowLeft`) t.app.focus = (t.app.focus + n - 1) % n;
        else if ((e.key === `Enter` || e.key === ` `) && t.app.focus >= 0)
          this.wantChoice = t.app.focus;
        else return !1;
        return !0;
      }
    },
    bo = [
      `....XX..`,
      `...XXX..`,
      `..XXXX..`,
      `.XXXXX..`,
      `.XXXXX..`,
      `..XXXX..`,
      `...XXX..`,
      `....XX..`,
    ],
    xo = `Work`,
    So = `Side`,
    Co = `Side project`,
    wo = 28,
    To = 15,
    Eo = { above: 14, below: 26 },
    Do = { above: 8, below: 16 },
    Oo = (e) => e.map((e) => ({ k: `p`, s: e })),
    ko = (e, t) => ({ k: `row`, label: e, body: Oo(t) });
  function Ao(e) {
    if (e.slug === "notebook") return [];
    return [
      { k: `h2`, s: e.name },
      { k: `meta`, s: `${e.client ?? Co}. ${e.when}.` },
      ...Oo(e.summary),
      ...(e.demo
        ? [
            {
              k: "button",
              s: e.demo.label,
              href: e.demo.href,
              icon: skylineIcon,
            },
          ]
        : []),
      ...(e.shots?.length
        ? [
            { k: "gap", h: 2 },
            { k: "slides", shots: e.shots, ratio: e.frame },
            { k: "gap", h: 8 },
          ]
        : []),
      ...projectSections.flatMap(([label, field]) =>
        e[field]?.length ? [ko(label, e[field])] : [],
      ),
      { k: `gap`, h: 6 },
      ...(e.tech ? [ko("Built with", [e.tech])] : []),
      ...(e.links.length
        ? [
            {
              k: "row",
              label: "See it",
              body: e.links.map(({ label, href }) => ({
                k: "link",
                s: label,
                href,
              })),
            },
          ]
        : []),
      { k: `gap`, h: 24 },
    ];
  }
  var jo = class {
      wall;
      say;
      page = null;
      opened;
      sel = 0;
      pages = new Map();
      view = { x: 0, y: 0, w: 0, h: 0 };
      L = null;
      marked = null;
      turning = !1;
      constructor(e, t) {
        ((this.wall = e), (this.say = t));
      }
      relayout() {
        this.pages.clear();
      }
      pageFor(e, t) {
        let n = I[e],
          r = this.pages.get(n.slug);
        return (
          (r && r.w === this.view.w) ||
            ((r = new fr(
              [
                ...fa(t, n.slug === "notebook" ? n.name : n.client ? xo : So),
                ...Ao(n),
              ],
              this.view.w,
              this.view.h,
            )),
            this.pages.set(n.slug, r)),
          r
        );
      }
      select(e, t, n) {
        let r = I.length;
        if (((e = (e + r) % r), e === this.sel)) return;
        let i = n.view;
        (this.wall.ripple(
          t[0],
          t[1],
          { x: i.x - 1, y: i.y - 1, w: i.w + 3, h: n.rows - i.y + 2 },
          7,
        ),
          this.open(e));
      }
      open(e) {
        ((this.sel = e), (this.opened = I[e].slug));
      }
      reach(e) {
        e !== this.sel && this.L && !this.wall.busy
          ? this.select(e, [this.L.view.x, this.L.view.y], this.L)
          : this.open(e);
      }
      drawList(e) {
        let { g: t, ui: n, L: r } = e,
          i = r.rail.x * 12,
          a = r.rail.w * 12,
          o = da(e, xo),
          s = o - 6,
          c =
            r.rows * 12 - o - I.length * To - wo >= Eo.above + Eo.below
              ? Eo
              : Do;
        (I.forEach((e, s) => {
          !e.client &&
            I[s - 1]?.client &&
            ((o += c.above), t.text(So, i, o, 1, 4), (o += wo + c.below));
          let l = { x: i - 6, y: o - 4, w: a + 6, h: To },
            u = n.hit(l.x, l.y, l.w, l.h);
          (s === this.sel
            ? (t.rect(l.x, l.y, l.w, l.h, 2), t.text(e.name, i, o, 3))
            : (t.text(e.name, i, o, u.hover ? 4 : 1),
              u.hover && t.rect(i, o + 9, e.name.length * 6 - 1, 1, 4)),
            u.click && this.select(s, [r.view.x, Math.floor(l.y / 12)], r),
            (o += To));
        }),
          n.block(i - 6, s, a + 6, o - s));
      }
      drawPager(e) {
        let { g: t, ui: n, L: r } = e,
          [i, a] = r.exit,
          o = a * 12,
          s = [
            [r.pad, -1],
            [i - 4, 1],
          ];
        for (let [e, i] of s) {
          let s = n.hit(e * 12, o, 24, 24);
          (s.hover && t.rect(e * 12, o, 24, 24, 2),
            t.sprite(bo, e * 12, o, s.hover ? 3 : 1, 3, i > 0),
            s.click && this.select(this.sel + i, [e + 1, a + 1], r));
        }
        let c = [s[0][0] + 2, s[1][0]],
          l = ((c[0] + c[1]) * 12) / 2,
          u = (2 * I.length - 1) * 6;
        if (u > (c[1] - c[0] - 1) * 12) {
          let e = `${this.sel + 1} / ${I.length}`;
          t.text(e, Math.round(l - b(e) / 2), o + 8, 1);
          return;
        }
        let d = Math.round((l - u / 2) / 6) * 6;
        I.forEach((e, n) => {
          let r = d + n * 12;
          n === this.sel
            ? t.rect(r, o + 9, 6, 6, 1)
            : t.frame(r, o + 9, 6, 6, 1, 5);
        });
      }
      draw(e) {
        if (
          ((this.L = e.L),
          (this.view = pa(e)),
          e.L.stacked ? this.drawPager(e) : this.drawList(e),
          (this.page = this.pageFor(this.sel, e)),
          (this.page.marked = this.marked),
          this.turning)
        ) {
          this.turning = !1;
          let { shots: e } = I[this.sel],
            t = this.page.turn();
          t >= 0 && this.say(`Picture ${t + 1} of ${e.length}. ${e[t].alt}.`);
        }
        this.page.draw(e, this.view.x, this.view.y, this.view.h);
      }
      turn(e) {
        (this.point(ur, e), (this.turning = !0));
      }
      point(e, t = this.sel) {
        ((this.marked = e), this.reach(t));
      }
      seek(e) {
        let t = I.findIndex((t) => t.slug === e);
        t >= 0 && this.reach(t);
      }
      overlays() {
        return this.page
          ? this.page.overlays(this.view.x, this.view.y, this.view.h)
          : [];
      }
      swipe(e, t) {
        let { L: n } = t;
        this.select(
          this.sel - e,
          [e < 0 ? n.cols : 0, n.view.y + (n.view.h >> 1)],
          n,
        );
      }
      key(e, t) {
        let n = [t.L.view.x, t.L.view.y];
        if (e.key === `ArrowRight`) this.select(this.sel + 1, n, t.L);
        else if (e.key === `ArrowLeft`) this.select(this.sel - 1, n, t.L);
        else return !1;
        return !0;
      }
    },
    Mo = person.name,
    No = (e) => ({ ...e, image: e.image ?? about.banner.src }),
    Po = (e) => `${e} | ${Mo}`,
    Fo = [
      No({
        path: `/`,
        title: `${Mo}, software engineer`,
        description: gr.home,
        alt: about.banner.alt,
      }),
      No({
        path: `/work`,
        title: Po(hr.work),
        description: gr.work,
        alt: `The list of projects, beside the first of them open`,
      }),
      ...I.map((e) =>
        No({
          path: `/work/${e.slug}`,
          title: Po(e.name),
          description: e.summary[0],
          image: e.shots?.[0]?.src,
          alt: e.shots?.[0]?.alt ?? e.name,
        }),
      ),
      No({
        path: `/about`,
        title: Po(hr.about),
        description: `${yr.hello[0]} ${yr.place}`,
        alt: about.banner.alt,
      }),
      No({
        path: `/contact`,
        title: Po(hr.contact),
        description: br.line,
        alt: `Say hi: a button to send a letter, and a raven on a branch under the moon`,
      }),
    ],
    Io = (e) => Fo.find((t) => t.path === e) ?? Fo[0],
    Lo = `ui-monospace, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace`,
    Ro = 8,
    zo = class {
      root;
      page = null;
      cell = 0;
      sheet = document.createElement(`div`);
      fits = new Map();
      put = ``;
      pick = ``;
      constructor(e) {
        ((this.root = e),
          (e.style.fontFamily = Lo),
          e.append(this.sheet),
          listen(e, `scroll`, () => e.scrollTo(0, 0)));
      }
      show(e, t) {
        let n = t.fpx / t.dpr;
        (e !== this.page || n !== this.cell) &&
          (this.root.contains(getSelection()?.anchorNode ?? null) &&
            getSelection()?.removeAllRanges(),
          (this.page = e),
          (this.cell = n),
          this.sheet.replaceChildren(...this.set(e?.writing ?? [])),
          (this.put = ``));
        let r = t.theme.slots[4] + `66`;
        if (
          (r !== this.pick &&
            this.root.style.setProperty(`--pick`, (this.pick = r)),
          !e)
        )
          return;
        let { x: i, y: a, w: o, h: s, top: c } = e.placed,
          l = [i, a, o, s, c].join();
        l !== this.put &&
          ((this.put = l),
          Object.assign(this.root.style, {
            left: `${i * n}px`,
            top: `${a * n}px`,
            width: `${o * n}px`,
            height: `${s * n}px`,
          }),
          (this.sheet.style.transform = `translateY(${-c * n}px)`));
      }
      set(e) {
        let { cell: t } = this,
          n = 0;
        return e.map(
          ({ x: e, y: r, scale: i, pitch: a, lines: o, link: s }) => {
            let c = r - (a - Ro * i) / 2,
              l = Math.max(...o.map((e) => e.length)),
              u = s ?? { x: e, y: c, w: (l + 1) * 6 * i, h: o.length * a },
              d = document.createElement(s ? `a` : `p`);
            return (
              Object.assign(d.style, {
                marginLeft: `${u.x * t}px`,
                marginTop: `${(u.y - n) * t}px`,
                width: `${u.w * t}px`,
                height: `${u.h * t}px`,
                paddingLeft: `${(e - u.x) * t}px`,
                paddingTop: `${(c - u.y) * t}px`,
                lineHeight: `${a * t}px`,
                ...this.fit(6 * i * t),
              }),
              (n = u.y + u.h),
              o.forEach((e, t) => {
                let n = document.createElement(`span`);
                ((n.textContent = t < o.length - 1 ? e + ` ` : e), d.append(n));
              }),
              d instanceof HTMLAnchorElement &&
                s &&
                ((d.href = s.href),
                (d.tabIndex = -1),
                (d.draggable = !1),
                s.href.startsWith(`http`) &&
                  Object.assign(d, { target: `_blank`, rel: `noopener` })),
              d
            );
          },
        );
      }
      fit(e) {
        let t = this.fits.get(e);
        if (!t) {
          let n = document.createElement(`span`);
          ((n.textContent = `0`.repeat(50)), this.root.append(n));
          let r = (e) => (
              (n.style.fontSize = `${e}px`),
              n.getBoundingClientRect().width / 50
            ),
            i = (e * 100) / r(100);
          ((t = { fontSize: `${i}px`, letterSpacing: `${e - r(i)}px` }),
            n.remove(),
            this.fits.set(e, t));
        }
        return t;
      }
    },
    Bo = canvas,
    K = new Gt(Bo),
    q = he(K),
    J = new de(K),
    Vo = new Pn(K, q),
    Y = new Se(),
    Ho = new zo(words),
    Uo = sections,
    Wo = mirror,
    X = new yo(),
    Go = status,
    Ko = new jo(K, (e) => (Go.textContent = e)),
    Z = { home: X, work: Ko, about: new ha(), contact: new ao(K) },
    qo = Object.keys(Z);
  function Jo() {
    let [e, t] = location.pathname.slice(1).split(`/`);
    return qo.includes(e)
      ? [e, t || location.hash.slice(1) || void 0]
      : [`home`];
  }
  var Yo = Jo();
  function Xo(e) {
    let t = Z[e].opened;
    return e === `home` ? `/` : t ? `/${e}/${t}` : `/${e}`;
  }
  var Zo = ``;
  function Qo() {
    let e = location.pathname;
    if (e !== Zo) {
      Zo = e;
      document.title = Io(e).title;
      onPathChange(e);
    }
  }
  function $o(e, t = !1) {
    try {
      return (t ? sessionStorage : localStorage).getItem(e);
    } catch {
      return null;
    }
  }
  function es(e, t, n = !1) {
    try {
      (n ? sessionStorage : localStorage).setItem(e, t);
    } catch {}
  }
  function ts() {
    let e = O.findIndex((e) => e.name === $o(`wall-theme`));
    return e >= 0
      ? e
      : Math.max(
          0,
          O.findIndex((e) => e.name === `night`),
        );
  }
  var Q = {
    route: Yo[0],
    focus: -1,
    theme: ts(),
    backdrop: backdrops.includes($o("porto-backdrop"))
      ? $o("porto-backdrop")
      : backdrops[0],
    go(e, t, n = !0) {
      if (e === Q.route) return;
      let r = t ?? [q.cols >> 1, q.rows >> 1];
      (K.ripple(r[0], r[1]),
        (Q.route = e),
        Z[e].arrive?.(performance.now()),
        n && history.pushState(null, ``, Xo(e)),
        is());
    },
    setTheme(e, t) {
      e !== Q.theme &&
        ((Q.theme = e),
        K.applyTheme(O[e], !0, t[0], t[1]),
        J.rebuild(),
        es(`wall-theme`, O[e].name));
    },
    nextTheme() {
      let e = (Q.theme + 1) % O.length;
      Q.setTheme(e, en(q, Q.route !== `home`, e));
    },
    nextBackdrop(origin) {
      this.setBackdrop(
        backdrops[(backdrops.indexOf(this.backdrop) + 1) % backdrops.length],
        origin,
      );
    },
    setBackdrop(e, t) {
      e !== Q.backdrop &&
        (K.ripple(t[0], t[1]),
        Vo.cancel(),
        (Q.backdrop = e),
        es("porto-backdrop", e));
    },
    replayIntro() {
      X.intro();
    },
    get opening() {
      return X.showingName;
    },
  };
  (K.applyTheme(O[Q.theme], !1),
    J.rebuild(),
    Q.route === `home` && !$o(`wall-opened`, !0)
      ? X.intro()
      : Z[Q.route].arrive?.(performance.now()),
    as(Yo[1]),
    es(`wall-opened`, `yes`, !0));
  var ns = (e) => e.pointerType !== `mouse`;
  (listen(window, `pointermove`, (e) => {
    if (isPanelOpen() || !e.isPrimary) return;
    if (e.target.closest?.("[data-notebook-scene]")) {
      Y.leave();
      return;
    }
    let [t, n] = K.toCell(e.clientX, e.clientY);
    if (Y.fx >= 0) {
      let e = Math.ceil(Math.max(Math.abs(t - Y.fx), Math.abs(n - Y.fy)) / 12);
      for (let r = 1; r < e; r++)
        J.touch(
          Math.floor((Y.fx + ((t - Y.fx) * r) / e) / 12),
          Math.floor((Y.fy + ((n - Y.fy) * r) / e) / 12),
        );
    }
    Y.move(t, n, ns(e), e.timeStamp);
  }),
    listen(document.documentElement, `pointerleave`, () => Y.leave()),
    listen(window, `pointerdown`, (e) => {
      if (
        isPanelOpen() ||
        !e.isPrimary ||
        e.target.closest?.("[data-notebook-scene]")
      )
        return;
      let [t, n] = K.toCell(e.clientX, e.clientY);
      Q.route === `home` && X.showingName
        ? (Y.move(t, n, ns(e), e.timeStamp), X.skip())
        : Y.down(t, n, ns(e), e.timeStamp);
    }),
    listen(window, `pointerup`, (e) => {
      if (
        isPanelOpen() ||
        !e.isPrimary ||
        e.target.closest?.("[data-notebook-scene]")
      )
        return;
      let [t, n] = K.toCell(e.clientX, e.clientY);
      Y.up(t, n, e.timeStamp);
    }),
    listen(window, `pointercancel`, () => {
      (Y.cancel(), Vo.cancel());
    }),
    listen(words, `click`, (e) => {
      let t = e.target.closest(`a`)?.getAttribute(`href`);
      if (!t) return;
      let n =
        getSelection()?.isCollapsed === !1 ? -1 : (Z[Q.route].follow?.(t) ?? 0);
      (n && e.preventDefault(),
        n > 0 &&
          setTimeout(
            () =>
              t.startsWith(`http`)
                ? window.open(t, `_blank`, `noopener`)
                : (location.href = t),
            n,
          ));
    }),
    listen(Bo, `contextmenu`, (e) => {
      Y.touch && e.preventDefault();
    }),
    listen(
      window,
      `wheel`,
      (e) => {
        if (isPanelOpen() || e.target.closest?.("[data-notebook-scene]"))
          return;
        e.preventDefault();
        let t = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
        Z[Q.route].page?.wheel((t * K.dpr) / K.fpx);
      },
      { passive: !1 },
    ),
    listen(window, `keydown`, (e) => {
      if (isPanelOpen() || e.defaultPrevented) return;
      if (!(e.metaKey || e.ctrlKey || e.altKey)) {
        if (e.key === `t` || e.key === `T`) Q.nextTheme();
        else if (Q.route === `home` && (e.key === "b" || e.key === "B"))
          Q.nextBackdrop(q.toggle);
        else if (Q.route === `home` && X.showingName)
          e.key !== `Tab` && e.key !== `Shift` && X.skip();
        else if (
          !(
            e.key === ` ` && document.activeElement instanceof HTMLButtonElement
          ) &&
          (Z[Q.route].key?.(e, $) || Z[Q.route].page?.key(e))
        )
          e.preventDefault();
        else if (e.key === `Escape` && Q.route !== `home`) {
          let e = G.findIndex((e) => e.id === Q.route);
          (Q.go(`home`, [q.exit[0] + 1, q.exit[1] + 1]),
            Uo.children[e].focus());
        }
      }
    }));
  function rs() {
    let [e, t] = Jo();
    (Q.go(e, void 0, !1), as(t));
  }
  (listen(window, `popstate`, rs),
    listen(document, `click`, (e) => {
      let t = e.target.closest(`a`);
      if (!e.defaultPrevented && t && openPanel(t.getAttribute("href"))) {
        e.preventDefault();
        Y.cancel();
        return;
      }
      !t ||
        t.target ||
        t.origin !== location.origin ||
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey ||
        (e.preventDefault(),
        history.pushState(null, ``, t.pathname + t.hash),
        rs());
    }),
    listen(window, `resize`, () => {
      (K.resize(), (q = he(K)), ($.L = q), J.rebuild(), Vo.rebuild(q));
      for (let e of qo) Z[e].relayout?.();
    }),
    G.forEach((e, t) => {
      let n = Uo.children[t];
      (listen(n, `focus`, () => {
        ((Q.focus = t), X.showingName && X.skip());
      }),
        listen(n, `blur`, () => (Q.focus = -1)),
        listen(n, `click`, () => {
          Q.route === `home`
            ? X.choose(t)
            : Q.go(Q.route === e.id ? `home` : e.id);
        }));
    }));
  function is() {
    let e = Q.route !== `home`;
    (G.forEach((t, n) => {
      let r = Uo.children[n];
      ((r.tabIndex = e ? -1 : 0),
        t.id === Q.route
          ? r.setAttribute(`aria-current`, `page`)
          : r.removeAttribute(`aria-current`));
    }),
      e &&
        Uo.contains(document.activeElement) &&
        Wo.querySelector(`[data-route="${Q.route}"] h2`)?.focus());
  }
  function as(e) {
    if (!e) return;
    Z[Q.route].seek?.(e);
    let t = document.getElementById(e);
    t && Wo.contains(t) && Wo.contains(document.activeElement) && t.focus();
  }
  (is(),
    listen(Wo, `focusin`, (e) => {
      let t = e.target.closest(`a, [data-pictures]`),
        n = t?.closest(`[data-route]`)?.dataset.route;
      if (!t || !n) return;
      let r = t.closest(`[data-item]`)?.dataset.item;
      (X.showingName && X.skip(),
        Q.go(n),
        Z[n].point?.(
          t.getAttribute(`href`) ?? `pictures`,
          r === void 0 ? void 0 : +r,
        ));
    }),
    listen(Wo, `focusout`, (e) => {
      let t = e.target.closest(`[data-route]`)?.dataset.route;
      t && Z[t].point?.(null);
    }),
    listen(Wo, `click`, (e) => {
      let t = e.target.closest(`[data-pictures]`)?.closest(`[data-item]`)
        ?.dataset.item;
      t !== void 0 && (Q.go(`work`), Ko.turn(+t));
    }));
  var os = 30,
    ss = 45,
    cs = 0;
  for (let e of [
    `pointermove`,
    `pointerdown`,
    `pointerup`,
    `wheel`,
    `keydown`,
    `focusin`,
    `resize`,
  ])
    listen(window, e, () => (cs = 0), { capture: !0, passive: !0 });
  var $ = { g: K.g, wall: K, ui: Y, t: 0, dt: 0, L: q, app: Q },
    ls = performance.now(),
    us = !1;
  function ds(e) {
    if (((frame = requestAnimationFrame(ds)), cs >= os && e - ls < ss)) return;
    let t = Math.min(0.05, Math.max(0, (e - ls) / 1e3));
    ((ls = e),
      ($.g = K.begin()),
      ($.t = e),
      ($.dt = t),
      Y.fx >= 0 && J.touch(Math.floor(Y.fx / 12), Math.floor(Y.fy / 12)),
      J.update(t));
    let n = Q.route === `home`,
      r = n && Q.backdrop === `dinos`,
      i = n && Q.backdrop === "clouds";
    (r && (Vo.update(t, e, Y), Vo.drawLand(e, X.cover($))),
      J.drawBack($.g, e, i),
      n &&
        Q.backdrop === "skyline" &&
        ($.g.paint(
          Et,
          q.width - q.pad * 12 - Et[0].length - 8,
          q.top * 12 + 14,
          W,
        ),
        drawSkyline($)),
      r && Vo.drawLife(e));
    let a = Z[Q.route];
    (Y.dragged && a.page?.drag(-Y.dragged),
      Y.flung && a.page?.fling(-Y.flung),
      Y.swiped && a.swipe?.(Y.swiped, $),
      a.draw($));
    let o = Xo(Q.route);
    (o !== location.pathname && history.replaceState(null, ``, o),
      Qo(),
      Ho.show(Z[Q.route].page ?? null, K),
      J.drawFront($.g, e, i),
      tn($),
      r && Vo.drawReticle($.g, Y, e),
      nn($),
      us || ((us = !0), K.ripple(q.cols >> 1, q.rows >> 1, void 0, 11)),
      (cs = K.present(e, Z[Q.route].overlays?.() ?? []) ? 0 : cs + 1),
      Y.consumed ||
        (r && Y.pressed
          ? Vo.press(e)
          : !r && Y.clicked && J.launch(Y.fx, Y.fy)),
      Y.released && Vo.release(Y.fx, Y.fy, e),
      Y.endFrame());
  }
  frame = requestAnimationFrame(ds);
  return () => {
    listeners.abort();
    cancelAnimationFrame(frame);
    words.replaceChildren();
  };
}
