// Small, dependency-free geometry kit for the plant illustrations.
//
// Every plant is generated from a seed with a deterministic PRNG, so the same
// seed always yields the same leaf. The illustrations are server components:
// this runs once at build time and ships as plain SVG, never as client JS.

export type Pt = readonly [number, number];
export type Cubic = readonly [Pt, Pt, Pt, Pt];

export const DEG = Math.PI / 180;

/** mulberry32 — tiny, fast, good enough for organic jitter. */
export function rng(seed: number): () => number {
  let a = (seed * 2654435761) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
// One decimal is sub-pixel at every size the plants are drawn, and keeps the
// inlined SVG (and the RSC payload that repeats it) noticeably smaller.
const r1 = (n: number) => Math.round(n * 10) / 10;
export const fmt = (p: Pt) => `${r1(p[0])} ${r1(p[1])}`;

export const add = (a: Pt, b: Pt): Pt => [a[0] + b[0], a[1] + b[1]];
export const sub = (a: Pt, b: Pt): Pt => [a[0] - b[0], a[1] - b[1]];
export const mul = (a: Pt, k: number): Pt => [a[0] * k, a[1] * k];
export const len = (a: Pt) => Math.hypot(a[0], a[1]);
export const norm = (a: Pt): Pt => {
  const l = len(a) || 1;
  return [a[0] / l, a[1] / l];
};
/** Right-hand normal in screen space (y grows downward): up → right. */
export const perp = (a: Pt): Pt => [-a[1], a[0]];
/** Unit vector `deg` degrees clockwise from straight up. */
export const heading = (deg: number): Pt => [Math.sin(deg * DEG), -Math.cos(deg * DEG)];

export function quadAt(p0: Pt, c: Pt, p1: Pt, t: number): Pt {
  const u = 1 - t;
  return [
    u * u * p0[0] + 2 * u * t * c[0] + t * t * p1[0],
    u * u * p0[1] + 2 * u * t * c[1] + t * t * p1[1],
  ];
}

export function quadTan(p0: Pt, c: Pt, p1: Pt, t: number): Pt {
  return norm([
    2 * (1 - t) * (c[0] - p0[0]) + 2 * t * (p1[0] - c[0]),
    2 * (1 - t) * (c[1] - p0[1]) + 2 * t * (p1[1] - c[1]),
  ]);
}

export function cubicAt([p0, c1, c2, p1]: Cubic, t: number): Pt {
  const u = 1 - t;
  const a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t;
  return [
    a * p0[0] + b * c1[0] + c * c2[0] + d * p1[0],
    a * p0[1] + b * c1[1] + c * c2[1] + d * p1[1],
  ];
}

/** A closed path through consecutive cubic segments (each starts where the last ended). */
export function cubicsPath(segs: readonly Cubic[]): string {
  return `M ${fmt(segs[0][0])} ${segs.map((s) => `C ${fmt(s[1])} ${fmt(s[2])} ${fmt(s[3])}`).join(' ')} Z`;
}

export function sampleCubics(segs: readonly Cubic[], perSeg = 18): Pt[] {
  const out: Pt[] = [];
  for (const s of segs) for (let i = 0; i < perSeg; i++) out.push(cubicAt(s, i / perSeg));
  return out;
}

export function pointInPolygon([x, y]: Pt, poly: readonly Pt[]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

/** Distance from `o` along `dir` to the polygon's edge (marching; fine at leaf scale). */
export function distanceToEdge(o: Pt, dir: Pt, poly: readonly Pt[], max = 200, step = 0.4): number {
  let d = 0;
  while (d < max && pointInPolygon(add(o, mul(dir, d)), poly)) d += step;
  return d;
}

export const polyline = (pts: readonly Pt[], closed = false) =>
  `M ${pts.map(fmt).join(' L ')}${closed ? ' Z' : ''}`;

/** A filled band around a centerline, `width(u)` wide at u∈[0,1] along it. */
export function ribbon(center: readonly Pt[], width: (u: number) => number): string {
  const left: Pt[] = [];
  const right: Pt[] = [];
  const n = center.length;
  for (let i = 0; i < n; i++) {
    const a = center[Math.max(0, i - 1)];
    const b = center[Math.min(n - 1, i + 1)];
    const nrm = perp(norm(sub(b, a)));
    const w = width(i / (n - 1)) / 2;
    left.push(add(center[i], mul(nrm, w)));
    right.push(add(center[i], mul(nrm, -w)));
  }
  return polyline([...left, ...right.reverse()], true);
}

/** Pointed lens (a simple leaf blade) from a to b, `w` at its widest. */
export function lens(a: Pt, b: Pt, w: number, bias = 0.5): string {
  const d = sub(b, a);
  const n = perp(norm(d));
  const m = add(a, mul(d, bias));
  return `M ${fmt(a)} Q ${fmt(add(m, mul(n, w * 2)))} ${fmt(b)} Q ${fmt(add(m, mul(n, -w * 2)))} ${fmt(a)} Z`;
}

/** Quadratic curve as a path fragment. */
export const quadPath = (p0: Pt, c: Pt, p1: Pt) => `M ${fmt(p0)} Q ${fmt(c)} ${fmt(p1)}`;
