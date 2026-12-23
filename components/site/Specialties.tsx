import { RevealGroup, RevealItem } from '@/components/motion/Reveal';
import SpotlightCard from '@/components/motion/SpotlightCard';
import DetectionDemo from '@/components/site/demos/DetectionDemo';
import InterfaceDemo from '@/components/site/demos/InterfaceDemo';
import RequestDemo from '@/components/site/demos/RequestDemo';
import WorkflowDemo from '@/components/site/demos/WorkflowDemo';
import SectionHeading from '@/components/site/SectionHeading';
import type { Content } from '@/lib/types';

type TileProps = { title: string; text: string; children: React.ReactNode };

function Tile({ title, text, children }: TileProps) {
  return (
    <SpotlightCard className="h-full" innerClassName="flex flex-col p-5 sm:p-9">
      <h3 className="text-heading">{title}</h3>
      <p className="mt-3 max-w-[52ch] text-steel">{text}</p>
      <div className="mt-8 flex flex-1 flex-col justify-end">{children}</div>
    </SpotlightCard>
  );
}

export default function Specialties({ copy }: { copy: Content['specialties'] }) {
  const { api, detection, systems, interfaces, stack } = copy;

  return (
    <section
      id="especialidades"
      aria-labelledby="especialidades-title"
      className="shell section-space"
    >
      <SectionHeading id="especialidades-title" title={copy.title} lead={copy.lead} />

      <RevealGroup className="grid gap-4 lg:grid-cols-12">
        <RevealItem className="min-w-0 lg:col-span-7">
          <Tile title={api.title} text={api.text}>
            <RequestDemo copy={api.demo} />
          </Tile>
        </RevealItem>
        <RevealItem className="min-w-0 lg:col-span-5">
          <Tile title={systems.title} text={systems.text}>
            <WorkflowDemo copy={systems.demo} />
          </Tile>
        </RevealItem>
        <RevealItem className="min-w-0 lg:col-span-12">
          <SpotlightCard innerClassName="grid gap-x-12 gap-y-8 p-5 sm:p-9 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h3 className="text-heading">{detection.title}</h3>
              <p className="mt-3 max-w-[52ch] text-steel">{detection.text}</p>
            </div>
            <div className="min-w-0 lg:col-span-8">
              <DetectionDemo copy={detection.demo} />
            </div>
          </SpotlightCard>
        </RevealItem>
        <RevealItem className="min-w-0 lg:col-span-5">
          <Tile title={interfaces.title} text={interfaces.text}>
            <InterfaceDemo copy={interfaces.demo} />
          </Tile>
        </RevealItem>
        <RevealItem className="min-w-0 lg:col-span-7">
          <Tile title={stack.title} text={stack.text}>
            <dl>
              {stack.groups.map((group) => (
                <div
                  key={group.name}
                  className="grid gap-x-6 gap-y-1 border-t border-white/8 py-3.5 last:pb-0 sm:grid-cols-[7rem_1fr] sm:items-baseline"
                >
                  <dt className="text-[0.95rem] text-mist">{group.name}</dt>
                  <dd>
                    <ul className="flex flex-wrap gap-x-5 gap-y-1 text-lg tracking-[-0.012em]">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </Tile>
        </RevealItem>
      </RevealGroup>
    </section>
  );
}
