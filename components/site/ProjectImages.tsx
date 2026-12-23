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
  /** Acerca la imagen cuando la tarjeta recibe el puntero. */
  zoomOnHover?: boolean;
};

export default function ProjectImages({ images, label, sizes, zoomOnHover }: Props) {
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
      <div className="relative aspect-4/3 overflow-hidden rounded-lg border border-white/10 bg-well sm:aspect-2/1">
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
                  zoomOnHover &&
                    'transition-transform duration-1000 ease-editorial group-hover/card:scale-[1.015]'
                )}
              />
            </m.div>
          );
        })}
      </div>
      <figcaption className="mt-3 text-sm text-mist">{current.caption}</figcaption>
    </figure>
  );
}
