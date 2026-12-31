'use client';
import { useEffect, useRef, useState } from 'react';

const easeOut = (t: number) => 1 - Math.pow(1 - t, 4);

/**
 * A number that counts up to `value`: from zero the first time (after `wait`
 * seconds, so it starts as its row fades in), and from wherever it is when
 * `value` changes later, e.g. when a live count replaces the stored one.
 * The server renders the final number, so it is right without JS, and people
 * who ask for less motion just get the number.
 */
export default function CountUp({ value, locale, wait = 0 }: { value: number; locale: string; wait?: number }) {
  const [shown, setShown] = useState(value);
  const current = useRef(0);
  const first = useRef(true);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(value);
      return;
    }
    const from = current.current;
    const duration = first.current ? 1600 : 900;
    const start = performance.now() + (first.current ? wait * 1000 : 0);
    first.current = false;
    setShown(from);
    let raf = requestAnimationFrame(function tick(now) {
      const t = Math.min(1, Math.max(0, (now - start) / duration));
      current.current = Math.round(from + (value - from) * easeOut(t));
      setShown(current.current);
      if (t < 1) raf = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(raf);
  }, [value, wait]);

  return <span className="tabular-nums">{new Intl.NumberFormat(locale).format(shown)}</span>;
}
