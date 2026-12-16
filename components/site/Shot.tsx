import type { CaseStudy } from '@/lib/types';
import Image from 'next/image';

type Props = NonNullable<CaseStudy['images']>[number];

/** Captura con enlace al original, para poder ampliarla en pantallas pequeñas. */
export default function Shot({ src, alt, caption, width, height }: Props) {
  return (
    <figure className="shot">
      <a href={src}>
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          style={{ maxWidth: width }}
          unoptimized
        />
      </a>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
