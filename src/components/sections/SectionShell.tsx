import type { ReactNode } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";

type SectionShellProps = {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
};

/** Consistent spacing and heading wrapper for every page section. */
export function SectionShell({ id, eyebrow, title, description, children }: SectionShellProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading id={headingId} eyebrow={eyebrow} title={title} description={description} />
        {children && <div className="mt-14">{children}</div>}
      </div>
    </section>
  );
}
