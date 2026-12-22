import { PERSON, PROFILE_LINKS } from '@/lib/constants';
import type { Content } from '@/lib/types';

type Props = { copy: Content['footer']; newTab: string };

export default function Footer({ copy, newTab }: Props) {
  const external = [
    ['GitHub', PROFILE_LINKS.github],
    ['LinkedIn', PROFILE_LINKS.linkedin],
  ] as const;
  const link = 'py-1 transition-colors duration-300 hover:text-platinum';

  return (
    <footer className="shell">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-white/8 py-7 text-[0.95rem] text-steel">
        <p>
          © {new Date().getFullYear()} {PERSON.name}. {copy.rights}
        </p>
        <ul className="flex gap-6">
          {external.map(([label, href]) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer" className={link}>
                {label}
                <span className="sr-only"> ({newTab})</span>
              </a>
            </li>
          ))}
          <li>
            <a href={`mailto:${PROFILE_LINKS.email}`} className={link}>
              {copy.email}
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
