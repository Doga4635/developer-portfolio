import type { ComponentProps, ReactNode } from "react";
import { SectionLabel } from "@/components/ui/display";

export function Container({ className = "", ...props }: ComponentProps<"div">) {
  return <div className={`container-width ${className}`} {...props} />;
}

export function Section({ id, children, className = "", ...props }: ComponentProps<"section"> & { id: string }) {
  return (
    <section id={id} tabIndex={-1} className={`py-12 md:py-16 ${className}`} {...props}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({ label, children }: { label?: string; children: ReactNode }) {
  return (
    <div className="mb-8 space-y-3">
      {label && <SectionLabel>{label}</SectionLabel>}
      <h2>{children}</h2>
    </div>
  );
}
