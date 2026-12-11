import type { Metadata } from "next";
import { LiveEmblem } from "@/components/LiveEmblem";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLesson, lessons, neighbours } from "@/content/lessons";
import { tools } from "@/data/tools";
import { getPath } from "@/data/curriculum";
import { glossary } from "@/data/glossary";
import { href, isLocale, locales, t } from "@/lib/i18n";
import { ui } from "@/lib/ui";
import { Breadcrumb, Callout, ExternalLink, Fwd, Meta, SourceList, StatusBadge } from "@/components/ui";
import { SkyExplorer } from "@/components/lesson/SkyExplorer";
import { Quiz } from "@/components/lesson/Quiz";
import { ObservationRecord } from "@/components/lesson/ObservationRecord";
import { Emblem } from "@/components/Emblem";
import {
  IconArrow,
  IconBulb,
  IconClock,
  IconCompass,
  IconGlossary,
  IconKey,
  IconLevel,
  IconTarget,
  IconTelescope,
  IconWarning,
} from "@/components/icons";

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.flatMap((lang) => lessons.map((l) => ({ lang, lesson: l.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; lesson: string }> }): Promise<Metadata> {
  const { lang, lesson } = await params;
  const l = getLesson(lesson);
  return { title: l && isLocale(lang) ? t(l.title, lang) : "Lesson" };
}

const letters = { en: "ABCDEFGHIJ", ar: "أبجدهوزحطي" };

function H2({ id, children, mark }: { id: string; children: React.ReactNode; mark?: string }) {
  return (
    <h2 id={id} className="mb-5 flex items-baseline gap-4 font-display text-[1.9rem] leading-tight">
      {mark && <span className="font-display text-xl text-accent">{mark}</span>}
      {children}
    </h2>
  );
}

export default async function LessonPage({ params }: { params: Promise<{ lang: string; lesson: string }> }) {
  const { lang, lesson: slug } = await params;
  if (!isLocale(lang)) notFound();
  const lesson = getLesson(slug);
  if (!lesson) notFound();
  const path = getPath(lesson.pathSlug)!;
  const ar = lang === "ar";
  const { prev, next } = neighbours(lesson);
  const lessonLabel = ar ? `الدرس ${lesson.number}` : `Lesson ${lesson.number}`;
  const exploreTools =
    lesson.explore.kind === "tools" ? lesson.explore.tools.map((id) => tools.find((x) => x.id === id)).filter((x) => x !== undefined) : [];
  const vocab = lesson.vocabulary.map((id) => glossary.find((g) => g.id === id)).filter(Boolean) as typeof glossary;

  const toc = [
    { id: "objectives", label: ar ? "الأهداف" : "Objectives" },
    ...lesson.sections.map((s) => ({ id: s.id, label: t(s.heading, lang) })),
    { id: "vocabulary", label: ar ? "المفردات" : "Vocabulary" },
    { id: "example", label: t(lesson.workedExample.heading, lang) },
    { id: "explore", label: ar ? "استكشف" : "Explore" },
    { id: "activity", label: t(lesson.activity.heading, lang) },
    { id: "misconceptions", label: ar ? "مفاهيم خاطئة" : "Misconceptions" },
    { id: "quiz", label: ar ? "اختبر فهمك" : "Check your understanding" },
    { id: "further", label: ar ? "للاستزادة" : "Further exploration" },
  ];

  return (
    <>
      <Breadcrumb
        lang={lang}
        items={[
          { label: ui.nav.academy, to: "/academy" },
          { label: path.title, to: `/academy/${path.slug}` },
          { label: lessonLabel },
        ]}
      />

      {/* Lesson masthead */}
      <header className="mb-14 grid items-end gap-10 border-b border-line pb-12 lg:grid-cols-[1fr_auto]">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-medium text-faint">{lessonLabel}</span>
            <StatusBadge status="available" lang={lang} />
          </div>
          <h1 className="mt-5 font-display text-[2.5rem] leading-[1.05] sm:text-[3.3rem]">{t(lesson.title, lang)}</h1>
          <div className="mt-9 grid gap-6 sm:grid-cols-3">
            <Meta icon={IconLevel} label={t(ui.common.level, lang)}>
              {t(lesson.level, lang)}
            </Meta>
            <Meta icon={IconClock} label={ar ? "المدة" : "Time"}>
              {t(lesson.duration, lang)}
              <span className="block text-xs text-faint">{t(ui.common.estimate, lang)}</span>
            </Meta>
            <Meta icon={IconKey} label={t(ui.common.prerequisites, lang)}>
              {t(lesson.prerequisites, lang)}
            </Meta>
          </div>
        </div>
        <LiveEmblem id={path.id} size={170} lang={lang} className="hidden lg:block" />
      </header>

      <div className="lg:grid lg:grid-cols-[1fr_230px] lg:gap-16">
        <article className="min-w-0 max-w-3xl">
          <Callout tone="warn" title={ar ? "حالة المحتوى" : "Content status"}>
            {t(lesson.reviewNote, lang)}
          </Callout>

          <section id="objectives" aria-labelledby="obj-h" className="mt-14 scroll-mt-24">
            <H2 id="obj-h">{ar ? "أهداف التعلّم" : "Learning objectives"}</H2>
            <p className="text-muted">{ar ? "في نهاية الدرس ستتمكّن من:" : "By the end of this lesson you can:"}</p>
            <ol className="mt-5 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              {lesson.objectives.map((o, i) => (
                <li key={o.en} className="flex gap-3 bg-bg p-4">
                  <span className="mt-0.5 shrink-0 text-accent">
                    <IconTarget size={18} />
                  </span>
                  <span>
                    <span className="eyebrow block ltr">{String(i + 1).padStart(2, "0")}</span>
                    {t(o, lang)}
                  </span>
                </li>
              ))}
            </ol>
          </section>

          {lesson.sections.map((s, i) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="prose-astra mt-16 scroll-mt-24">
              <H2 id={`${s.id}-h`} mark={`${letters[lang][i]}.`}>
                {t(s.heading, lang)}
              </H2>
              {s.body.map((p, k) => (
                <p key={p.en} className={`text-[1.06rem] leading-[1.85] ${i === 0 && k === 0 ? "dropcap" : ""}`}>
                  {t(p, lang)}
                </p>
              ))}
            </section>
          ))}

          <section id="vocabulary" aria-labelledby="voc-h" className="mt-16 scroll-mt-24">
            <H2 id="voc-h">{ar ? "المفردات" : "Vocabulary"}</H2>
            <dl className="divide-y divide-line border-y border-line">
              {vocab.map((v) => (
                <div key={v.id} className="grid gap-1 py-4 sm:grid-cols-[200px_1fr] sm:gap-6">
                  <dt>
                    <span className="font-display text-lg">{t(v.term, lang)}</span>
                    <span lang={ar ? "en" : "ar"} className="block text-sm text-faint">
                      {ar ? v.term.en : v.term.ar}
                    </span>
                  </dt>
                  <dd className="text-sm leading-relaxed text-muted">{t(v.definition, lang)}</dd>
                </div>
              ))}
            </dl>
            <Link href={href(lang, "/glossary")} className="mt-4 inline-flex items-center gap-2 text-sm text-accent hover:underline">
              <IconGlossary size={17} /> {ar ? "المسرد الكامل" : "Full glossary"}
            </Link>
          </section>

          <section id="example" aria-labelledby="ex-h" className="mt-16 scroll-mt-24">
            <div className="rounded-2xl overflow-hidden border border-accent/30 bg-surface/50 p-7">
              <p className="eyebrow flex items-center gap-2 text-accent">
                <IconBulb size={16} /> {ar ? "مثال" : "Example"}
              </p>
              <h2 id="ex-h" className="mt-2 font-display text-[1.9rem]">
                {t(lesson.workedExample.heading, lang)}
              </h2>
              <ol className="mt-6 space-y-4">
                {lesson.workedExample.body.map((p, i) => (
                  <li key={p.en} className="flex gap-4">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-accent/50 font-mono text-xs text-accent ltr">{i + 1}</span>
                    <span className="leading-relaxed">{t(p, lang)}</span>
                  </li>
                ))}
              </ol>
              {lesson.explore.kind === "sky-explorer" && (
                <a href="#explorer" className="mt-6 inline-flex items-center gap-2 text-sm text-accent hover:underline">
                  <IconCompass size={17} /> {ar ? "جرّب هذا المثال في المستكشف" : "Try it in the explorer"}
                </a>
              )}
            </div>
          </section>

          <section id="explore" aria-labelledby="explore-h" className="mt-16 scroll-mt-24">
            <H2 id="explore-h">{ar ? "استكشف" : "Explore"}</H2>
            {lesson.explore.kind === "sky-explorer" ? (
              <SkyExplorer lang={lang} />
            ) : (
              <>
                <p className="leading-relaxed text-muted">{t(lesson.explore.prompt, lang)}</p>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {exploreTools.map((tool) => (
                    <li key={tool.id} className="flex flex-col rounded-2xl border border-line bg-surface/40 p-5">
                      <span className="text-xs text-faint">{tool.provider}</span>
                      <span className="mt-1 font-display text-xl">{t(tool.title, lang)}</span>
                      <span className="mt-2 text-sm leading-relaxed text-muted">{t(tool.useCase, lang)}</span>
                      <span className="mt-3 text-xs leading-relaxed text-faint">{t(tool.notModelled, lang)}</span>
                      <span className="mt-auto pt-4 text-sm">
                        {tool.kind === "original" ? (
                          <Link href={href(lang, tool.href)} className="inline-flex items-center gap-1 font-medium text-accent hover:underline">
                            {ar ? "افتح الأداة" : "Open the tool"} <Fwd />
                          </Link>
                        ) : (
                          <ExternalLink url={tool.href} lang={lang}>
                            {ar ? "افتح الأداة" : "Open the tool"}
                          </ExternalLink>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>

          <section id="activity" aria-labelledby="act-h" className="mt-16 scroll-mt-24">
            <H2 id="act-h">{t(lesson.activity.heading, lang)}</H2>
            <p className="leading-relaxed text-muted">{t(lesson.activity.intro, lang)}</p>
            <ol className="mt-6 space-y-0 border-s border-line">
              {lesson.activity.steps.map((s, i) => (
                <li key={s.en} className="relative ps-8 pb-6 last:pb-0">
                  <span className="absolute -start-[13px] top-0 grid h-[26px] w-[26px] place-items-center rounded-full border border-line-strong bg-bg font-mono text-xs">
                    <span className="ltr">{i + 1}</span>
                  </span>
                  {t(s, lang)}
                </li>
              ))}
            </ol>
            {lesson.activity.link && (
              <p className="mt-6 flex items-center gap-2 text-sm">
                <IconTelescope size={17} className="text-accent" />
                <ExternalLink url={lesson.activity.link.href} lang={lang}>
                  {t(lesson.activity.link.label, lang)}
                </ExternalLink>
              </p>
            )}
            <div className="mt-8">
              <ObservationRecord fields={lesson.observationFields} lang={lang} />
            </div>
          </section>

          <section id="misconceptions" aria-labelledby="mis-h" className="mt-16 scroll-mt-24">
            <H2 id="mis-h">{ar ? "مفاهيم خاطئة شائعة" : "Common misconceptions"}</H2>
            <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              {lesson.misconceptions.map((m) => (
                <li key={m.en} className="flex gap-3 bg-bg p-5 text-sm leading-relaxed">
                  <span className="mt-0.5 shrink-0 text-warning">
                    <IconWarning size={18} />
                  </span>
                  {t(m, lang)}
                </li>
              ))}
            </ul>
          </section>

          <section id="quiz" aria-labelledby="quiz-h" className="mt-16 scroll-mt-24">
            <H2 id="quiz-h">{ar ? "اختبر فهمك" : "Check your understanding"}</H2>
            <p className="mb-6 text-muted">
              {ar ? "اختر إجابة ثم اضغط «تحقّق» لترى التفسير." : "Choose an answer, then press Check to see the explanation."}
            </p>
            <Quiz questions={lesson.quiz} lang={lang} />
          </section>

          <section id="further" aria-labelledby="fur-h" className="mt-16 scroll-mt-24">
            <H2 id="fur-h">{ar ? "للاستزادة" : "Further exploration"}</H2>
            <ul className="border-t border-line">
              {lesson.further.map((f) => (
                <li key={f.href} className="border-b border-line">
                  {f.external ? (
                    <span className="flex items-center gap-3 py-4">
                      <IconTelescope size={18} className="text-faint" />
                      <ExternalLink url={f.href} lang={lang}>
                        {t(f.label, lang)}
                      </ExternalLink>
                    </span>
                  ) : (
                    <Link href={href(lang, f.href)} className="flex items-center gap-3 py-4 text-accent hover:underline">
                      <IconArrow size={18} />
                      {t(f.label, lang)}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <SourceList ids={lesson.references} lang={lang} title={ar ? "المراجع" : "References"} />

          <nav aria-label={ar ? "التنقّل بين الدروس" : "Lesson navigation"} className="no-print mt-16 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
            {prev ? (
              <Link href={href(lang, `/learn/${prev.slug}`)} className="group rounded-2xl border border-line p-5 transition-colors hover:border-accent/50">
                <span className="text-sm text-faint">{ar ? "الدرس السابق" : "Previous lesson"}</span>
                <span className="mt-1 block font-display text-lg leading-snug group-hover:text-accent">{t(prev.title, lang)}</span>
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link href={href(lang, `/learn/${next.slug}`)} className="group rounded-2xl border border-line p-5 text-end transition-colors hover:border-accent/50">
                <span className="text-sm text-faint">{ar ? "الدرس التالي" : "Next lesson"}</span>
                <span className="mt-1 block font-display text-lg leading-snug group-hover:text-accent">{t(next.title, lang)}</span>
              </Link>
            )}
          </nav>
        </article>

        <aside className="no-print hidden lg:block">
          <nav aria-label={ar ? "محتويات الدرس" : "Lesson contents"} className="sticky top-28">
            <p className="eyebrow">{ar ? "في هذا الدرس" : "In this lesson"}</p>
            <ol className="mt-4 space-y-2 border-s border-line text-sm">
              {toc.map((x) => (
                <li key={x.id}>
                  <a href={`#${x.id}`} className="-ms-px block border-s border-transparent ps-4 text-muted transition-colors hover:border-accent hover:text-ink">
                    {x.label}
                  </a>
                </li>
              ))}
            </ol>
            <Link
              href={href(lang, next ? `/learn/${next.slug}` : "/missions/orbit-investigator")}
              className="mt-10 block rounded-xl border border-line p-4 text-sm transition-colors hover:border-accent/50"
            >
              <span className="eyebrow">{ar ? "بعد الدرس" : "Next up"}</span>
              <span className="mt-1 block font-display text-lg leading-snug">{next ? t(next.title, lang) : ar ? "محقّق المدارات" : "Orbit Investigator"}</span>
              <span className="mt-2 inline-flex items-center gap-1 text-accent">
                {t(ui.common.open, lang)} <Fwd />
              </span>
            </Link>
          </nav>
        </aside>
      </div>
    </>
  );
}
