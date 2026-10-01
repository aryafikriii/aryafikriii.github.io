"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  // The pre-paint script in layout.tsx sets the class; this only syncs aria-checked.
  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);

  function toggle() {
    const next = document.documentElement.classList.toggle("dark");
    setDark(next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // Storage can be blocked (private mode); the theme then lasts for this page only.
    }
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="Dark mode"
      onClick={toggle}
      className="inline-flex min-h-11 cursor-pointer items-center"
    >
      <span className="flex h-6 w-11 items-center rounded-full border border-ink p-0.5">
        <span className="size-4 rounded-full bg-ink transition-transform duration-300 dark:translate-x-[22px]" />
      </span>
    </button>
  );
}
