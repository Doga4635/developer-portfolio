import Link from "next/link";
import { ArrowUp, CodeXml } from "lucide-react";
import { profile } from "@/data/profile";
import { SocialLinks } from "@/components/ui/controls";
import { Container } from "./structure";
import { Navigation } from "./navigation";
import { ThemeToggle } from "./theme-toggle";

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b bg-background">
      <Container className="flex h-[var(--header)] items-center justify-between">
        <Link className="flex min-h-11 items-center gap-3 text-xl font-bold tracking-tight" href="/#home">
          <CodeXml size={27} className="text-accent" aria-hidden />{profile.name}
        </Link>
        <Navigation><ThemeToggle /></Navigation>
      </Container>
    </header>
  );
}

export function BackToTop() {
  return <a className="control icon" href="#top" aria-label="Back to top"><ArrowUp size={20} aria-hidden /></a>;
}

export function Footer() {
  return (
    <footer className="border-t">
      <Container className="flex flex-wrap items-center justify-center gap-4 py-8 sm:justify-between">
        <span className="w-full text-center text-sm text-muted sm:w-auto">© {new Date().getFullYear()} {profile.name}</span>
        <SocialLinks links={profile.socials} />
        <BackToTop />
      </Container>
    </footer>
  );
}
