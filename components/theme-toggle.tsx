"use client";

import type { MouseEvent } from "react";
import { Icon } from "./icons";

const revealDuration = 600;
const revealEasing = "cubic-bezier(.22,.55,.3,1)";

function applyTheme(theme: string) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Storage can be blocked. The theme still changes for this visit.
  }
}

export function ThemeToggle() {
  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || !document.startViewTransition) {
      applyTheme(next);
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = bounds.left + bounds.width / 2;
    const y = bounds.top + bounds.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    document.startViewTransition(() => applyTheme(next)).ready.then(
      () => {
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: revealDuration, easing: revealEasing, pseudoElement: "::view-transition-new(root)" },
        );
      },
      () => {
        // A skipped transition has already applied the theme.
      },
    );
  }

  return (
    <button
      type="button"
      className="icon-button"
      onClick={handleClick}
      aria-label="Switch between light and dark theme"
    >
      <Icon name="moon" className="theme-icon-light size-5" />
      <Icon name="sun" className="theme-icon-dark size-5" />
    </button>
  );
}
