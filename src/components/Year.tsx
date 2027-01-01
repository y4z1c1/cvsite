'use client';
import { useEffect, useState } from 'react';

// The current year. The page is built once and served as a static file, so a
// year written at build time goes stale every January. This renders the
// build's year first (`built`, so server and browser agree), then follows the
// visitor's own clock.
export default function Year({ built }: { built: number }) {
  const [year, setYear] = useState(built);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <>{year}</>;
}
