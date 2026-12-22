import { Button } from '@/components/ui/button';
import { getContent } from '@/lib/i18n';
import type { Metadata } from 'next';
import Link from 'next/link';

export async function generateMetadata(): Promise<Metadata> {
  const { c } = await getContent();
  return { title: c.notFound.title };
}

export default async function NotFound() {
  const { c } = await getContent();
  return (
    <section className="shell flex min-h-svh flex-col items-start justify-center py-32">
      <h1 className="text-title">{c.notFound.title}</h1>
      <p className="mt-5 max-w-[45ch] text-lead text-steel">{c.notFound.text}</p>
      <Button asChild size="lg" className="mt-9">
        <Link href="/">
          <span>{c.notFound.back}</span>
        </Link>
      </Button>
    </section>
  );
}
