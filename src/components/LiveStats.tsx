'use client';
import type { Lang } from '@/content/copy';
import type { Project } from '@/lib/projects';
import { useLiveStats } from '@/hooks/useLiveStats';
import CountUp from './CountUp';

// A project's counts on one line, each counting up as it appears.
// Last-known-good numbers render first (and stay, if the fetch fails); live
// ones replace them key by key — a missing key means that upstream count
// failed, never zero.
export default function LiveStats({ stats, lang, wait }: { stats: Project['stats']; lang: Lang; wait: number }) {
  const live = useLiveStats();
  return (
    <p className="flex flex-wrap gap-x-4 text-[0.9rem] leading-snug">
      {stats.map((s) => (
        <span key={s.label.en} className="whitespace-nowrap">
          <span className="font-bold text-leaf dark:text-leaf-light">
            <CountUp
              value={(s.metricKey ? live?.metrics[s.metricKey] : undefined) ?? s.value}
              locale={lang === 'tr' ? 'tr-TR' : 'en-US'}
              wait={wait}
            />
          </span>{' '}
          <span className="text-ink-faint">{s.short?.[lang] ?? s.label[lang]}</span>
        </span>
      ))}
    </p>
  );
}
