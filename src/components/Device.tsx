/* eslint-disable @next/next/no-img-element -- plain <img> inside CSS frames; files are pre-sized */
// Screenshot frames. Styles live in src/app/devices.css.

type Shot = { src: string; alt: string };

export function Laptop({ src, alt, className = '' }: Partial<Shot> & { className?: string }) {
  return (
    <div className={`device device-laptop ${className}`}>
      <div className="lid">
        <div className={`screen ${src ? '' : 'empty'}`}>{src ? <img src={src} alt={alt ?? ''} loading="lazy" /> : null}</div>
      </div>
      <div className="base" />
    </div>
  );
}

export function Tv({ src, alt, className = '', empty }: Partial<Shot> & { className?: string; empty?: string }) {
  return (
    <div className={`device device-tv ${className}`}>
      <div className="panel">
        <div className={`screen ${src ? '' : 'empty'}`}>{src ? <img src={src} alt={alt ?? ''} loading="lazy" /> : empty}</div>
      </div>
      <div className="stand" />
    </div>
  );
}

export function Phone({ src, alt, className = '' }: Shot & { className?: string }) {
  return (
    <div className={`device device-phone ${className}`}>
      <div className="body">
        <div className="screen">
          <img src={src} alt={alt} loading="lazy" />
        </div>
      </div>
    </div>
  );
}
