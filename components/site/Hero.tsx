'use client';

import MetalMark from '@/components/brand/MetalMark';
import { Button } from '@/components/ui/button';
import { illuminate, rise, stagger } from '@/lib/motion';
import type { Content } from '@/lib/types';
import * as m from 'framer-motion/m';

export default function Hero({ copy }: { copy: Content['hero'] }) {
  return (
    <section className="relative overflow-hidden">
      <m.div
        className="shell flex min-h-[min(100svh,60rem)] flex-col pt-28 pb-6 sm:pt-32 lg:pb-8"
        variants={stagger(0.09, 0.05)}
        initial="hidden"
        animate="visible"
      >
        <div className="grid flex-1 items-center gap-x-10 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h1 className="text-display">
              {copy.headline.map((line) => (
                <m.span data-reveal key={line} variants={illuminate} className="block">
                  {line}{' '}
                </m.span>
              ))}
            </h1>
            <m.p
              data-reveal
              variants={illuminate}
              className="mt-7 max-w-[38rem] text-lead text-steel sm:mt-9"
            >
              {copy.intro}
            </m.p>
            <m.div data-reveal variants={rise} className="mt-9 flex flex-wrap gap-3 sm:mt-11">
              <Button asChild size="lg">
                <a href="#proyectos">
                  <span>{copy.primary}</span>
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="#contacto">{copy.secondary}</a>
              </Button>
            </m.div>
          </div>

          <MetalMark className="w-52 max-lg:order-first sm:w-64 lg:col-span-4 lg:-ml-[18%] lg:w-[118%]" />
        </div>

        <ul className="mt-14 grid gap-x-10 border-t border-white/10 sm:grid-cols-3 lg:mt-10">
          {copy.pillars.map((pillar) => (
            <m.li
              key={pillar.name}
              data-reveal
              variants={rise}
              className="py-5 max-sm:border-b max-sm:border-white/8 max-sm:last:border-0 sm:pt-6"
            >
              <p className="text-[1.05rem] font-medium tracking-[-0.01em]">{pillar.name}</p>
              <p className="mt-1.5 max-w-[34ch] text-[0.95rem] leading-relaxed text-steel">
                {pillar.text}
              </p>
            </m.li>
          ))}
        </ul>
      </m.div>
    </section>
  );
}
