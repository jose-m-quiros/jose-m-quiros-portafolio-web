import ParkingBoard from '@/components/site/demos/ParkingBoard';
import ProjectImages from '@/components/site/ProjectImages';
import type { Content, Project } from '@/lib/types';

type Props = {
  project: Project;
  copy: Content['projects'];
  newTab: string;
  /** Nivel de los subtítulos: h2 en la página del proyecto, h3 dentro del diálogo. */
  heading: 'h2' | 'h3';
};

/** Contenido completo de un proyecto. Lo comparten el diálogo de la portada y /proyectos/[slug]. */
export default function ProjectDetail({ project, copy, newTab, heading: Heading }: Props) {
  const { preview } = project;

  return (
    <div className="grid gap-12 sm:gap-14">
      {preview?.type === 'images' && (
        <ProjectImages
          images={preview.images}
          label={copy.views}
          sizes="(min-width: 80rem) 72rem, 100vw"
        />
      )}
      {preview?.type === 'demo' && <ParkingBoard copy={copy.parking} />}

      <div className="grid gap-10 md:grid-cols-2 md:gap-14">
        <section>
          <Heading className="text-heading">{copy.problem}</Heading>
          <p className="mt-3 text-steel">{project.problem}</p>
        </section>
        <section>
          <Heading className="text-heading">{copy.solution}</Heading>
          <p className="mt-3 text-steel">{project.solution}</p>
        </section>
      </div>

      <section>
        <Heading className="text-heading">{copy.capabilities}</Heading>
        <ul className="mt-5 grid gap-x-14 sm:grid-cols-2">
          {project.capabilities.map((capability) => (
            <li key={capability.title} className="border-t border-white/10 py-5">
              <p className="font-medium">{capability.title}</p>
              <p className="mt-1.5 text-[0.95rem] text-steel">{capability.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <Heading className="text-heading">{copy.flow}</Heading>
        <ol
          className="mt-6 grid gap-y-8 md:grid-cols-[repeat(var(--stages),minmax(0,1fr))]"
          style={{ '--stages': project.stages.length } as React.CSSProperties}
        >
          {project.stages.map((stage) => (
            <li
              key={stage.title}
              className="relative border-white/14 max-md:border-l max-md:pl-6 md:border-t md:pt-6 md:pr-6"
            >
              <span
                aria-hidden="true"
                className="absolute size-2 rounded-full bg-platinum max-md:top-2 max-md:-left-1 md:-top-1 md:left-0"
              />
              <p className="font-medium">{stage.title}</p>
              <ul className="mt-3 grid gap-3 text-[0.95rem] leading-snug">
                {stage.nodes.map((node) => (
                  <li key={node.name}>
                    {node.name}
                    <span className="mt-0.5 block text-steel">{node.note}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      {project.stack.length > 0 && (
        <section>
          <Heading className="text-heading">{copy.stack}</Heading>
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <li
                key={item}
                className="rounded-full border border-white/12 px-3.5 py-1.5 text-[0.95rem] text-steel"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>
      )}

      {project.facts && (
        <section>
          <Heading className="text-heading">{copy.facts}</Heading>
          <ul className="mt-5 grid gap-3">
            {project.facts.map((fact) => (
              <li key={fact} className="border-t border-white/10 pt-3 text-steel">
                {fact}
              </li>
            ))}
          </ul>
        </section>
      )}

      {project.links && (
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {project.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-platinum"
              >
                {link.label}
                <span className="sr-only"> ({newTab})</span>
              </a>
            </li>
          ))}
        </ul>
      )}

      {project.note && <p className="max-w-[70ch] text-[0.95rem] text-mist">{project.note}</p>}
    </div>
  );
}
