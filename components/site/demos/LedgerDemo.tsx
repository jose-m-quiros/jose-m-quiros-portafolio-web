'use client';

import { swap } from '@/lib/motion';
import type { LedgerCopy } from '@/lib/types';
import { cn } from '@/lib/utils';
import { AnimatePresence } from 'framer-motion';
import * as m from 'framer-motion/m';
import { useEffect, useState } from 'react';

type Seal = { previous: string; hash: string; tampered: string };

const GENESIS = '0'.repeat(64);

async function sha256(text: string) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(bytes), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

/** Sella cada entrada con el hash de la anterior y calcula el que tendría si alguien la cambiara. */
async function sealChain(entries: LedgerCopy['entries']) {
  const chain: Seal[] = [];
  for (const { original, altered } of entries) {
    const previous = chain.at(-1)?.hash ?? GENESIS;
    const [hash, tampered] = await Promise.all([
      sha256(previous + original),
      sha256(previous + altered),
    ]);
    chain.push({ previous, hash, tampered });
  }
  return chain;
}

const short = (hash?: string) => hash?.slice(0, 8) ?? '········';

/** Bitácora encadenada con SHA-256 real, calculado en el navegador. */
export default function LedgerDemo({ copy }: { copy: LedgerCopy }) {
  const [chain, setChain] = useState<Seal[]>([]);
  const [altered, setAltered] = useState<number | null>(null);

  useEffect(() => {
    // crypto.subtle solo existe en contextos seguros (HTTPS o localhost).
    if (!globalThis.crypto?.subtle) return;
    let active = true;
    sealChain(copy.entries).then((next) => active && setChain(next));
    return () => {
      active = false;
    };
  }, [copy.entries]);

  return (
    <div>
      <ol className="grid gap-px overflow-hidden rounded-lg border border-white/8 bg-white/8 sm:grid-cols-2 lg:grid-cols-4">
        {copy.entries.map((entry, index) => {
          const seal = chain[index];
          const changed = altered === index;
          const untrusted = altered !== null && index > altered;
          return (
            <li key={entry.original} className="flex flex-col bg-well p-4 sm:p-5">
              <p className={cn('text-sm', changed ? 'text-fault' : 'text-mist')}>
                {changed ? copy.mismatch : untrusted ? copy.untrusted : copy.verified}
              </p>
              <p
                className={cn(
                  'mt-2 min-h-12 leading-snug transition-colors duration-300',
                  untrusted && 'text-mist'
                )}
              >
                {changed ? entry.altered : entry.original}
              </p>
              <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                <dt className="text-mist">{copy.previous}</dt>
                <dd className="text-right font-mono text-[0.82rem] text-steel">
                  {short(seal?.previous)}
                </dd>
                <dt className="text-mist">{copy.hash}</dt>
                <dd
                  className={cn(
                    'text-right font-mono text-[0.82rem]',
                    changed ? 'text-fault' : 'text-platinum'
                  )}
                >
                  {short(changed ? seal?.tampered : seal?.hash)}
                </dd>
              </dl>
              <button
                type="button"
                aria-pressed={changed}
                onClick={() => setAltered(changed ? null : index)}
                className="mt-4 min-h-10 rounded-full border border-white/12 px-4 text-sm font-medium transition-colors duration-300 hover:border-white/30 aria-pressed:border-platinum aria-pressed:bg-platinum aria-pressed:text-canvas"
              >
                {changed ? copy.restore : copy.alter}
              </button>
            </li>
          );
        })}
      </ol>
      <div aria-live="polite" className="mt-4 min-h-7">
        <AnimatePresence mode="wait" initial={false}>
          <m.p
            key={altered ?? 'intact'}
            variants={swap}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="text-steel"
          >
            {altered === null ? copy.intact : copy.broken.replace('{n}', String(altered + 1))}
          </m.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
