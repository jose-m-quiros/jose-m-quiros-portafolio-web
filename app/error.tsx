'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useEffect } from 'react';

const copy = {
  es: {
    title: 'No se pudo mostrar esta página',
    text: 'Puede intentarlo de nuevo o volver al inicio.',
    retry: 'Reintentar',
    back: 'Ir al inicio',
  },
  en: {
    title: 'This page could not be displayed',
    text: 'You can try again or go back to the home page.',
    retry: 'Try again',
    back: 'Go to the home page',
  },
};

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  const lang =
    typeof document !== 'undefined' && document.documentElement.lang === 'en' ? 'en' : 'es';
  const c = copy[lang];

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="shell flex min-h-svh flex-col items-start justify-center py-32">
      <h1 className="text-title">{c.title}</h1>
      <p className="mt-5 text-lead text-steel">{c.text}</p>
      <div className="mt-9 flex flex-wrap gap-3">
        <Button size="lg" onClick={() => retry()}>
          <span>{c.retry}</span>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/">{c.back}</Link>
        </Button>
      </div>
    </section>
  );
}
