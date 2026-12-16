'use client';

import { LANG_COOKIE, PERSON } from '@/lib/constants';
import type { Area, Locale } from '@/lib/types';
import { Menu, Moon, Sun, X } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, useTransition } from 'react';

export type NavLink = { id: string; label: string; area?: Area };

type Props = {
  locale: Locale;
  links: NavLink[];
  ui: Record<'menu' | 'close' | 'mainNav' | 'home' | 'switchLanguage' | 'switchTheme', string>;
};

function toggleTheme() {
  const dark = document.documentElement.classList.toggle('dark');
  try {
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  } catch {}
}

export default function Header({ locale, links, ui }: Props) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = links
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (!sections.length) return;

    // Una sección está activa mientras cruza la franja superior de la pantalla.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
          else setActive((current) => (current === entry.target.id ? null : current));
        }
      },
      { rootMargin: '-25% 0px -70% 0px' }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [links]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      menuButton.current?.focus();
    };
    const onResize = () => window.innerWidth >= 1100 && setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const switchLanguage = () => {
    const next = locale === 'es' ? 'en' : 'es';
    document.cookie = `${LANG_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
    startTransition(() => router.refresh());
  };

  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link href="/" className="brand" aria-label={`${PERSON.shortName}, ${ui.home}`}>
          <span className="brand-mark" aria-hidden="true" />
          <span className="brand-name">{PERSON.shortName}</span>
        </Link>

        <nav
          id="site-nav"
          className="site-nav"
          data-open={open || undefined}
          aria-label={ui.mainNav}
        >
          <ul>
            {links.map((link) => (
              <li key={link.id}>
                <Link
                  href={`/#${link.id}`}
                  data-area={link.area}
                  aria-current={active === link.id ? 'true' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-tools">
          <button
            type="button"
            className="tool tool-lang"
            onClick={switchLanguage}
            disabled={pending}
            aria-label={`${locale === 'es' ? 'EN' : 'ES'}: ${ui.switchLanguage}`}
          >
            {locale === 'es' ? 'EN' : 'ES'}
          </button>
          <button type="button" className="tool" onClick={toggleTheme} aria-label={ui.switchTheme}>
            <Sun className="icon-sun" aria-hidden="true" size={18} />
            <Moon className="icon-moon" aria-hidden="true" size={18} />
          </button>
          <button
            ref={menuButton}
            type="button"
            className="tool tool-menu"
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label={open ? ui.close : ui.menu}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
