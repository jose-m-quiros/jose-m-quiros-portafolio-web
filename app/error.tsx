'use client';

import Link from 'next/link';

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

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const lang =
    typeof document !== 'undefined' && document.documentElement.lang === 'en' ? 'en' : 'es';
  const c = copy[lang];

  return (
    <section className="wrap message-page">
      <h1>{c.title}</h1>
      <p>{c.text}</p>
      <div className="hero-actions">
        <button type="button" onClick={reset} className="button button-solid">
          {c.retry}
        </button>
        <Link href="/" className="button">
          {c.back}
        </Link>
      </div>
    </section>
  );
}
