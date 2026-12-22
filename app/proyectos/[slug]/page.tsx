import ProjectDetail from '@/components/site/ProjectDetail';
import { getContent } from '@/lib/i18n';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

type Props = { params: Promise<{ slug: string }> };

async function load(params: Props['params']) {
  const [{ slug }, { c }] = await Promise.all([params, getContent()]);
  const { items } = c.projects;
  const index = items.findIndex((project) => project.slug === slug);
  if (index === -1) notFound();
  return { c, project: items[index], next: items[(index + 1) % items.length] };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { project } = await load(params);
  const path = `/proyectos/${project.slug}`;
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: path },
    openGraph: {
      type: 'article',
      url: path,
      title: project.name,
      description: project.summary,
      images: '/opengraph-image',
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { c, project, next } = await load(params);

  return (
    <article className="shell max-w-[80rem] pt-28 pb-14 sm:pt-36">
      <header className="mb-10 sm:mb-12">
        <Link
          href="/#proyectos"
          className="text-[0.95rem] text-steel transition-colors duration-300 hover:text-platinum"
        >
          {c.projects.back}
        </Link>
        <h1 className="mt-6 text-display">{project.name}</h1>
        <p className="mt-7 max-w-3xl text-lead text-steel">{project.summary}</p>
      </header>

      <ProjectDetail project={project} copy={c.projects} newTab={c.ui.newTab} heading="h2" />

      <nav aria-label={c.projects.next} className="mt-14 border-t border-white/10 pt-8 sm:mt-16">
        <Link href={`/proyectos/${next.slug}`} className="group inline-block">
          <span className="block text-[0.95rem] text-steel">{c.projects.next}</span>
          <span className="mt-1 block text-title font-medium transition-transform duration-700 ease-editorial [font-stretch:112%] group-hover:translate-x-2">
            {next.name}
          </span>
        </Link>
      </nav>
    </article>
  );
}
