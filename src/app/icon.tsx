import { ImageResponse } from 'next/og';
import { monsteraSvg, svgDataUri } from '@/components/botanical/svgString';

export const runtime = 'nodejs';
export const size = { width: 64, height: 64 };
export const contentType = 'image/png';

// Favicon: a cream monstera leaf on deep green.
export default function Icon() {
  const leaf = svgDataUri(monsteraSvg({ seed: 4, fill: '#eee6d3', vein: 'rgba(30,59,43,0.25)', shade: '#c4d1b2' }));
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#1e3b2b', borderRadius: 14 }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- satori, not the DOM */}
        <img src={leaf} width={54} height={59} alt="" style={{ marginTop: 6 }} />
      </div>
    ),
    size,
  );
}
