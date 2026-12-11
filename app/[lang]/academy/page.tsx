import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, CircleDashed } from "lucide-react";
import { paths, publishedLessonCount } from "@/data/curriculum";
import { href, isLocale, t } from "@/lib/i18n";
import { ui } from "@/lib/ui";
import { PageHeader, PublishMeter } from "@/components/ui";
import { LiveEmblem } from "@/components/LiveEmblem";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: isLocale(lang) ? t(ui.nav.academy, lang) : "Academy" };
}

export default async function Academy({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ar = lang === "ar";

  return (
    <>
      <PageHeader
        eyebrow={t(ui.nav.academy, lang)}
        title={ar ? "اختر مسار التعلّم" : "Choose a learning path"}
        lead={
          ar
            ? "ثلاثة مسارات، لكل منها خمس وحدات. يُنشر الدرس فقط عندما تكتمل نسختاه العربية والإنجليزية وتُراجَعان."
            : "Three paths of five units each. A lesson is published only when both its English and Arabic versions are complete and reviewed."
        }
      />

      <div className="space-y-6">
        {paths.map((p) => {
          const published = publishedLessonCount(p);
          const first = p.units.find((u) => u.lessonSlug);
          return (
            <article
              key={p.id}
              aria-labelledby={`${p.id}-h`}
              className="grid overflow-hidden rounded-3xl border border-line bg-surface md:grid-cols-[260px_1fr]"
            >
              <div className="grid place-items-center border-b border-line bg-bg-2 p-8 md:border-b-0 md:border-e">
                <LiveEmblem id={p.id} size={170} lang={lang} />
              </div>

              <div className="p-7 sm:p-9">
                <p className="text-sm text-faint">{t(ui.level[p.level], lang)}</p>
                <h2 id={`${p.id}-h`} className="mt-1 text-2xl font-semibold tracking-[-0.03em] sm:text-[1.8rem]">
                  {t(p.title, lang)}
                </h2>
                <p className="mt-3 max-w-2xl leading-relaxed text-muted">{t(p.outcome, lang)}</p>
                <p className="mt-3 text-sm text-faint">
                  <span className="text-muted">{t(ui.common.prerequisites, lang)}: </span>
                  {t(p.prerequisites, lang)}
                </p>

                <ol className="mt-7 divide-y divide-line border-y border-line">
                  {p.units.map((u, k) => {
                    const ready = u.status === "available";
                    const row = (
                      <>
                        <span className="w-6 text-sm text-faint tabular-nums">{k + 1}</span>
                        <span className={`flex-1 ${ready ? "font-medium text-ink" : "text-muted"}`}>{t(u.title, lang)}</span>
                        {ready ? (
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            {ar ? "متاح" : "Available"}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs text-faint">
                            <CircleDashed className="h-3.5 w-3.5" aria-hidden="true" />
                            {ar ? "قريبًا" : "Coming"}
                          </span>
                        )}
                      </>
                    );
                    return (
                      <li key={u.id}>
                        {u.lessonSlug ? (
                          <Link href={href(lang, `/learn/${u.lessonSlug}`)} className="flex items-center gap-4 py-3 transition-colors hover:bg-bg-2">
                            {row}
                          </Link>
                        ) : (
                          <div className="flex items-center gap-4 py-3">{row}</div>
                        )}
                      </li>
                    );
                  })}
                </ol>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      href={href(lang, `/academy/${p.slug}`)}
                      className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-opacity hover:opacity-90 ${
                        first ? "bg-accent text-accent-ink" : "border border-line text-ink"
                      }`}
                    >
                      {ar ? "افتح المسار" : "Open path"}
                      <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                    </Link>
                    {first?.lessonSlug && (
                      <Link href={href(lang, `/learn/${first.lessonSlug}`)} className="text-sm font-medium text-muted hover:text-ink">
                        {ar ? "أو ابدأ الدرس الأول" : "or start lesson 1"}
                      </Link>
                    )}
                  </div>
                  <PublishMeter done={published} total={p.units.length} label={t(ui.common.publishedLessons, lang)} />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
