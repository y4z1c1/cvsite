import type { CSSProperties } from 'react';
import {
  type Cubic, type Pt, DEG, add, cubicsPath, distanceToEdge, fmt, lerp, mul, perp, polyline,
  quadAt, quadPath, quadTan, ribbon, rng, sampleCubics,
} from './geometry';

// Monstera deliciosa, adult leaf: a cordate blade with slits running in from
// the margin between the lateral veins, and a row of holes (fenestrations)
// near the midrib. Local frame: the petiole meets the blade at the sinus
// (0,0); the tip is at (0,-100).

type Hole = { cx: number; cy: number; rx: number; ry: number; a: number };

export type MonsteraShape = {
  outline: string;
  cuts: string;
  holes: Hole[];
  veins: string;
  midrib: string;
  fold: string;
  bend: number;
};

// Canonical right half, tip → sinus. Jittered per side so no leaf is symmetric.
function half(j: (n: number) => number): Cubic[] {
  const T: Pt = [0, -100];
  const A1: Pt = [47 + j(2.5), -61 + j(3)];
  const A2: Pt = [39 + j(2.5), 4 + j(2)];
  const A3: Pt = [6 + j(1), 11 + j(1.5)];
  const O: Pt = [0, 0];
  return [
    [T, [14 + j(2), -97], [40 + j(2), -86], A1],
    [A1, [A1[0] + 6, A1[1] + 23], [A2[0] + 12, A2[1] - 16], A2],
    [A2, [A2[0] - 9, A2[1] + 11], [A3[0] + 9, A3[1] + 8], A3],
    [A3, [A3[0] - 3, A3[1] - 4], [1, 3], O],
  ];
}

const mirror = (segs: Cubic[], sx: number): Cubic[] =>
  segs
    .slice()
    .reverse()
    .map(([p0, c1, c2, p1]) => [
      [-p1[0] * sx, p1[1]],
      [-c2[0] * sx, c2[1]],
      [-c1[0] * sx, c1[1]],
      [-p0[0] * sx, p0[1]],
    ]);

export function monsteraShape(seed: number): MonsteraShape {
  const r = rng(seed);
  const j = (n: number) => (r() - 0.5) * 2 * n;

  const bend = j(6);
  const P0: Pt = [0, 0];
  const C: Pt = [bend, -50];
  const P1: Pt = [0, -100];

  const right = half(j);
  const left = mirror(half(j), 1 + j(0.05));
  const segs = [...right, ...left];
  const poly = sampleCubics(segs, 24);

  const veins: string[] = [];
  const cuts: string[] = [];
  const holes: Hole[] = [];

  const dirAt = (s: number, side: number, deg: number): Pt => {
    const t = quadTan(P0, C, P1, s);
    const n = mul(perp(t), side);
    return add(mul(t, Math.cos(deg * DEG)), mul(n, Math.sin(deg * DEG)));
  };

  for (const side of [1, -1]) {
    const count = 8 + (r() < 0.5 ? 1 : 0);
    const vs: { s: number; phi: number }[] = [];
    for (let i = 0; i < count; i++) {
      const s = lerp(0.05, 0.86, (i + 0.5 + j(0.22)) / count);
      const phi = lerp(118, 38, Math.pow(s, 0.85)) + j(4);
      vs.push({ s, phi });
      const m = quadAt(P0, C, P1, s);
      const c = add(m, mul(dirAt(s, side, phi), 30));
      const e = add(c, mul(dirAt(s, side, phi - 26), 44));
      veins.push(quadPath(m, c, e));
    }

    for (let k = 0; k < vs.length - 1; k++) {
      const s = (vs[k].s + vs[k + 1].s) / 2;
      const phi = (vs[k].phi + vs[k + 1].phi) / 2;
      const m = quadAt(P0, C, P1, s);
      const d = dirAt(s, side, phi);
      const R = distanceToEdge(m, d, poly);
      if (R < 8) continue;

      const hasCut = s < 0.8 && r() > 0.1;
      const rIn = R * lerp(0.4, 0.62, r());
      if (hasCut) {
        const start = add(m, mul(d, rIn));
        const ctrl = add(m, mul(d, (rIn + R) / 2 + 3));
        const end = add(ctrl, mul(dirAt(s, side, phi - 16), (R - rIn) / 2 + 14));
        const wMax = lerp(2.6, 4.4, r()) * Math.min(1.15, R / 42);
        const center: Pt[] = [];
        for (let i = 0; i <= 14; i++) center.push(quadAt(start, ctrl, end, i / 14));
        cuts.push(ribbon(center, (u) => 0.45 + (wMax - 0.45) * Math.pow(u, 1.1)));
      }

      if (r() < 0.82 && R > 14) {
        const limit = hasCut ? rIn - 2.5 : R * 0.72;
        const scale = Math.min(1.2, R / 44);
        const rx = lerp(2.4, 4.6, r()) * scale;
        const ry = rx * lerp(0.36, 0.52, r());
        const rh = lerp(0.16, 0.26, r()) * R + 3;
        const a = (Math.atan2(d[1], d[0]) * 180) / Math.PI;
        if (rh + rx < limit) {
          const p = add(m, mul(d, rh));
          holes.push({ cx: p[0], cy: p[1], rx, ry, a });
          const rh2 = rh + rx * 2 + 3;
          const rx2 = rx * 0.75;
          if (r() < 0.4 && rh2 + rx2 < limit) {
            const p2 = add(m, mul(d, rh2));
            holes.push({ cx: p2[0], cy: p2[1], rx: rx2, ry: ry * 0.8, a });
          }
        }
      }
    }
  }

  const foldSide = r() < 0.5 ? 1 : -1;
  const ridge: Pt[] = [];
  for (let i = 0; i <= 20; i++) ridge.push(quadAt(P0, C, P1, i / 20));
  const fold = polyline([...ridge, [80 * foldSide, -110], [80 * foldSide, 30], [0, 30]], true);

  return {
    outline: cubicsPath(segs),
    cuts: cuts.join(' '),
    holes,
    veins: veins.join(' '),
    midrib: quadPath(P0, C, P1),
    fold,
    bend,
  };
}

