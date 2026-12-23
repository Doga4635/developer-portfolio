"use client";

import { Moon, Sun } from "lucide-react";

function toggleTheme() {
  const root = document.documentElement;
  const theme = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Keep the current selection available when storage is blocked.
  }
}

export function ThemeToggle() {
  return (
    <button type="button" className="control icon theme-toggle" onClick={toggleTheme}>
      <span className="show-dark"><Sun size={20} aria-hidden /><span className="sr-only">Switch to light mode</span></span>
      <span className="show-light"><Moon size={20} aria-hidden /><span className="sr-only">Switch to dark mode</span></span>
    </button>
  );
}
