import type { Metadata } from "next";
import { LiveEmblem } from "@/components/LiveEmblem";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPath, paths } from "@/data/curriculum";
import { missionById } from "@/data/missions";
import { toolById } from "@/data/tools";
import { href, isLocale, locales, t } from "@/lib/i18n";
import { ui } from "@/lib/ui";
import { Breadcrumb, ButtonLink, Meta, PublishMeter, SectionHeading, SourceList, StatusBadge } from "@/components/ui";
import { Emblem, roman } from "@/components/Emblem";
import { IconArrow, IconExternal, IconKey, IconLevel, IconMission, IconOrbit, IconTarget, IconTelescope } from "@/components/icons";

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.flatMap((lang) => paths.map((p) => ({ lang, path: p.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; path: string }> }): Promise<Metadata> {
  const { lang, path } = await params;
  const p = getPath(path);
  return { title: p && isLocale(lang) ? t(p.title, lang) : "Path" };
}

export default async function PathPage({ params }: { params: Promise<{ lang: string; path: string }> }) {
  const { lang, path } = await params;
  if (!isLocale(lang)) notFound();
  const p = getPath(path);
  if (!p) notFound();
  const ar = lang === "ar";
  const idx = paths.indexOf(p) + 1;
  const allSources = [...new Set(p.units.flatMap((u) => u.sources))];

  return (
    <>
      <Breadcrumb lang={lang} items={[{ label: ui.nav.academy, to: "/academy" }, { label: p.title }]} />

      <header className="mb-16 grid items-center gap-10 lg:grid-cols-[1fr_auto]">
        <div className="max-w-3xl">
          <p className="eyebrow">{t(ui.level[p.level], lang)}</p>
          <h1 className="mt-4 font-display text-[2.6rem] leading-[1.05] sm:text-[3.4rem]">{t(p.title, lang)}</h1>
          <p className="mt-6 text-lg leading-relaxed text-muted">{t(p.why, lang)}</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            <Meta icon={IconLevel} label={t(ui.common.level, lang)}>
              {t(ui.level[p.level], lang)}
            </Meta>
            <Meta icon={IconKey} label={t(ui.common.prerequisites, lang)}>
              {t(p.prerequisites, lang)}
            </Meta>
            <Meta icon={IconTarget} label={t(ui.common.outcomes, lang)}>
              {t(p.outcome, lang)}
            </Meta>
          </div>
        </div>
        <div className="hidden lg:block">
          <LiveEmblem id={p.id} size={180} lang={lang} />
        </div>
      </header>

      <section aria-labelledby="units-h">
        <SectionHeading
          id="units-h"
          title={ar ? "تسلسل الوحدات" : "Unit sequence"}
          action={<PublishMeter done={p.units.filter((u) => u.status === "available").length} total={p.units.length} label={t(ui.common.publishedLessons, lang)} />}
        />
        <ol className="relative">
          <span aria-hidden="true" className="absolute bottom-6 start-[19px] top-6 w-px bg-line" />
          {p.units.map((u, i) => {
            const ready = u.status === "available";
            return (
              <li key={u.id} className="relative grid grid-cols-[40px_1fr] gap-5 pb-10 last:pb-0">
                <span
                  className={`relative z-10 grid h-10 w-10 place-items-center rounded-full border font-mono text-sm ltr ${
                    ready ? "border-accent bg-accent text-accent-ink" : "border-line-strong bg-bg text-muted"
                  }`}
                >
                  {i + 1}
                </span>
                <div className={`border p-6 ${ready ? "rounded-2xl overflow-hidden border-accent/30 bg-surface/60" : "border-line bg-surface/30"}`}>
                  <div className="flex flex-wrap items-center gap-3">
                    <StatusBadge status={u.status} lang={lang} />
                  </div>
                  <h3 className="mt-3 font-display text-2xl">{t(u.title, lang)}</h3>
                  <p className="mt-2 text-sm text-faint">{t(u.topics, lang)}</p>
                  <p className="mt-4 flex gap-2.5 text-sm text-muted">
                    <span className="mt-0.5 shrink-0 text-accent">
                      <IconTarget size={16} />
                    </span>
                    {t(u.outcome, lang)}
                  </p>
                  {u.missions.length > 0 && (
                    <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
                      {u.missions.map((id) => {
                        const m = missionById(id);
                        return m ? (
                          <span key={id} className="inline-flex items-center gap-1.5">
                            <IconMission size={15} />
                            <span className="ltr">{m.id}</span> {t(m.title, lang)}
                          </span>
                        ) : null;
                      })}
                    </p>
                  )}
                  <div className="mt-5">
                    {u.lessonSlug ? (
                      <ButtonLink to={`/learn/${u.lessonSlug}`} lang={lang}>
                        {t(ui.common.startLesson, lang)}
                      </ButtonLink>
                    ) : (
                      <p className="text-sm text-faint">
                        {ar ? "قيد الكتابة باللغتين وفق قالب الدروس." : "Being written in both languages from the lesson template."}
                      </p>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <section aria-labelledby="rel-h" className="mt-20 grid gap-12 md:grid-cols-2">
        <div>
          <h2 id="rel-h" className="eyebrow mb-4">
            {t(ui.common.tools, lang)}
          </h2>
          <ul className="border-t border-line">
            {p.tools.map((id) => {
              const tool = toolById(id);
              if (!tool) return null;
              const internal = tool.kind === "original";
              const content = (
                <>
                  <span className={internal ? "text-accent" : "text-faint"}>{internal ? <IconOrbit size={18} /> : <IconTelescope size={18} />}</span>
                  <span className="flex-1">{t(tool.title, lang)}</span>
                  <span className="text-accent">{internal ? <IconArrow size={16} /> : <IconExternal size={16} />}</span>
                </>
              );
              return (
                <li key={id} className="border-b border-line">
                  {internal ? (
                    <Link href={href(lang, tool.href)} className="flex items-center gap-3 py-3 hover:text-accent">
                      {content}
                    </Link>
                  ) : (
                    <a href={tool.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 py-3 hover:text-accent">
                      {content}
                      <span className="sr-only">{t(ui.common.opensExternal, lang)}</span>
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
        <div>
          <h2 className="eyebrow mb-4">{t(ui.common.relatedMissions, lang)}</h2>
          <ul className="space-y-4">
            {p.missions.map((id) => {
              const m = missionById(id);
              if (!m) return null;
              return (
                <li key={id}>
                  <Link href={href(lang, `/missions/${m.slug}`)} className="group flex gap-5 border border-line p-5 transition-colors hover:border-accent/50">
                    <Emblem id={m.id} size={64} className="shrink-0" />
                    <span>
                      <span className="block font-display text-xl group-hover:text-accent">{t(m.title, lang)}</span>
                      <span className="mt-1 block text-sm text-muted">{t(m.question, lang)}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <SourceList ids={allSources} lang={lang} />
    </>
  );
}
