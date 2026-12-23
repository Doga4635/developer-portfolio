import { ArrowUpRight, type LucideIcon } from "lucide-react";
import type { ComponentPropsWithRef } from "react";

type ButtonProps = ComponentPropsWithRef<"button">;

export function Button({ variant = "primary", className = "", ...props }: ButtonProps & {
  variant?: "primary" | "secondary";
}) {
  return <button type="button" className={`control ${variant} ${className}`} {...props} />;
}

export function IconButton({ label, icon: Icon, className = "", ...props }: Omit<ButtonProps, "children"> & {
  label: string;
  icon: LucideIcon;
}) {
  return (
    <button type="button" aria-label={label} className={`control icon ${className}`} {...props}>
      <Icon size={20} aria-hidden />
    </button>
  );
}

export function ExternalLink({ href, children, className = "", ...props }: ComponentPropsWithRef<"a"> & { href: string }) {
  return (
    <a href={href} className={`external ${className}`} {...props}>
      {children}<ArrowUpRight size={16} aria-hidden />
    </a>
  );
}

export function SocialLinks({ links }: { links: readonly { label: string; href: string }[] }) {
  return (
    <nav aria-label="Social links" className="flex flex-wrap gap-x-6">
      {links.map(({ label, href }) => <ExternalLink key={href} href={href}>{label}</ExternalLink>)}
    </nav>
  );
}
