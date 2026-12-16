import type { Content, Specialty as SpecialtyData } from '@/lib/types';
import Link from 'next/link';

/** Sección de una especialidad. El color del cable se hereda de data-area. */
export function Specialty({
  data,
  skillsLabel,
  primary = false,
  children,
}: {
  data: SpecialtyData;
  skillsLabel: string;
  primary?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section
      id={data.id}
      className="specialty"
      data-area={data.area}
      data-primary={primary || undefined}
      aria-labelledby={`${data.id}-title`}
    >
      <div className="wrap specialty-grid">
        <header className="specialty-head">
          <h2 id={`${data.id}-title`}>{data.title}</h2>
          <p>{data.lead}</p>
        </header>
        <dl className="skills" aria-label={skillsLabel}>
          {data.skills.map((skill) => (
            <div key={skill.label}>
              <dt>{skill.label}</dt>
              <dd>{skill.items}</dd>
            </div>
          ))}
        </dl>
        <div className="specialty-work">{children}</div>
      </div>
    </section>
  );
}

/** Resumen de un caso dentro de su especialidad. */
export function CaseSummary({
  c,
  slug,
  flagship = false,
  children,
}: {
  c: Content;
  slug: string;
  flagship?: boolean;
  children?: React.ReactNode;
}) {
  const item = c.cases.find((entry) => entry.slug === slug);
  if (!item) throw new Error(`Caso inexistente: ${slug}`);

  return (
    <article className="case" data-flagship={flagship || undefined}>
      <div className="case-intro">
        <h3>
          <Link href={`/proyectos/${item.slug}`}>{flagship ? item.title : item.shortTitle}</Link>
        </h3>
        <p className="case-context">{[item.org, item.period].filter(Boolean).join('. ')}</p>
      </div>
      <div className="case-text">
        {flagship && (
          <p>
            <strong>{c.ui.problem}.</strong> {item.problem}
          </p>
        )}
        <p>{item.summary}</p>
        <Link
          href={`/proyectos/${item.slug}`}
          className="case-link"
          aria-label={`${c.ui.readCase}: ${item.shortTitle}`}
        >
          {c.ui.readCase}
        </Link>
      </div>
      {children && <div className="case-extra">{children}</div>}
    </article>
  );
}
