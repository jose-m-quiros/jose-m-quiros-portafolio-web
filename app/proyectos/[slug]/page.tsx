import Diagram from '@/components/site/Diagram';
import Shot from '@/components/site/Shot';
import { getContent } from '@/lib/i18n';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

type Props = { params: Promise<{ slug: string }> };

async function load(params: Props['params']) {
  const [{ slug }, { c }] = await Promise.all([params, getContent()]);
  const index = c.cases.findIndex((entry) => entry.slug === slug);
  if (index === -1) notFound();
  return { c, item: c.cases[index], next: c.cases[(index + 1) % c.cases.length] };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { item } = await load(params);
  const path = `/proyectos/${item.slug}`;
  return {
    title: item.shortTitle,
    description: item.summary,
    alternates: { canonical: path },
    openGraph: {
      type: 'article',
      url: path,
      title: item.title,
      description: item.summary,
      images: '/opengraph-image',
    },
  };
}

export default async function CasePage({ params }: Props) {
  const { c, item, next } = await load(params);
  const specialty = c.specialties[item.area];
  const facts = [
    [c.ui.role, item.role],
    [c.ui.org, item.org],
    [c.ui.period, item.period],
  ].filter(([, value]) => value);

  return (
    <article className="case-page" data-area={item.area}>
      <header className="wrap case-head">
        <Link href={`/#${specialty.id}`} className="case-area">
          {specialty.title}
        </Link>
        <h1>{item.title}</h1>
        <p className="case-summary">{item.summary}</p>
        <dl className="case-facts">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        {item.website && (
          <a
            href={item.website}
            className="button button-solid case-website"
            target="_blank"
            rel="noopener noreferrer"
          >
            {item.website.replace('https://', '')}
            <span className="sr-only"> ({c.ui.newTab})</span>
          </a>
        )}
      </header>

      <div className="wrap case-body">
        <section>
          <h2>{c.ui.problem}</h2>
          <p>{item.problem}</p>
        </section>
        <section>
          <h2>{c.ui.objective}</h2>
          <p>{item.objective}</p>
        </section>
        <section id="arquitectura" className="case-wide">
          <h2>{c.ui.architecture}</h2>
          <p>{item.architecture}</p>
          <Diagram stages={item.stages} />
        </section>
        <section>
          <h2>{c.ui.method}</h2>
          <ol className="method">
            {item.method.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
        <section>
          <h2>{c.ui.results}</h2>
          <ul className="points">
            {item.results.map((result) => (
              <li key={result}>{result}</li>
            ))}
          </ul>
        </section>
        {(item.images || item.evidenceNote) && (
          <section className="case-wide">
            <h2>{c.ui.evidence}</h2>
            {item.evidenceNote && <p>{item.evidenceNote}</p>}
            {item.images?.map((image) => (
              <Shot key={image.src} {...image} />
            ))}
          </section>
        )}
        <section className="case-wide">
          <h2>{c.ui.tech}</h2>
          <ul className="tech">
            {item.tech.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        </section>
      </div>

      <nav className="wrap case-nav" aria-label={c.ui.nextCase}>
        <Link href="/#perfil">{c.ui.allCases}</Link>
        <Link href={`/proyectos/${next.slug}`} data-area={next.area}>
          <span>{c.ui.nextCase}</span>
          <strong>{next.shortTitle}</strong>
        </Link>
      </nav>
    </article>
  );
}
