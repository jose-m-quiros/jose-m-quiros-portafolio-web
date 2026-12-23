'use client';

import Mark from '@/components/brand/Mark';
import { Button } from '@/components/ui/button';
import { Modal, ModalTitle } from '@/components/ui/modal';
import { LANG_COOKIE, PERSON } from '@/lib/constants';
import { SPRING } from '@/lib/motion';
import type { Content, Locale } from '@/lib/types';
import { cn } from '@/lib/utils';
import * as m from 'framer-motion/m';
import { Menu } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState, useTransition } from 'react';

export type NavLink = { id: string; label: string };

type Props = {
  locale: Locale;
  links: NavLink[];
  cta: string;
  ui: Pick<Content['ui'], 'menu' | 'close' | 'mainNav' | 'home' | 'switchLanguage'>;
};

export default function Navbar({ locale, links, cta, ui }: Props) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  useEffect(() => {
    const sections = links
      .map(({ id }) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);
    if (!sections.length) return;

    // Una sección está activa mientras cruza la franja superior de la pantalla.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
          else setActive((current) => (current === entry.target.id ? null : current));
        }
      },
      { rootMargin: '-30% 0px -65% 0px' }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [links]);

  const switchLanguage = () => {
    const next = locale === 'es' ? 'en' : 'es';
    document.cookie = `${LANG_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
    startTransition(() => router.refresh());
  };

  const language = (
    <button
      type="button"
      onClick={switchLanguage}
      disabled={pending}
      aria-label={ui.switchLanguage}
      className="grid size-10 place-items-center rounded-full text-sm font-medium text-steel transition-colors duration-300 hover:text-platinum disabled:opacity-50"
    >
      {locale === 'es' ? 'EN' : 'ES'}
    </button>
  );

  return (
    <header
      data-print="hide"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:pt-5"
    >
      <div className="pointer-events-auto flex w-full max-w-md items-center gap-1 rounded-full border border-white/10 bg-surface/80 p-1.5 shadow-float backdrop-blur-md backdrop-saturate-150 md:w-auto md:max-w-none">
        <Link
          href="/"
          aria-label={`${PERSON.name}, ${ui.home}`}
          className="flex h-10 items-center gap-2.5 rounded-full pr-3 pl-2.5 text-[0.95rem] font-medium"
        >
          <Mark className="h-6 w-auto" />
          <span className="md:max-lg:hidden">{PERSON.name}</span>
        </Link>

        <nav aria-label={ui.mainNav} className="hidden md:block">
          <ul className="flex">
            {links.map((link) => (
              <li key={link.id}>
                <Link
                  href={`/#${link.id}`}
                  aria-current={active === link.id ? 'location' : undefined}
                  className={cn(
                    'relative flex h-10 items-center rounded-full px-3 text-[0.95rem] lg:px-4 transition-colors duration-300 hover:text-platinum',
                    active === link.id ? 'text-platinum' : 'text-steel'
                  )}
                >
                  {active === link.id && (
                    <m.span
                      layoutId="nav-indicator"
                      transition={SPRING.ui}
                      className="absolute inset-0 rounded-full border border-white/8 bg-white/8"
                    />
                  )}
                  <span className="relative">{link.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-1">
          {language}
          <Button asChild size="sm" className="h-10 max-md:hidden">
            <Link href="/#contacto">
              <span>{cta}</span>
            </Link>
          </Button>
          <button
            type="button"
            aria-label={ui.menu}
            aria-expanded={open}
            aria-haspopup="dialog"
            onClick={() => setOpen(true)}
            className="grid size-11 place-items-center rounded-full border border-white/12 bg-raised md:hidden"
          >
            <Menu aria-hidden="true" size={19} strokeWidth={1.75} />
          </button>
        </div>
      </div>

      <Modal
        open={open}
        onOpenChange={setOpen}
        closeLabel={ui.close}
        className="pointer-events-auto"
      >
        <div className="p-6 pt-5">
          <ModalTitle className="flex h-10 items-center text-steel">{PERSON.name}</ModalTitle>
          <nav aria-label={ui.mainNav} className="mt-6">
            <ul>
              {links.map((link) => (
                <li key={link.id} className="border-t border-white/8">
                  <Link
                    href={`/#${link.id}`}
                    onClick={() => setOpen(false)}
                    className="block py-4 text-heading font-medium"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Button asChild size="lg" className="mt-6 w-full">
            <Link href="/#contacto" onClick={() => setOpen(false)}>
              <span>{cta}</span>
            </Link>
          </Button>
        </div>
      </Modal>
    </header>
  );
}
