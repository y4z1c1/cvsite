'use client';
import type { Lang } from '@/content/copy';
import type { Project } from '@/lib/projects';
import { useLiveStats } from '@/hooks/useLiveStats';

// Boğaziçi Çim's counts on one line: last-known-good numbers render first
// (and stay, if the fetch fails); live ones replace them key by key — a
// missing key means that upstream count failed, never zero.
export default function LiveStats({ stats, lang }: { stats: Project['stats']; lang: Lang }) {
  const live = useLiveStats();
  const nf = new Intl.NumberFormat(lang === 'tr' ? 'tr-TR' : 'en-US');
  return (
    <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
      {stats.map((s) => {
        const value = (s.metricKey ? live?.metrics[s.metricKey] : undefined) ?? s.value;
        return (
          <span key={s.label.en} className="whitespace-nowrap">
            <span className="display font-[560] tabular-nums text-leaf dark:text-leaf-light">{nf.format(value)}</span>{' '}
            <span className="label text-ink-faint">{s.label[lang]}</span>
          </span>
        );
      })}
    </p>
  );
}
