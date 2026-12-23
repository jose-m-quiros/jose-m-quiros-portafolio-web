import { MARK_PATH, MARK_VIEWBOX } from '@/components/brand/mark-path';
import { PERSON } from '@/lib/constants';
import { ImageResponse } from 'next/og';

const HEADLINE = ['Construyo sistemas', 'que se defienden.'];

export const alt = `${PERSON.name}. ${HEADLINE.join(' ')}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: '#09090b',
          color: '#f4f4f5',
          padding: 72,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', width: 670 }}>
          <div style={{ fontSize: 34, color: '#a1a1aa' }}>{PERSON.name}</div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              fontSize: 72,
              lineHeight: 1.08,
              letterSpacing: -3,
              marginTop: 28,
            }}
          >
            {/* Palabra por palabra: next/og mide «Construyo» más ancho de lo que lo dibuja. */}
            {HEADLINE.map((line) => (
              <div key={line} style={{ display: 'flex', columnGap: 17 }}>
                {line.split(' ').map((word) => (
                  <span key={word} style={{ marginRight: word === 'Construyo' ? -10 : 0 }}>
                    {word}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <svg
          width={380}
          height={(380 * MARK_VIEWBOX.height) / MARK_VIEWBOX.width}
          viewBox={`0 0 ${MARK_VIEWBOX.width} ${MARK_VIEWBOX.height}`}
        >
          <defs>
            <linearGradient id="metal" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f4f4f5" />
              <stop offset="0.45" stopColor="#71717a" />
              <stop offset="0.6" stopColor="#d4d4d8" />
              <stop offset="1" stopColor="#3f3f46" />
            </linearGradient>
          </defs>
          <path d={MARK_PATH} fill="url(#metal)" fillRule="evenodd" />
        </svg>
      </div>
    ),
    size
  );
}
