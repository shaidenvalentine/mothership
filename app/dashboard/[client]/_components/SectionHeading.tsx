/** Shared section header: sage eyebrow caption + warm serif heading. */
export function SectionHeading({
  eyebrow,
  title,
  id,
}: {
  eyebrow: string;
  title: string;
  id?: string;
}) {
  return (
    <div id={id} className="scroll-mt-24">
      <p className="text-xs uppercase tracking-[0.22em] text-jn-sage">
        {eyebrow}
      </p>
      <h2 className="mt-2 text-2xl text-jn-walnut sm:text-3xl">{title}</h2>
    </div>
  );
}
