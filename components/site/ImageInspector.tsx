'use client';

import type { ProjectImage } from '@/lib/types';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { useRef } from 'react';
import { flushSync } from 'react-dom';

type Props = {
  image: ProjectImage;
  zoomed: boolean;
  onZoomChange: (zoomed: boolean) => void;
  zoomIn: string;
  zoomOut: string;
};

/** Imagen completa dentro de la ventana o a tamaño real, centrada en el punto donde se pulsó. */
export default function ImageInspector({ image, zoomed, onZoomChange, zoomIn, zoomOut }: Props) {
  const viewport = useRef<HTMLDivElement>(null);

  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const { clientX, clientY, detail } = event;

    flushSync(() => onZoomChange(!zoomed));
    const box = viewport.current;
    if (!box || zoomed) return;

    // Al ajustarse, la imagen deja márgenes: la posición se mide desde su centro.
    const scale = Math.min(bounds.width / image.width, bounds.height / image.height);
    // Con teclado (detail 0) no hay coordenadas y se centra la imagen.
    const offsetX = detail === 0 ? 0 : (clientX - bounds.left - bounds.width / 2) / scale;
    const offsetY = detail === 0 ? 0 : (clientY - bounds.top - bounds.height / 2) / scale;
    box.scrollLeft = image.width / 2 + offsetX - box.clientWidth / 2;
    box.scrollTop = image.height / 2 + offsetY - box.clientHeight / 2;
  };

  return (
    <div
      ref={viewport}
      className={cn('size-full overscroll-contain', zoomed && 'thin-scroll overflow-auto')}
    >
      <button
        type="button"
        onClick={toggle}
        aria-label={zoomed ? zoomOut : zoomIn}
        className={cn(
          'relative block focus-visible:-outline-offset-2',
          zoomed ? 'cursor-zoom-out!' : 'size-full cursor-zoom-in!'
        )}
        style={zoomed ? { width: image.width, height: image.height } : undefined}
      >
        <Image src={image.src} alt={image.alt} fill unoptimized className="object-contain" />
      </button>
    </div>
  );
}
