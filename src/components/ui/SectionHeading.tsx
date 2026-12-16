type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  id?: string;
};

/** Shared editorial heading used by every section. */
export function SectionHeading({ eyebrow, title, description, id }: SectionHeadingProps) {
  return (
    <header className="max-w-3xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2
        id={id}
        className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
      >
        {title}
      </h2>
      {description && <p className="mt-5 text-base text-muted sm:text-lg">{description}</p>}
    </header>
  );
}
