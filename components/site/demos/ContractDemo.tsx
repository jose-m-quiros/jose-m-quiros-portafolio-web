'use client';

import { Segmented } from '@/components/ui/segmented';
import { swap } from '@/lib/motion';
import type { ContractCopy } from '@/lib/types';
import { AnimatePresence } from 'framer-motion';
import * as m from 'framer-motion/m';
import { useState } from 'react';

type Use = ContractCopy['uses'][number]['id'];

/** Fragmento literal de lib/schemas.ts. */
const SCHEMA = `export const contactSchema = z.object({
  name: textField(2, 80),
  email: z.string().trim().email().max(160),
  subject: textField(3, 120),
  message: textField(10, 2000),`;

const USES: Record<Use, string> = {
  form: 'contactSchema.safeParse(values)',
  route: 'contactSchema.safeParse(body)',
  types: 'export type ContactPayload = z.infer<typeof contactSchema>',
};

export default function ContractDemo({ copy }: { copy: ContractCopy }) {
  const [use, setUse] = useState<Use>('form');
  const current = copy.uses.find((item) => item.id === use);

  return (
    <figure className="overflow-hidden rounded-lg border border-white/8 bg-well">
      <pre className="thin-scroll overflow-x-auto p-4 font-mono text-[0.82rem] leading-[1.75] text-steel sm:p-6">
        <code>
          {SCHEMA.split('\n').map((line, index) => {
            const [key, ...rest] = line.split(':');
            const isField = index > 0 && rest.length > 0;
            return (
              <span key={line} className="block">
                {isField ? (
                  <>
                    <span className="text-platinum">{key}</span>:{rest.join(':')}
                  </>
                ) : (
                  line
                )}
              </span>
            );
          })}
        </code>
      </pre>
      <div className="border-t border-white/8 p-4 sm:p-6">
        <Segmented
          label={copy.label}
          value={use}
          onChange={setUse}
          options={copy.uses.map((item) => ({ value: item.id, label: item.label }))}
        />
        <div className="mt-4 min-h-20 sm:min-h-14">
          <AnimatePresence mode="wait" initial={false}>
            <m.div key={use} variants={swap} initial="hidden" animate="visible" exit="exit">
              <code className="block font-mono text-[0.82rem] break-words text-platinum">
                {USES[use]}
              </code>
              <p className="mt-1.5 text-[0.95rem] text-steel">{current?.text}</p>
            </m.div>
          </AnimatePresence>
        </div>
      </div>
      <figcaption className="border-t border-white/8 px-4 py-3 text-sm text-mist sm:px-6">
        {copy.caption}
      </figcaption>
    </figure>
  );
}
