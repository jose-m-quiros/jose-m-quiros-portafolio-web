import { en } from '@/content/en';
import { es } from '@/content/es';
import { LANG_COOKIE } from '@/lib/constants';
import type { Content, Locale } from '@/lib/types';
import { cookies, headers } from 'next/headers';

const content: Record<Locale, Content> = { es, en };

/** Idioma elegido por la persona o, en su defecto, el preferido del navegador. Español por defecto. */
export async function getLocale(): Promise<Locale> {
  const saved = (await cookies()).get(LANG_COOKIE)?.value;
  if (saved === 'es' || saved === 'en') return saved;

  const accepted = ((await headers()).get('accept-language') ?? '')
    .split(',')
    .map((entry, index) => {
      const [tag = '', q] = entry.trim().toLowerCase().split(';q=');
      const quality = q ? Number.parseFloat(q) : 1;
      return { tag, index, quality: Number.isFinite(quality) ? quality : 0 };
    })
    .filter(({ tag }) => tag.startsWith('es') || tag.startsWith('en'))
    .sort((a, b) => b.quality - a.quality || a.index - b.index);

  return accepted[0]?.tag.startsWith('en') ? 'en' : 'es';
}

export async function getContent() {
  const locale = await getLocale();
  return { locale, c: content[locale] };
}
