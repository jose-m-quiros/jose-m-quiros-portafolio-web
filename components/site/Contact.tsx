import { Reveal } from '@/components/motion/Reveal';
import ContactForm from '@/components/site/ContactForm';
import { PROFILE_LINKS } from '@/lib/constants';
import type { Content } from '@/lib/types';

type Props = { copy: Content['contact']; newTab: string };

const linkStyles =
  'underline decoration-white/25 underline-offset-4 transition-colors duration-300 hover:decoration-platinum';

export default function Contact({ copy, newTab }: Props) {
  return (
    <section id="contacto" aria-labelledby="contacto-title" className="shell section-space">
      <div className="grid gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="contacto-title" className="text-title">
            {copy.title}
          </h2>
          <p className="mt-5 max-w-[38ch] text-lead text-steel">{copy.lead}</p>
          <div className="mt-10">
            <p className="text-[0.95rem] text-mist">{copy.direct}</p>
            <ul className="mt-3 grid justify-items-start gap-2.5">
              <li>
                <a href={`mailto:${PROFILE_LINKS.email}`} className={`${linkStyles} break-all`}>
                  {PROFILE_LINKS.email}
                </a>
              </li>
              {(
                [
                  ['GitHub', PROFILE_LINKS.github],
                  ['LinkedIn', PROFILE_LINKS.linkedin],
                ] as const
              ).map(([label, href]) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className={linkStyles}>
                    {label}
                    <span className="sr-only"> ({newTab})</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Reveal className="min-w-0 lg:col-span-7">
          <div className="rounded-panel border border-white/8 bg-surface p-5 shadow-panel sm:p-10">
            <ContactForm copy={copy} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
