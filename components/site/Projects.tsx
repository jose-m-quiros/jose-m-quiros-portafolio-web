'use client';

import { Reveal, RevealGroup, RevealItem } from '@/components/motion/Reveal';
import SpotlightCard from '@/components/motion/SpotlightCard';
import ParkingBoard from '@/components/site/demos/ParkingBoard';
import ProjectDetail from '@/components/site/ProjectDetail';
import ProjectFlow from '@/components/site/ProjectFlow';
import ProjectImages from '@/components/site/ProjectImages';
import SectionHeading from '@/components/site/SectionHeading';
import { Button } from '@/components/ui/button';
import { Modal, ModalTitle } from '@/components/ui/modal';
import type { Content, Project, ProjectTier } from '@/lib/types';
import Link from 'next/link';
import { useState } from 'react';

type Props = {
  copy: Content['projects'];
  ui: Pick<Content['ui'], 'close' | 'newTab'>;
};

type PanelProps = { project: Project; copy: Content['projects']; action: React.ReactNode };

/** Facetas de la identidad de BlackMonarch, apenas insinuadas detrás del título. */
function Facets() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 720 420"
      fill="none"
      className="pointer-events-none absolute top-0 right-0 w-[min(60rem,90%)] [mask-image:linear-gradient(215deg,black,transparent_70%)] stroke-white/14"
    >
      <path d="M720 0 520 150 330 0M520 150 610 0M520 150 720 250M520 150 400 300 330 0M400 300 720 250M400 300 560 420 720 250M400 300 180 130 330 0M180 130 90 0" />
    </svg>
  );
}

function FlagshipPanel({ project, copy, action }: PanelProps) {
  return (
    <SpotlightCard innerClassName="px-5 py-8 sm:px-12 sm:py-14 lg:px-16 lg:py-16">
      <Facets />
      <div className="relative">
        <h3 className="-ml-[0.04em] text-[clamp(2.5rem,9.4vw,9rem)] leading-[0.95] tracking-[-0.05em]">
          {project.name}
        </h3>
        <div className="mt-7 grid gap-x-12 gap-y-7 lg:mt-10 lg:grid-cols-12">
          <p className="text-heading text-balance lg:col-span-6">{project.tagline}</p>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="text-steel">{project.summary}</p>
            <div className="mt-6">{action}</div>
          </div>
        </div>
      </div>
      {project.preview?.type === 'images' && (
        <div className="relative mt-10 lg:mt-12">
          <ProjectImages
            images={project.preview.images}
            label={copy.views}
            sizes="(min-width: 88rem) 78rem, 95vw"
            zoomOnHover
          />
        </div>
      )}
      <div className="mt-10 lg:mt-12">
        <h4 className="text-heading font-medium [font-stretch:112%]">{copy.flow}</h4>
        <ProjectFlow stages={project.stages} />
      </div>
      {project.scale && (
        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/10 pt-7 lg:mt-12 lg:grid-cols-4">
          {project.scale.map((item) => (
            <div key={item.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-[0.95rem] leading-snug text-steel">{item.label}</dt>
              <dd className="text-heading font-medium [font-stretch:112%]">{item.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </SpotlightCard>
  );
}

function FeaturedPanel({ project, copy, action }: PanelProps) {
  return (
    <SpotlightCard innerClassName="grid gap-x-14 gap-y-10 p-4 pt-8 sm:p-12 lg:grid-cols-12 lg:p-16">
      <div className="flex flex-col max-sm:px-2 lg:col-span-5">
        <h3 className="text-title">{project.name}</h3>
        <p className="mt-6 text-lead">{project.tagline}</p>
        <p className="mt-4 text-steel">{project.summary}</p>
        <ul className="mt-8">
          {project.capabilities.map((capability) => (
            <li key={capability.title} className="border-t border-white/10 py-4">
              <p className="font-medium">{capability.title}</p>
              <p className="mt-1 text-[0.95rem] leading-relaxed text-steel">{capability.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-6 lg:mt-auto lg:pt-6">{action}</div>
      </div>
      <div className="min-w-0 lg:col-span-7">
        {project.preview?.type === 'demo' && <ParkingBoard copy={copy.parking} />}
        {project.note && <p className="mt-4 text-sm text-mist max-sm:px-2">{project.note}</p>}
      </div>
    </SpotlightCard>
  );
}

function StandardCard({ project, action }: PanelProps) {
  return (
    <SpotlightCard className="h-full" innerClassName="flex flex-col p-6 sm:p-9">
      <h4 className="text-heading font-medium [font-stretch:112%]">{project.name}</h4>
      <p className="mt-3 text-steel">{project.summary}</p>
      <p className="mt-6 text-[0.95rem] text-mist">{project.stack.join(', ')}</p>
      <div className="mt-auto pt-8">{action}</div>
    </SpotlightCard>
  );
}

export default function Projects({ copy, ui }: Props) {
  const [selected, setSelected] = useState<Project | null>(null);
  const byTier = (tier: ProjectTier) => copy.items.filter((project) => project.tier === tier);
  const standard = byTier('standard');

  // Enlace real a la página del proyecto: con clic normal abre el diálogo; con Ctrl, otra pestaña.
  const actionFor = (project: Project) => (
    <Button asChild variant={project.tier === 'flagship' ? 'default' : 'outline'}>
      <Link
        href={`/proyectos/${project.slug}`}
        prefetch={false}
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          setSelected(project);
        }}
      >
        <span>
          {copy.open}
          <span className="sr-only">: {project.name}</span>
        </span>
      </Link>
    </Button>
  );

  return (
    <section id="proyectos" aria-labelledby="proyectos-title" className="shell section-space">
      <SectionHeading id="proyectos-title" title={copy.title} lead={copy.lead} />

      <div className="grid gap-4">
        {byTier('flagship').map((project) => (
          <Reveal key={project.slug} className="min-w-0">
            <FlagshipPanel project={project} copy={copy} action={actionFor(project)} />
          </Reveal>
        ))}
        {byTier('featured').map((project) => (
          <Reveal key={project.slug} className="min-w-0">
            <FeaturedPanel project={project} copy={copy} action={actionFor(project)} />
          </Reveal>
        ))}
      </div>

      {standard.length > 0 && (
        <>
          <h3 className="mt-12 mb-6 text-heading sm:mt-14">{copy.others}</h3>
          <RevealGroup className="grid gap-4 md:grid-cols-2">
            {standard.map((project) => (
              <RevealItem key={project.slug} className="min-w-0 md:last:odd:col-span-2">
                <StandardCard project={project} copy={copy} action={actionFor(project)} />
              </RevealItem>
            ))}
          </RevealGroup>
        </>
      )}

      <Modal
        open={selected !== null}
        onOpenChange={(open) => !open && setSelected(null)}
        closeLabel={ui.close}
        className="max-w-6xl"
      >
        {selected && (
          <div className="thin-scroll overflow-y-auto overscroll-contain p-6 pb-10 sm:p-12 lg:p-16">
            <header className="mb-10 pr-12 sm:mb-14">
              <ModalTitle className="text-title">{selected.name}</ModalTitle>
              <p className="mt-4 max-w-3xl text-lead text-steel">{selected.tagline}</p>
              <Link
                href={`/proyectos/${selected.slug}`}
                className="mt-5 inline-block text-[0.95rem] underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-platinum"
              >
                {copy.openPage}
              </Link>
            </header>
            <ProjectDetail project={selected} copy={copy} newTab={ui.newTab} heading="h3" />
          </div>
        )}
      </Modal>
    </section>
  );
}
