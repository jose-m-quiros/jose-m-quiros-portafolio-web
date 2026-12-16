import Certifications from '@/components/site/Certifications';
import ContactForm from '@/components/site/ContactForm';
import Diagram from '@/components/site/Diagram';
import Explorer from '@/components/site/Explorer';
import ProofPanel from '@/components/site/ProofPanel';
import Rack from '@/components/site/Rack';
import Shot from '@/components/site/Shot';
import { CaseSummary, Specialty } from '@/components/site/Specialty';
import { PERSON, PROFILE_LINKS } from '@/lib/constants';
import { getContent } from '@/lib/i18n';
import type { Area } from '@/lib/types';
import Link from 'next/link';

export default async function Home() {
  const { locale, c } = await getContent();
  const { net, sec, ai, dev, data } = c.specialties;
  const areaTitles = {
    net: net.title,
    sec: sec.title,
    ai: ai.title,
    dev: dev.title,
    data: data.title,
  };
  const areaNames: Record<Area, string> = {
    net: net.nav,
    sec: sec.nav,
    ai: ai.nav,
    dev: dev.nav,
    data: data.nav,
  };
  const capture = c.cases.find((item) => item.slug === 'captura-de-red')!;
  const blackmonarch = c.cases.find((item) => item.slug === 'blackmonarch')!;

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="hero-copy">
            <h1>
              <span className="hero-name">{PERSON.name}</span>
              <span className="hero-headline">{c.hero.headline}</span>
            </h1>
            <div className="hero-side">
              <p>{c.hero.intro}</p>
              <div className="hero-actions">
                <Link href="/proyectos/blackmonarch" className="button button-solid">
                  {c.hero.ctaCase}
                </Link>
                <a href="#contacto" className="button">
                  {c.hero.ctaContact}
                </a>
              </div>
            </div>
          </div>
          <Rack copy={c.rack} />
        </div>
      </section>

      <section id="perfil" className="profile" aria-labelledby="perfil-title">
        <div className="wrap">
          <div className="profile-copy">
            <h2 id="perfil-title">{c.profile.title}</h2>
            <div>
              {c.profile.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <ProofPanel
            title={c.profile.panelTitle}
            hint={c.profile.panelHint}
            proofs={c.profile.proofs}
            areas={areaTitles}
          />
        </div>
      </section>

      <Specialty data={net} skillsLabel={c.ui.skills} primary>
        <CaseSummary c={c} slug="captura-de-red" flagship>
          <Diagram stages={capture.stages} />
          {capture.images && <Shot {...capture.images[0]} />}
        </CaseSummary>
      </Specialty>

      <Specialty data={sec} skillsLabel={c.ui.skills} primary>
        <CaseSummary c={c} slug="blackmonarch" flagship>
          <Explorer
            title={c.blackmonarch.explorerTitle}
            hint={c.blackmonarch.explorerHint}
            stages={blackmonarch.stages}
          />
          {blackmonarch.images && <Shot {...blackmonarch.images[0]} />}
        </CaseSummary>
        <CaseSummary c={c} slug="spikedtech-dev" />
        <CaseSummary c={c} slug="yuli-shield" />
      </Specialty>

      <section id="documentacion" className="plain-section" aria-labelledby="documentacion-title">
        <div className="wrap">
          <header className="section-head">
            <h2 id="documentacion-title">{c.docs.title}</h2>
            <p>{c.docs.lead}</p>
          </header>
          <dl className="docs">
            {c.docs.items.map((item) => (
              <div key={item.name}>
                <dt>{item.name}</dt>
                <dd>{item.text}</dd>
              </div>
            ))}
          </dl>
          <p className="docs-note">{c.docs.note}</p>
        </div>
      </section>

      <section
        id="complementarias"
        className="plain-section"
        aria-labelledby="complementarias-title"
      >
        <div className="wrap">
          <header className="section-head">
            <h2 id="complementarias-title">{c.complementary.title}</h2>
            <p>{c.complementary.lead}</p>
          </header>
          <div className="extras">
            {([ai, dev, data] as const).map((item) => {
              const link = c.complementary.links[item.area as 'ai' | 'dev' | 'data'];
              return (
                <article key={item.id} id={item.id} data-area={item.area}>
                  <h3>{item.title}</h3>
                  <p>{item.lead}</p>
                  <dl>
                    {item.skills.map((skill) => (
                      <div key={skill.label}>
                        <dt>{skill.label}</dt>
                        <dd>{skill.items}</dd>
                      </div>
                    ))}
                  </dl>
                  <Link href={link.href} className="case-link">
                    {link.label}
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="formacion" className="plain-section" aria-labelledby="formacion-title">
        <div className="wrap">
          <header className="section-head">
            <h2 id="formacion-title">{c.education.title}</h2>
            <p>{c.education.lead}</p>
          </header>
          <div className="studies">
            {c.education.studies.map((study) => (
              <article key={study.title}>
                <p className="study-period">{study.period}</p>
                <h3>{study.title}</h3>
                <p>{study.school}</p>
                <p>{study.text}</p>
              </article>
            ))}
            <div>
              <p className="study-period">{c.education.coursesLabel}</p>
              <p>{c.education.courses}</p>
            </div>
          </div>

          <div className="certs">
            <h3>{c.education.certsTitle}</h3>
            <p>{c.education.certsNote}</p>
            <Certifications
              locale={locale}
              areas={areaNames}
              copy={{
                filterLabel: c.education.filterLabel,
                all: c.education.all,
                verify: c.ui.verify,
                newTab: c.ui.newTab,
              }}
            />
            <p className="cert-profiles">
              {c.education.profiles}:{' '}
              <a href={PROFILE_LINKS.credlyPersonal} target="_blank" rel="noopener noreferrer">
                jose-m-quiros
              </a>
              {', '}
              <a href={PROFILE_LINKS.credlyUniversity} target="_blank" rel="noopener noreferrer">
                Universidad Fidélitas
              </a>
            </p>
          </div>
        </div>
      </section>

      <section id="tecnologias" className="plain-section" aria-labelledby="tecnologias-title">
        <div className="wrap">
          <header className="section-head">
            <h2 id="tecnologias-title">{c.stack.title}</h2>
            <p>{c.stack.lead}</p>
          </header>
          <table className="stack">
            <thead>
              <tr>
                <th scope="col">{c.stack.columns.area}</th>
                <th scope="col">{c.stack.columns.practice}</th>
                <th scope="col">{c.stack.columns.projects}</th>
                <th scope="col">{c.stack.columns.training}</th>
              </tr>
            </thead>
            <tbody>
              {c.stack.rows.map((row) => (
                <tr key={row.name} data-area={row.area ?? undefined}>
                  <th scope="row">{row.name}</th>
                  <td data-label={c.stack.columns.practice}>{row.practice}</td>
                  <td data-label={c.stack.columns.projects}>{row.projects}</td>
                  <td data-label={c.stack.columns.training}>{row.training}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="contacto" className="contact" aria-labelledby="contacto-title">
        <div className="wrap contact-grid">
          <div>
            <h2 id="contacto-title">{c.contact.title}</h2>
            <p className="contact-lead">{c.contact.lead}</p>
            <dl className="contact-data">
              <div>
                <dt>{c.contact.email}</dt>
                <dd>
                  <a href={`mailto:${PROFILE_LINKS.email}`}>{PROFILE_LINKS.email}</a>
                </dd>
              </div>
              <div>
                <dt>LinkedIn</dt>
                <dd>
                  <a href={PROFILE_LINKS.linkedin} target="_blank" rel="noopener noreferrer">
                    jmquiros19
                  </a>
                </dd>
              </div>
              <div>
                <dt>GitHub</dt>
                <dd>
                  <a href={PROFILE_LINKS.github} target="_blank" rel="noopener noreferrer">
                    jose-m-quiros
                  </a>
                </dd>
              </div>
              <div>
                <dt>{c.contact.location}</dt>
                <dd>{c.contact.locationValue}</dd>
              </div>
            </dl>
          </div>
          <ContactForm copy={c.contact} />
        </div>
      </section>
    </>
  );
}
