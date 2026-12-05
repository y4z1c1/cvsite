import { fmt } from './geometry';
import { monsteraShape } from './Monstera';

// The monstera as a standalone SVG string with literal colors — for places
// that can't use CSS variables: the favicon and the link-preview image.
export function monsteraSvg({
  seed,
  fill,
  vein,
  shade,
  rotate = 0,
}: {
  seed: number;
  fill: string;
  vein: string;
  shade: string;
  rotate?: number;
}): string {
  const g = monsteraShape(seed);
  const holes = g.holes
    .map((h) => `<ellipse cx="${h.cx.toFixed(2)}" cy="${h.cy.toFixed(2)}" rx="${h.rx.toFixed(2)}" ry="${h.ry.toFixed(2)}" transform="rotate(${h.a.toFixed(1)} ${fmt([h.cx, h.cy])})" fill="#000"/>`)
    .join('');
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-64 -112 128 140">` +
    `<defs><mask id="m" maskUnits="userSpaceOnUse" x="-80" y="-120" width="160" height="170">` +
    `<path d="${g.outline}" fill="#fff"/><path d="${g.cuts}" fill="#000"/>${holes}</mask></defs>` +
    `<g transform="rotate(${rotate} 0 -45)">` +
    `<path d="M 0 2 Q ${(-g.bend * 0.8).toFixed(2)} 14 ${(g.bend * 1.6).toFixed(2)} 26" fill="none" stroke="${fill}" stroke-width="3.4" stroke-linecap="round"/>` +
    `<g mask="url(#m)"><rect x="-80" y="-120" width="160" height="170" fill="${fill}"/>` +
    `<path d="${g.fold}" fill="${shade}" opacity="0.38"/>` +
    `<path d="${g.veins}" fill="none" stroke="${vein}" stroke-width="0.8"/>` +
    `<path d="${g.midrib}" fill="none" stroke="${vein}" stroke-width="1.4"/></g></g></svg>`
  );
}

export const svgDataUri = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
