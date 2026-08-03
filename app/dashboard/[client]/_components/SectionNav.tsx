const links = [
  { label: "Timeline", href: "#timeline" },
  { label: "Updates", href: "#updates" },
  { label: "Renders", href: "#renders" },
  { label: "Your Vision", href: "#vision" },
  { label: "Design Notes", href: "#notes" },
  { label: "Inspiration", href: "#inspiration" },
  { label: "Ideas & Comments", href: "#comments" },
  { label: "Payments", href: "#payments" },
  { label: "The Plan", href: "#plan" },
  { label: "Manual", href: "#manual" },
];

/** Sticky anchor nav — horizontally scrollable pills on mobile. */
export function SectionNav() {
  return (
    <nav className="no-scrollbar sticky top-0 z-10 -mx-6 mt-10 overflow-x-auto bg-jn-cream/85 px-6 py-3 backdrop-blur-sm">
      <div className="flex w-max gap-2">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="whitespace-nowrap rounded-full border border-jn-walnut/15 px-4 py-1.5 text-sm text-jn-charcoal/75 transition hover:border-jn-cork hover:text-jn-walnut"
          >
            {l.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
