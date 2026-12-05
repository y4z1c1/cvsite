import { ImageResponse } from 'next/og';
import { monsteraSvg, svgDataUri } from '@/components/botanical/svgString';

export const runtime = 'nodejs';
export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  const leaf = svgDataUri(monsteraSvg({ seed: 4, fill: '#eee6d3', vein: 'rgba(30,59,43,0.25)', shade: '#c4d1b2' }));
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#1e3b2b' }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- satori, not the DOM */}
        <img src={leaf} width={140} height={153} alt="" style={{ marginTop: 14 }} />
      </div>
    ),
    size,
  );
}
