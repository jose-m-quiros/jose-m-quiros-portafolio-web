type Props = { id: string; title: string; lead: string };

export default function SectionHeading({ id, title, lead }: Props) {
  return (
    <header className="mb-8 max-w-3xl sm:mb-10">
      <h2 id={id} className="text-title">
        {title}
      </h2>
      <p className="mt-4 max-w-2xl text-lead text-steel">{lead}</p>
    </header>
  );
}
