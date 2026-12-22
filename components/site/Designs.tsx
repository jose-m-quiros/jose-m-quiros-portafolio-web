'use client';

import { RevealGroup, RevealItem } from '@/components/motion/Reveal';
import ImageInspector from '@/components/site/ImageInspector';
import SectionHeading from '@/components/site/SectionHeading';
import Specimen from '@/components/site/specimens';
import { Button } from '@/components/ui/button';
import { Modal, ModalTitle } from '@/components/ui/modal';
import { swap } from '@/lib/motion';
import type { Content } from '@/lib/types';
import { cn } from '@/lib/utils';
import { AnimatePresence } from 'framer-motion';
import * as m from 'framer-motion/m';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

type Props = {
  copy: Content['designs'];
  ui: Pick<Content['ui'], 'close' | 'previous' | 'next' | 'zoomIn' | 'zoomOut'>;
};

/** Anchos de la cuadrícula, por filas de 12 columnas: 7+5, 5+7, 5+7. */
const SPANS = [7, 5, 5, 7, 5, 7];

export default function Designs({ copy, ui }: Props) {
  const [index, setIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const total = copy.items.length;
  const item = index === null ? null : copy.items[index];

  const show = (next: number | null) => {
    setZoomed(false);
    setIndex(next);
  };
  const step = (offset: number) => index !== null && show((index + offset + total) % total);

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    // Las flechas ya tienen uso dentro de un grupo de opciones o de una imagen ampliada.
    if (zoomed || (event.target as HTMLElement).closest('[role="radiogroup"]')) return;
    if (event.key === 'ArrowLeft') step(-1);
    if (event.key === 'ArrowRight') step(1);
  };

  return (
    <section id="disenos" aria-labelledby="disenos-title" className="shell section-space">
      <SectionHeading id="disenos-title" title={copy.title} lead={copy.lead} />

      <RevealGroup className="grid gap-x-4 gap-y-10 lg:grid-cols-12">
        {copy.items.map((design, position) => (
          <RevealItem
            key={design.id}
            className={cn(
              'min-w-0',
              SPANS[position % SPANS.length] === 7 ? 'lg:col-span-7' : 'lg:col-span-5'
            )}
          >
            <button
              type="button"
              onClick={() => show(position)}
              aria-haspopup="dialog"
              aria-label={`${copy.open}: ${design.title}, ${design.kind}`}
              className="group/tile block w-full rounded-panel text-left"
            >
              <span
                aria-hidden="true"
                className="relative block h-72 overflow-hidden rounded-panel border border-white/8 bg-surface transition-colors duration-500 group-hover/tile:border-white/20 sm:h-96 lg:h-[clamp(20rem,30vw,28rem)]"
              >
                {design.view.type === 'image' ? (
                  <Image
                    src={design.view.image.src}
                    alt=""
                    fill
                    sizes="(min-width: 64rem) 55vw, 100vw"
                    className="object-cover object-top-left transition-transform duration-1000 ease-editorial group-hover/tile:scale-[1.03]"
                  />
                ) : (
                  <Specimen id={design.view.specimen} copy={copy.specimens} />
                )}
              </span>
              <span className="mt-4 flex justify-between gap-x-4 px-1 max-sm:flex-col sm:items-baseline">
                <span className="text-lg font-medium tracking-[-0.012em]">{design.title}</span>
                <span className="text-[0.95rem] sm:text-right text-steel">{design.kind}</span>
              </span>
            </button>
          </RevealItem>
        ))}
      </RevealGroup>

      <Modal
        open={item !== null}
        onOpenChange={(open) => !open && show(null)}
        closeLabel={ui.close}
        onKeyDown={onKeyDown}
        className="h-[94dvh] max-w-[90rem] sm:h-[calc(100dvh-3rem)]"
      >
        {item && (
          <>
            <header className="shrink-0 p-5 pr-16 sm:px-8 sm:py-6">
              <ModalTitle className="text-heading">{item.title}</ModalTitle>
              <p className="mt-0.5 text-[0.95rem] text-steel">{item.kind}</p>
            </header>

            <div className="min-h-0 flex-1 overflow-hidden border-y border-white/8 bg-canvas">
              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  key={item.id}
                  variants={swap}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="thin-scroll flex h-full overflow-x-hidden overflow-y-auto p-4 sm:p-8"
                >
                  <div
                    className={cn(
                      'm-auto flex w-full items-center justify-center',
                      item.view.type === 'image' && 'h-full'
                    )}
                  >
                    {item.view.type === 'image' ? (
                      <ImageInspector
                        image={item.view.image}
                        zoomed={zoomed}
                        onZoomChange={setZoomed}
                        zoomIn={ui.zoomIn}
                        zoomOut={ui.zoomOut}
                      />
                    ) : (
                      <Specimen id={item.view.specimen} copy={copy.specimens} interactive />
                    )}
                  </div>
                </m.div>
              </AnimatePresence>
            </div>

            <footer className="flex shrink-0 gap-x-6 gap-y-4 p-5 max-sm:flex-col sm:items-end sm:justify-between sm:px-8 sm:py-6">
              <div className="max-w-[75ch]">
                <p className="text-[0.95rem] font-medium">{copy.rationale}</p>
                <p className="mt-1 text-[0.95rem] text-steel">{item.rationale}</p>
                {item.view.type === 'image' && (
                  <p className="mt-2 text-sm text-mist max-sm:hidden">{item.view.image.caption}</p>
                )}
              </div>
              <div className="flex shrink-0 justify-end gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  aria-label={ui.previous}
                  onClick={() => step(-1)}
                >
                  <ChevronLeft aria-hidden="true" size={19} strokeWidth={1.75} />
                </Button>
                <Button variant="outline" size="icon" aria-label={ui.next} onClick={() => step(1)}>
                  <ChevronRight aria-hidden="true" size={19} strokeWidth={1.75} />
                </Button>
              </div>
            </footer>
          </>
        )}
      </Modal>
    </section>
  );
}
