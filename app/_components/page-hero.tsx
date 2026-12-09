import type { ReactNode } from "react";

/**
 * Opening of an inner page, built like the home page's: centred red eyebrow,
 * a Geist 900 heading with one marker, and an optional lead in muted text.
 */
export default function PageHero({
  eyebrow,
  children,
  lead,
}: {
  eyebrow: string;
  children: ReactNode;
  lead?: string;
}) {
  return (
    <header className="page-hero">
      <p className="eyebrow text-red">{eyebrow}</p>
      <h1 className="h-page">{children}</h1>
      {lead && (
        <p className="mx-auto mt-6 max-w-[42rem] text-[clamp(16px,1.15vw,20px)] leading-relaxed text-muted">{lead}</p>
      )}
    </header>
  );
}

/** Section opening: small red count or label, big title, muted intro. */
export function SectionHead({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: string }) {
  return (
    <div className="section-head">
      {eyebrow && <span className="eyebrow text-red">{eyebrow}</span>}
      <h2 className="h-section">{title}</h2>
      {intro && <p>{intro}</p>}
    </div>
  );
}
