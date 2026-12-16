import { PERSON, PROFILE_LINKS } from '@/lib/constants';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p>
          © {new Date().getFullYear()} {PERSON.name}
        </p>
        <ul>
          <li>
            <a href={PROFILE_LINKS.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={PROFILE_LINKS.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </li>
          <li>
            <a href={PROFILE_LINKS.credlyPersonal} target="_blank" rel="noopener noreferrer">
              Credly
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
