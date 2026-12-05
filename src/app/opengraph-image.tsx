import { ImageResponse } from 'next/og';
import { monsteraSvg, svgDataUri } from '@/components/botanical/svgString';

// Link-preview card: paper, a monstera, the name. Rendered once at build time.
export const runtime = 'nodejs';
export const alt = 'Yusuf Anıl Yazıcı — software engineer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpengraphImage() {
  const leaf = svgDataUri(monsteraSvg({ seed: 4, fill: '#2d573f', vein: 'rgba(238,230,211,0.45)', shade: '#1e3b2b', rotate: -24 }));
  const small = svgDataUri(monsteraSvg({ seed: 12, fill: '#4c7a58', vein: 'rgba(238,230,211,0.4)', shade: '#1e3b2b', rotate: 30 }));

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          position: 'relative',
          background: '#eee6d3',
          color: '#1c2920',
          padding: '80px 96px',
          overflow: 'hidden',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- satori, not the DOM */}
        <img src={leaf} width={620} height={678} style={{ position: 'absolute', right: -90, top: -40 }} alt="" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={small} width={300} height={328} style={{ position: 'absolute', right: 380, bottom: -150 }} alt="" />
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 22, width: 680 }}>
          <div style={{ fontSize: 24, letterSpacing: 4, color: '#4b5a4e', textTransform: 'uppercase' }}>Software engineer · Istanbul</div>
          <div style={{ fontSize: 104, fontWeight: 700, lineHeight: 0.95, letterSpacing: -3 }}>Yusuf Anıl Yazıcı</div>
          <div style={{ fontSize: 32, color: '#4b5a4e', lineHeight: 1.3 }}>
            I build products end to end, with AI agents as my pair.
          </div>
          <div style={{ fontSize: 26, color: '#b4573a', marginTop: 10 }}>yusufanilyazici.com</div>
        </div>
      </div>
    ),
    size,
  );
}
