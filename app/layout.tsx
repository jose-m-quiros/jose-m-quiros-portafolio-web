import MotionProvider from '@/components/motion/MotionProvider';
import Footer from '@/components/site/Footer';
import Navbar, { type NavLink } from '@/components/site/Navbar';
import { getContent } from '@/lib/i18n';
import { buildRootMetadata, getStructuredData } from '@/lib/metadata';
import type { Metadata, Viewport } from 'next';
import { Mona_Sans } from 'next/font/google';
import './globals.css';

// Una sola familia variable: el eje de ancho separa los titulares del texto.
const mona = Mona_Sans({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-mona',
  display: 'swap',
});

export async function generateMetadata(): Promise<Metadata> {
  const { locale, c } = await getContent();
  return buildRootMetadata(locale, c);
}

export const viewport: Viewport = {
  themeColor: '#09090b',
  colorScheme: 'dark',
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { locale, c } = await getContent();
  const { menu, close, mainNav, home, switchLanguage } = c.ui;

  const links: NavLink[] = [
    { id: 'especialidades', label: c.nav.specialties },
    { id: 'proyectos', label: c.nav.projects },
    { id: 'seguridad', label: c.nav.security },
    { id: 'disenos', label: c.nav.designs },
    { id: 'contacto', label: c.nav.contact },
  ];

  return (
    <html lang={locale} className={`${mona.variable} dark`} data-scroll-behavior="smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(getStructuredData(c)) }}
        />
        {/* Sin JavaScript, lo que espera su animación de entrada se muestra directamente. */}
        <noscript>
          <style>{'[data-reveal]{opacity:1!important;transform:none!important}'}</style>
        </noscript>
      </head>
      <body>
        <a
          href="#contenido"
          className="fixed top-3 left-3 z-80 -translate-y-24 rounded-full bg-platinum px-5 py-3 font-medium text-canvas focus:translate-y-0"
        >
          {c.ui.skip}
        </a>
        <MotionProvider>
          <Navbar
            locale={locale}
            links={links}
            cta={c.nav.cta}
            ui={{ menu, close, mainNav, home, switchLanguage }}
          />
          <main id="contenido" tabIndex={-1}>
            {children}
          </main>
        </MotionProvider>
        <Footer copy={c.footer} newTab={c.ui.newTab} />
      </body>
    </html>
  );
}
