'use client';
/* eslint-disable @next/next/no-img-element -- a hand-managed stack of
   preloaded frames; next/image's wrapper markup and lazy loading would fight
   the instant frame swap. */
import { useEffect, useRef, useState } from 'react';
import { useCursorDirection } from '@/hooks/useCursorDirection';
import { FRAME_KEYS, frameSrc } from '@/lib/avatarFrames';

/**
 * The portrait in the hero, with the head turned toward the cursor (on touch
 * screens it glances around on its own every few seconds).
 *
 * All 13 head-turn frames are rendered stacked and toggled by opacity instead
 * of swapping one `src`: swapping would flash while each frame decodes, while
 * toggling layers that are already decoded is instant. The swap is a hard cut,
 * not a fade; each frame has its own framing, so a crossfade ghosts two heads.
 * The resting frame is ~10 KB and doubles as the first-paint image.
 */
export default function Avatar({ alt }: { alt: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  // Only follow the cursor while the portrait is on screen.
  const [onScreen, setOnScreen] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const frame = useCursorDirection(ref, onScreen);

  return (
    <span ref={ref} className="avatar">
      {FRAME_KEYS.map((key) => (
        <img
          key={key}
          src={frameSrc(key)}
          alt={key === 'c' ? alt : ''}
          aria-hidden={key !== 'c'}
          className={key === frame ? 'is-active' : undefined}
          // the resting frame is the one that matters for first paint; the
          // other twelve are only needed once the head turns
          fetchPriority={key === 'c' ? 'high' : 'low'}
          decoding="async"
          draggable={false}
        />
      ))}
    </span>
  );
}
