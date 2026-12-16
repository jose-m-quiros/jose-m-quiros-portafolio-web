import type { Metadata } from 'next';
import { AREAS, PERSON, PROFILE_LINKS } from './constants';
import type { Content, Locale } from './types';

export const siteConfig = {
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ||
    'https://jose-m-quiros-portafolio-web.vercel.app',
} as const;

export function buildRootMetadata(locale: Locale, c: Content): Metadata {
  const { title, description } = c.meta;
  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: title, template: `%s | ${PERSON.shortName}` },
    description,
    applicationName: PERSON.shortName,
    authors: [{ name: PERSON.name, url: siteConfig.url }],
    creator: PERSON.name,
    alternates: { canonical: '/' },
    icons: { icon: '/favicon.ico', apple: '/projects/logojm.png' },
    openGraph: {
      type: 'website',
      locale: locale === 'es' ? 'es_CR' : 'en_US',
      url: '/',
      title,
      description,
      siteName: PERSON.shortName,
    },
    twitter: { card: 'summary_large_image', title, description },
    robots: { index: true, follow: true },
    category: 'technology',
  };
}

export function getStructuredData(c: Content) {
  const person = `${siteConfig.url}/#person`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': person,
        name: PERSON.name,
        url: siteConfig.url,
        email: PROFILE_LINKS.email,
        affiliation: { '@type': 'CollegeOrUniversity', name: 'Universidad Fidélitas' },
        address: { '@type': 'PostalAddress', addressLocality: 'Atenas', addressCountry: 'CR' },
        sameAs: [PROFILE_LINKS.github, PROFILE_LINKS.linkedin, PROFILE_LINKS.credlyPersonal],
        knowsAbout: AREAS.map((area) => c.specialties[area].title),
      },
      {
        '@type': 'ProfilePage',
        '@id': `${siteConfig.url}/#profile`,
        url: siteConfig.url,
        name: c.meta.title,
        description: c.meta.description,
        inLanguage: ['es-CR', 'en'],
        mainEntity: { '@id': person },
      },
    ],
  };
}
