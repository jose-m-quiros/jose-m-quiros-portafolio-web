'use client';

import { AREAS } from '@/lib/constants';
import type { Area, Proof } from '@/lib/types';
import Link from 'next/link';
import { useState } from 'react';

type Props = {
  title: string;
  hint: string;
  proofs: Proof[];
  areas: Record<Area, string>;
};

/** Panel de conexiones: cada especialidad se enlaza con el trabajo que la respalda. */
export default function ProofPanel({ title, hint, proofs, areas }: Props) {
  const [selected, setSelected] = useState<Area>('net');

  const cables = AREAS.flatMap((area, from) =>
    proofs.flatMap((proof, to) =>
      proof.why[area]
        ? [
            {
              area,
              to,
              y1: ((from + 0.5) / AREAS.length) * 100,
              y2: ((to + 0.5) / proofs.length) * 100,
            },
          ]
        : []
    )
  );
  // El cable seleccionado se dibuja al final para quedar encima.
  cables.sort((a, b) => Number(a.area === selected) - Number(b.area === selected));

  return (
    <div className="proof">
      <h3>{title}</h3>
      <p className="proof-hint">{hint}</p>

      <div className="proof-board">
        <div className="proof-areas" role="group" aria-label={title}>
          {AREAS.map((area) => (
            <button
              key={area}
              type="button"
              data-area={area}
              aria-pressed={selected === area}
              onClick={() => setSelected(area)}
            >
              {areas[area]}
            </button>
          ))}
        </div>

        <svg
          className="proof-cables"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {cables.map(({ area, to, y1, y2 }) => (
            <path
              key={`${area}-${to}`}
              data-area={area}
              data-on={area === selected || undefined}
              d={`M0 ${y1} C 55 ${y1}, 45 ${y2}, 100 ${y2}`}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>

        <ul className="proof-works" data-area={selected}>
          {proofs.map((proof) => {
            const why = proof.why[selected];
            return (
              <li key={proof.href} data-on={why ? true : undefined}>
                <Link href={proof.href}>
                  <strong>{proof.label}</strong>
                  {why && <span>{why}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
