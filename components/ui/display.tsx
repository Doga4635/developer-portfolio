import { CircleCheck } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

export function Card({ className = "", ...props }: ComponentProps<"div">) {
  return <div className={`rounded-panel border bg-surface p-6 shadow-panel sm:p-8 ${className}`} {...props} />;
}

// Supply a reviewed brand mark alongside its label, or use text alone.
export function TechnologyBadge({ name, logo }: { name: string; logo?: ReactNode }) {
  return <span className="badge">{logo && <span aria-hidden>{logo}</span>}{name}</span>;
}

export function ProjectStatusBadge({ status }: { status: "Completed" }) {
  return <span className="badge text-accent"><CircleCheck size={15} aria-hidden />{status}</span>;
}

export function Availability({ children }: { children: ReactNode }) {
  return <span className="inline-flex items-center gap-3 text-sm font-medium"><span className="size-2 rounded-full bg-accent ring-4 ring-accent/10" />{children}</span>;
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return <p className="label">{children}</p>;
}

export function Divider() {
  return <hr className="border-t" />;
}