type Tone = 'deep' | 'base' | 'mid';
const FILL: Record<Tone, string> = { deep: 'var(--leaf-deep)', base: 'var(--leaf)', mid: 'var(--leaf-mid)' };

type LeafProps = {
  seed: number;
  /** Unique per page — scopes the mask id. */
  uid: string;
  petiole?: number;
  tone?: Tone;
  print?: boolean;
};

/** The leaf as an SVG group in its local frame (sinus at 0,0, tip at 0,-100). */
export function MonsteraLeafG({ seed, uid, petiole = 0, tone = 'base', print = true }: LeafProps) {
  const g = monsteraShape(seed);
  const id = `ms-${uid}`;
  const box = { x: -80, y: -120, width: 160, height: 170 };
  const stalkEnd: Pt = [g.bend * 1.6, petiole];
  return (
    <g>
      <defs>
        <mask id={id} maskUnits="userSpaceOnUse" {...box}>
          <path d={g.outline} fill="#fff" />
          <path d={g.cuts} fill="#000" />
          {g.holes.map((h, i) => (
            <ellipse key={i} cx={h.cx} cy={h.cy} rx={h.rx} ry={h.ry} transform={`rotate(${h.a.toFixed(1)} ${fmt([h.cx, h.cy])})`} fill="#000" />
          ))}
        </mask>
      </defs>
      {petiole > 0 && (
        <path
          d={quadPath([0, 2], [g.bend * -0.8, petiole * 0.5], stalkEnd)}
          fill="none"
          style={{ stroke: FILL[tone] }}
          strokeWidth={2.8}
          strokeLinecap="round"
        />
      )}
      {print && (
        <g transform="translate(2.6 2.2)">
          <rect {...box} mask={`url(#${id})`} style={{ fill: 'var(--print)' }} />
        </g>
      )}
      <g mask={`url(#${id})`}>
        <rect {...box} style={{ fill: FILL[tone] }} />
        <path d={g.fold} style={{ fill: 'var(--leaf-deep)' }} opacity={0.38} />
        <path d={g.veins} fill="none" style={{ stroke: 'var(--vein)' }} strokeWidth={0.7} strokeLinecap="round" />
        <path d={g.midrib} fill="none" style={{ stroke: 'var(--vein)' }} strokeWidth={1.3} strokeLinecap="round" />
      </g>
    </g>
  );
}

type Props = LeafProps & { className?: string; style?: CSSProperties; title?: string };

/** Standalone leaf. Rotate/position it with CSS on the <svg>. */
export function Monstera({ className, style, title, petiole = 60, ...leaf }: Props) {
  return (
    <svg
      viewBox={`-62 -106 124 ${128 + petiole}`}
      className={className}
      style={style}
      overflow="visible"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <MonsteraLeafG petiole={petiole} {...leaf} />
    </svg>
  );
}
