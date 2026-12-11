"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import type { Locale } from "@/lib/i18n";

/** Light / dark switch. The choice is remembered in this browser only. */
export function ThemeToggle({ lang, className = "" }: { lang: Locale; className?: string }) {
  const [dark, setDark] = useState<boolean | null>(null);

  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);

  const toggle = () => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("astra-theme", next ? "dark" : "light");
    } catch {}
    setDark(next);
  };

  const label =
    lang === "ar" ? (dark ? "التبديل إلى الوضع الفاتح" : "التبديل إلى الوضع الداكن") : dark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={`grid h-9 w-9 place-items-center rounded-md text-muted transition-colors hover:bg-surface-2 hover:text-ink ${className}`}
    >
      {/* Render both icons; CSS picks one, so server and client markup match. */}
      <Sun className="hidden h-4 w-4 dark:block" />
      <Moon className="h-4 w-4 dark:hidden" />
    </button>
  );
}
