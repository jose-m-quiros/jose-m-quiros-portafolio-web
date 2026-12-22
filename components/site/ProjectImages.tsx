'use client';

import { Segmented } from '@/components/ui/segmented';
import { EASE_EDITORIAL } from '@/lib/motion';
import type { ProjectImage } from '@/lib/types';
import { cn } from '@/lib/utils';
import * as m from 'framer-motion/m';
import Image from 'next/image';
import { useState } from 'react';

type Props = {
  images: readonly ProjectImage[];
  label: string;
  sizes: string;
  /** Recorta la parte inferior y acerca la imagen cuando la tarjeta recibe el puntero. */
  cropped?: boolean;
};

export default function ProjectImages({ images, label, sizes, cropped }: Props) {
  const [selected, setSelected] = useState(images[0].src);
  const current = images.find((image) => image.src === selected) ?? images[0];

  return (
    <figure>
      {images.length > 1 && (
        <Segmented
          label={label}
          value={selected}
          onChange={setSelected}
          options={images.map((image) => ({ value: image.src, label: image.label }))}
          className="mb-5"
        />
      )}
      <div
        className={cn(
          'relative overflow-hidden border border-white/10 bg-well',
          cropped
            ? 'aspect-16/10 rounded-t-lg border-b-0 sm:aspect-16/9'
            : 'aspect-16/10 rounded-lg'
        )}
      >
        {images.map((image) => {
          const visible = image.src === current.src;
          return (
            <m.div
              key={image.src}
              aria-hidden={!visible}
              initial={false}
              animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 1.02 }}
              transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
              className="absolute inset-0"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes={sizes}
                className={cn(
                  'object-cover object-top-left',
                  cropped &&
                    'transition-transform duration-1000 ease-editorial group-hover/card:scale-[1.015]'
                )}
              />
            </m.div>
          );
        })}
      </div>
      {!cropped && <figcaption className="mt-3 text-sm text-mist">{current.caption}</figcaption>}
    </figure>
  );
}
