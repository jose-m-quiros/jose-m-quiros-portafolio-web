import { PERSON } from '@/lib/constants';
import { ImageResponse } from 'next/og';

export const alt = `${PERSON.shortName}. Redes y ciberseguridad`;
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
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#0e1c22',
          color: '#e8f0f1',
          padding: 64,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 34, color: '#a3b8be' }}>{PERSON.name}</div>
          <div style={{ fontSize: 68, lineHeight: 1.1, marginTop: 18 }}>Redes y ciberseguridad</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {Array.from({ length: 4 }, (_, panel) => (
            <div key={panel} style={{ display: 'flex', gap: 10 }}>
              {Array.from({ length: 24 }, (_, port) => (
                <div
                  key={port}
                  style={{
                    width: 34,
                    height: 22,
                    borderRadius: 3,
                    background: panel === 2 && port === 16 ? '#ff8066' : '#2b7f9f',
                  }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
