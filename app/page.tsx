import Contact from '@/components/site/Contact';
import Designs from '@/components/site/Designs';
import Hero from '@/components/site/Hero';
import Projects from '@/components/site/Projects';
import Security from '@/components/site/Security';
import Specialties from '@/components/site/Specialties';
import { getContent } from '@/lib/i18n';

export default async function Home() {
  const { c } = await getContent();
  const { close, newTab, previous, next, zoomIn, zoomOut } = c.ui;

  return (
    <>
      <Hero copy={c.hero} />
      <Specialties copy={c.specialties} />
      <Projects copy={c.projects} ui={{ close, newTab }} />
      <Security copy={c.security} />
      <Designs copy={c.designs} ui={{ close, previous, next, zoomIn, zoomOut }} />
      <Contact copy={c.contact} newTab={newTab} />
    </>
  );
}
