import { getContent } from '@/lib/i18n';
import Link from 'next/link';

export default async function NotFound() {
  const { c } = await getContent();
  return (
    <section className="wrap message-page">
      <h1>{c.notFound.title}</h1>
      <p>{c.notFound.text}</p>
      <Link href="/" className="button button-solid">
        {c.notFound.back}
      </Link>
    </section>
  );
}
