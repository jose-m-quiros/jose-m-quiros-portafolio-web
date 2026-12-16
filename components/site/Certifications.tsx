'use client';

import { certifications } from '@/content/certifications';
import { AREAS } from '@/lib/constants';
import type { Area, Locale } from '@/lib/types';
import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';

type Props = {
  locale: Locale;
  areas: Record<Area, string>;
  copy: { filterLabel: string; all: string; verify: string; newTab: string };
};

export default function Certifications({ locale, areas, copy }: Props) {
  const [filter, setFilter] = useState<Area | null>(null);
  const formatter = new Intl.DateTimeFormat(locale === 'es' ? 'es-CR' : 'en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });

  const visible = certifications
    .filter((cert) => !filter || cert.area === filter)
    .sort(
      (a, b) =>
        Number(b.featured ?? false) - Number(a.featured ?? false) || b.date.localeCompare(a.date)
    );

  return (
    <>
      <div className="cert-filter" role="group" aria-label={copy.filterLabel}>
        <button type="button" aria-pressed={filter === null} onClick={() => setFilter(null)}>
          {copy.all} <span>{certifications.length}</span>
        </button>
        {AREAS.map((area) => (
          <button
            key={area}
            type="button"
            data-area={area}
            aria-pressed={filter === area}
            onClick={() => setFilter(area)}
          >
            {areas[area]} <span>{certifications.filter((cert) => cert.area === area).length}</span>
          </button>
        ))}
      </div>

      <ul className="cert-list">
        {visible.map((cert) => (
          <li key={cert.id} data-area={cert.area} data-featured={cert.featured || undefined}>
            <a
              href={`https://www.credly.com/badges/${cert.id}`}
              target="_blank"
              rel="noopener noreferrer"
              title={copy.verify}
            >
              <strong lang="en">{cert.name}</strong>
              <span>
                {cert.issuer}, {formatter.format(new Date(`${cert.date}-01T00:00:00Z`))}
              </span>
              <ArrowUpRight size={16} aria-hidden="true" />
              <span className="sr-only">({copy.newTab})</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
