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
          <div className="status" aria-hidden="true">
            <span>9:41</span>
            <span className="island" />
            <span className="icons">
              <svg viewBox="0 0 18 12">
                <rect x="0" y="8" width="3" height="4" rx="0.8" />
                <rect x="5" y="5.5" width="3" height="6.5" rx="0.8" />
                <rect x="10" y="3" width="3" height="9" rx="0.8" />
                <rect x="15" y="0" width="3" height="12" rx="0.8" />
              </svg>
              <svg viewBox="0 0 16 12">
                <path d="M8 2.2c2.4 0 4.6.9 6.3 2.5l1.3-1.4A11 11 0 0 0 8 .3 11 11 0 0 0 .4 3.3l1.3 1.4A9 9 0 0 1 8 2.2Zm0 3.8c1.4 0 2.7.5 3.7 1.4L13 6a7.4 7.4 0 0 0-10 0l1.3 1.4C5.3 6.5 6.6 6 8 6Zm0 3.7c-.6 0-1.2.2-1.6.6L8 12l1.6-1.7c-.4-.4-1-.6-1.6-.6Z" />
              </svg>
              <svg viewBox="0 0 27 12">
                <rect x="0.5" y="0.5" width="23" height="11" rx="3" fill="none" stroke="currentColor" strokeOpacity="0.4" />
                <rect x="2" y="2" width="20" height="8" rx="1.8" />
                <path d="M25 4v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2Z" fillOpacity="0.45" />
              </svg>
            </span>
          </div>
          <img src={src} alt={alt} loading="lazy" />
        </div>
      </div>
    </div>
  );
}
