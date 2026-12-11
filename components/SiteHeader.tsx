"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Menu, X } from "lucide-react";
import { href, t, type Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";
import { Logo, Wordmark } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

const items = [
  { key: "academy", path: "/academy" },
  { key: "simulations", path: "/simulations" },
  { key: "missions", path: "/missions" },
  { key: "library", path: "/library" },
  { key: "guides", path: "/guides" },
  { key: "glossary", path: "/glossary" },
  { key: "founder", path: "/founder" },
  { key: "aboutShort", path: "/about" },
] as const;

export function SiteHeader({ lang }: { lang: Locale }) {
  const pathname = usePathname() ?? `/${lang}`;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const ar = lang === "ar";

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const rest = pathname.replace(/^\/(en|ar)(?=\/|$)/, "");
  const isActive = (path: string) => rest === path || rest.startsWith(`${path}/`);
  const other = ar ? "en" : "ar";

  const LangSwitch = (
    <Link
      href={`/${other}${rest}`}
      hrefLang={other}
      lang={other}
      aria-label={t(ui.switchLabel, lang)}
      className="rounded-md px-2.5 py-1.5 text-sm font-medium text-muted transition-colors hover:bg-surface-2 hover:text-ink"
    >
      {ar ? "English" : "العربية"}
    </Link>
  );

  return (
    <motion.header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "bg-bg/95 shadow-[0_1px_0_0_var(--border)] backdrop-blur-md"
          : "bg-transparent"
      }`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-6 xl:gap-8">
            <Link href={href(lang)} className="flex items-center gap-2.5" aria-label="ASTRA LAB — home">
              <Logo />
              <Wordmark />
            </Link>
            <nav aria-label={t(ui.mainNav, lang)} className="hidden items-center gap-0.5 lg:flex">
              {items.map((it) => {
                const active = isActive(it.path);
                return (
                  <Link
                    key={it.key}
                    href={href(lang, it.path)}
                    aria-current={active ? "page" : undefined}
                    className={`whitespace-nowrap rounded-md px-2.5 py-1.5 text-sm font-medium transition-all xl:px-3 duration-150 ${
                      active ? "bg-surface-2 text-ink" : "text-faint hover:bg-surface-2/70 hover:text-ink"
                    }`}
                  >
                    {t(ui.nav[it.key], lang)}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="hidden items-center gap-1.5 lg:flex">
            <ThemeToggle lang={lang} />
            {LangSwitch}
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} className="ms-1.5">
              <Link
                href={href(lang, "/learn/observing-the-sky")}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-accent px-4 py-1.5 text-sm font-medium text-accent-ink transition-opacity hover:opacity-90"
              >
                {ar ? "ابدأ التعلّم" : "Start learning"}
              </Link>
            </motion.div>
          </div>

          <div className="flex items-center gap-1 lg:hidden">
            <ThemeToggle lang={lang} />
            {LangSwitch}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              className="grid h-9 w-9 place-items-center rounded-md text-muted transition-colors hover:bg-surface-2"
            >
              <span className="sr-only">{t(open ? ui.closeMenu : ui.menu, lang)}</span>
              {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label={t(ui.mainNav, lang)}
            className="overflow-hidden border-t border-line bg-bg lg:hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="space-y-0.5 px-4 py-3">
              {items.map((it) => (
                <Link
                  key={it.key}
                  href={href(lang, it.path)}
                  aria-current={isActive(it.path) ? "page" : undefined}
                  className="block rounded-md px-3 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-surface-2 aria-[current=page]:bg-surface-2 aria-[current=page]:text-ink"
                >
                  {t(ui.nav[it.key], lang)}
                </Link>
              ))}
            </div>
            <div className="border-t border-line px-4 py-3">
              <Link
                href={href(lang, "/learn/observing-the-sky")}
                className="flex items-center justify-center gap-2 rounded-md bg-accent px-3 py-2.5 text-sm font-medium text-accent-ink"
              >
                {ar ? "ابدأ التعلّم" : "Start learning"}
                <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
