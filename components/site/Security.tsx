import { Reveal } from '@/components/motion/Reveal';
import SpotlightCard from '@/components/motion/SpotlightCard';
import LedgerDemo from '@/components/site/demos/LedgerDemo';
import SectionHeading from '@/components/site/SectionHeading';
import type { Content } from '@/lib/types';

/** Riesgos concretos y la defensa que los cubre, con una bitácora que se puede intentar alterar. */
export default function Security({ copy }: { copy: Content['security'] }) {
  return (
    <section id="seguridad" aria-labelledby="seguridad-title" className="shell section-space">
      <SectionHeading id="seguridad-title" title={copy.title} lead={copy.lead} />

      <Reveal>
        <SpotlightCard innerClassName="p-5 sm:p-9 lg:p-12">
          <h3 className="text-heading">{copy.ledger.title}</h3>
          <p className="mt-3 mb-7 max-w-[62ch] text-steel">{copy.ledger.text}</p>
          <LedgerDemo copy={copy.ledger} />
        </SpotlightCard>
      </Reveal>

      <dl className="mt-10 sm:mt-12">
        {copy.risks.map((risk) => (
          <div
            key={risk.name}
            className="grid gap-x-10 gap-y-2 border-t border-white/10 py-6 lg:grid-cols-12 lg:py-7"
          >
            <dt className="lg:col-span-5">
              <span className="block text-heading font-medium text-balance [font-stretch:112%]">
                {risk.scenario}
              </span>
              <span className="mt-1.5 block text-[0.95rem] text-mist">{risk.name}</span>
            </dt>
            <dd className="max-w-[62ch] text-steel lg:col-span-7 lg:pt-1">{risk.defense}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
