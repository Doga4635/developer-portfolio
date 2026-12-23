"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

const links = ["Home", "About", "Skills", "Projects", "Experience", "Contact"].map(
  label => ({ label, id: label.toLowerCase() }),
);

function useCurrentSection() {
  const path = usePathname();
  const [current, setCurrent] = useState("home");

  useEffect(() => {
    if (path !== "/") return;
    const sections = links.map(({ id }) => document.getElementById(id));
    function update() {
      const atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const visible = sections.filter(node => node && node.getBoundingClientRect().top <= Math.max(96, innerHeight * 0.25));
      setCurrent((atEnd ? sections.at(-1) : visible.at(-1))?.id ?? "home");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [path]);

  return path.startsWith("/projects/") ? "projects" : current;
}

function NavLinks({ active, close }: { active: string; close?: () => void }) {
  return links.map(({ id, label }) => (
    <a key={id} href={`/#${id}`} onClick={close} aria-current={active === id ? "location" : undefined}>
      {label}
    </a>
  ));
}

export function DesktopNavigation({ active }: { active: string }) {
  return <nav aria-label="Main" className="navigation hidden gap-7 lg:flex"><NavLinks active={active} /></nav>;
}

export function MobileNavigation({ active }: { active: string }) {
  const menu = useRef<HTMLDetailsElement>(null);
  function close() {
    if (menu.current) menu.current.open = false;
  }

  useEffect(() => {
    const desktop = matchMedia("(min-width: 64rem)");
    function outside(event: Event) {
      if (event.target instanceof Node && !menu.current?.contains(event.target)) close();
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape" && menu.current?.open) {
        close();
        menu.current.querySelector("summary")?.focus();
      }
    }
    desktop.addEventListener("change", close);
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, []);

  return (
    <details ref={menu} className="group lg:hidden">
      <summary className="control icon list-none" aria-controls="mobile-navigation">
        <span className="sr-only">Navigation menu</span>
        <Menu className="group-open:hidden" aria-hidden />
        <X className="hidden group-open:block" aria-hidden />
      </summary>
      <nav id="mobile-navigation" aria-label="Mobile" className="navigation absolute inset-x-0 top-full grid max-h-[calc(100dvh-var(--header))] overflow-auto border-b bg-surface p-4 shadow-panel">
        <NavLinks active={active} close={close} />
      </nav>
    </details>
  );
}

export function Navigation({ children }: { children: React.ReactNode }) {
  const active = useCurrentSection();
  return (
    <>
      <DesktopNavigation active={active} />
      <div className="flex items-center gap-2">
        {children}
        <MobileNavigation active={active} />
      </div>
    </>
  );
}
