import Link from "next/link";
import { ArrowRight, ArrowUp, BookOpen, Crosshair, EyeOff, Languages, Library, ShieldCheck } from "lucide-react";
import { href, t, type Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";
import { LogoMark } from "./brand/LogoMark";
import { Scene } from "./remotion/Scene";
import { sources } from "@/data/sources";
import { ThemeToggle } from "./ThemeToggle";

export function SiteFooter({ lang }: { lang: Locale }) {
  const ar = lang === "ar";
  const other = ar ? "en" : "ar";
  const cols = [
    { title: { en: "Learn", ar: "تعلّم" }, links: [["academy", "/academy"], ["guides", "/guides"], ["glossary", "/glossary"]] as const },
    { title: { en: "Investigate", ar: "تحقّق" }, links: [["simulations", "/simulations"], ["missions", "/missions"], ["library", "/library"]] as const },
    { title: { en: "Project", ar: "المشروع" }, links: [["founder", "/founder"], ["about", "/about"], ["privacy", "/privacy"]] as const },
  ];
  const promises = [
    { Icon: Languages, en: "English & Arabic", ar: "عربي وإنجليزي" },
    { Icon: EyeOff, en: "No tracking", ar: "بلا تتبّع" },
    { Icon: ShieldCheck, en: "Sources listed", ar: "مصادر مذكورة" },
  ];

  return (
    <footer className="relative mt-10 overflow-hidden border-t border-line bg-bg-2">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* ── Call to action over a live orbit scene ── */}
        <section aria-labelledby="footer-cta" className="relative -mt-px py-16">
          <div className="shadow-card relative overflow-hidden rounded-3xl border border-line bg-surface">
            <Scene id="orbit-system" className="pointer-events-none absolute inset-0 h-full w-full opacity-90 [&>div]:h-full" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-surface via-surface/85 to-transparent rtl:bg-gradient-to-l" />
            <div className="relative max-w-xl p-8 sm:p-12">
              <h2 id="footer-cta" className="text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
                {ar ? "جاهز لتتحقّق من السماء بنفسك؟" : "Ready to investigate the sky yourself?"}
              </h2>
              <p className="mt-4 text-faint">
                {ar
                  ? "ابدأ بدرس قصير، ثم شغّل نموذجًا مداريًا تعليميًا واكتب تقريرك الأول."
                  : "Start with a short lesson, then run an educational orbit model and write your first report."}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={href(lang, "/learn/observing-the-sky")}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-medium text-accent-ink transition-opacity hover:opacity-90"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  {ar ? "ابدأ الدرس الأول" : "Start lesson 1"}
                </Link>
                <Link
                  href={href(lang, "/missions/orbit-investigator")}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-bg/60 px-5 py-2.5 text-sm font-medium text-muted backdrop-blur transition-colors hover:text-ink"
                >
                  <Crosshair className="h-4 w-4" aria-hidden="true" />
                  {ar ? "افتح محقّق المدارات" : "Open the Orbit Investigator"}
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ── Brand + links ── */}
        <div className="grid gap-12 border-t border-line py-14 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Link href={href(lang)} aria-label="ASTRA LAB — home" className="block w-full max-w-[300px]">
              <Scene
                id="logo-reveal"
                playOnce
                label="ASTRA LAB"
                fallback={
                  <span className="flex items-center gap-3">
                    <LogoMark size={40} />
                    <span className="text-2xl font-semibold tracking-tight text-ink">Astra <span className="font-normal text-faint">Lab</span></span>
                  </span>
                }
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-faint">
              {ar
                ? "مختبر فلك تعليمي مستقل بلغتين. الجهات المذكورة في المكتبة مصادر وجهات مزوّدة، وليست شركاء."
                : "An independent, bilingual astronomy lab for learners. Organizations in the library are sources and providers, not partners."}
            </p>
            <p className="mt-5 text-sm text-faint">
              {promises.map((p) => (ar ? p.ar : p.en)).join(" · ")}
            </p>
          </div>
          {cols.map((c) => (
            <nav key={c.title.en} aria-label={t(c.title, lang)}>
              <h2 className="text-sm font-semibold text-ink">{t(c.title, lang)}</h2>
              <ul className="mt-4 space-y-3">
                {c.links.map(([key, path]) => (
                  <li key={key}>
                    <Link href={href(lang, path)} className="group inline-flex items-center gap-1.5 text-sm text-faint transition-colors hover:text-ink">
                      {t(ui.nav[key], lang)}
                      <ArrowRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100 rtl:-scale-x-100 rtl:translate-x-1" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
              {c.title.en === "Investigate" && (
                <Link
                  href={href(lang, "/library")}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2 text-xs text-muted transition-colors hover:text-ink"
                >
                  <Library className="h-3.5 w-3.5" aria-hidden="true" />
                  {ar ? `${sources.length} مصدرًا مسجّلًا` : `${sources.length} sources recorded`}
                </Link>
              )}
            </nav>
          ))}
        </div>
      </div>

      {/* ── Giant wordmark ── */}
      <div aria-hidden="true" className="pointer-events-none relative mx-auto max-w-7xl select-none overflow-hidden px-5 sm:px-8">
        <p
          lang="en"
          dir="ltr"
          className="translate-y-[18%] bg-gradient-to-b from-line-strong to-transparent bg-clip-text text-center text-[19vw] font-semibold leading-none tracking-[-0.06em] text-transparent lg:text-[15.5rem]"
        >
          Astra Lab
        </p>
      </div>

      {/* ── Bottom bar ── */}
      <div className="relative border-t border-line bg-bg-2">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <p className="text-xs text-faint">
            © 2026 ASTRA LAB · {ar ? "الإصدار 0.1 — نسخة تطوير، المحتوى قيد المراجعة" : "v0.1 — development build, content under review"}
          </p>
          <div className="flex items-center gap-1">
            <ThemeToggle lang={lang} />
            <Link
              href={`/${other}`}
              hrefLang={other}
              lang={other}
              className="rounded-md px-2.5 py-1.5 text-xs font-medium text-muted transition-colors hover:bg-surface-2 hover:text-ink"
            >
              {ar ? "English" : "العربية"}
            </Link>
            <a
              href="#main"
              className="ms-1 inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 py-1.5 text-xs font-medium text-muted transition-colors hover:text-ink"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              {ar ? "إلى الأعلى" : "Back to top"}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
