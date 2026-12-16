import Footer from '@/components/site/Footer';
import Header, { type NavLink } from '@/components/site/Header';
import { getContent } from '@/lib/i18n';
import { buildRootMetadata, getStructuredData } from '@/lib/metadata';
import type { Metadata, Viewport } from 'next';
import { Archivo } from 'next/font/google';
import './globals.css';

// Una sola familia variable: el eje de ancho separa títulos, texto y rotulación.
const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
});

export async function generateMetadata(): Promise<Metadata> {
  const { locale, c } = await getContent();
  return buildRootMetadata(locale, c);
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0e1c22' },
    { media: '(prefers-color-scheme: light)', color: '#edf1f1' },
  ],
};

// Se ejecuta antes del primer pintado para evitar el parpadeo de tema.
const themeScript = `try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { locale, c } = await getContent();

  const { net, sec } = c.specialties;
  const links: NavLink[] = [
    { id: net.id, label: net.nav, area: net.area },
    { id: sec.id, label: sec.nav, area: sec.area },
    { id: 'documentacion', label: c.docs.nav },
    { id: 'complementarias', label: locale === 'es' ? 'Complementarias' : 'More skills' },
    { id: 'formacion', label: locale === 'es' ? 'Formación' : 'Education' },
    { id: 'contacto', label: c.contact.title },
  ];
  const { menu, close, mainNav, home, switchLanguage, switchTheme } = c.ui;

  return (
    <html
      lang={locale}
      className={archivo.variable}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(getStructuredData(c)) }}
        />
      </head>
      <body>
        <a href="#contenido" className="skip-link">
          {c.ui.skip}
        </a>
        <Header
          locale={locale}
          links={links}
          ui={{ menu, close, mainNav, home, switchLanguage, switchTheme }}
        />
        <main id="contenido" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
