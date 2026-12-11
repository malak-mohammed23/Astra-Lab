import type { Metadata } from "next";
import { LiveEmblem } from "@/components/LiveEmblem";
import Link from "next/link";
import { notFound } from "next/navigation";
import { missions } from "@/data/missions";
import { href, isLocale, t } from "@/lib/i18n";
import { ui } from "@/lib/ui";
import { DataKindBadge, Meta, PageHeader, StatusBadge } from "@/components/ui";
import { Emblem } from "@/components/Emblem";
import { IconArrow, IconClock, IconKey, IconLevel, IconMission, IconSpark } from "@/components/icons";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: isLocale(lang) ? t(ui.nav.missions, lang) : "Missions" };
}

export default async function Missions({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ar = lang === "ar";
  const stages = ar
    ? ["السؤال", "التوقّع", "الخطة", "التشغيل", "الأدلة", "التفسير", "الاستنتاج", "القيود", "التقرير"]
    : ["Question", "Predict", "Plan", "Run", "Evidence", "Interpret", "Conclude", "Limits", "Report"];

  return (
    <>
      <PageHeader
        icon={IconMission}
        eyebrow={t(ui.nav.missions, lang)}
        title={ar ? "مهام علمية موجّهة" : "Guided scientific missions"}
        lead={
          ar
            ? "كل مهمة تبدأ بسؤال حقيقي وتنتهي بتقرير يمكن لغيرك التحقّق منه."
            : "Every mission starts with a real question and ends with a report someone else could check."
        }
      />

      <p className="-mt-6 mb-14 max-w-2xl text-muted">
        {ar
          ? "كل مهمة تمرّ بالمراحل نفسها: تطرح سؤالًا وتتوقّع الجواب، ثم تخطّط وتشغّل وتسجّل الأدلة، ثم تفسّر وتستنتج وتذكر القيود — وتنتهي بتقرير."
          : "Every mission moves through the same stages: you ask a question and predict, then plan, run and record evidence, then interpret, conclude and name the limits — ending in a report."}
      </p>

      <div className="grid gap-8 lg:grid-cols-3">
        {missions.map((m) => {
          const open = m.status === "prototype";
          return (
            <article key={m.id} className={`group flex flex-col border ${open ? "rounded-2xl overflow-hidden border-accent/40 bg-surface/60" : "border-line bg-surface/25"}`}>
              <div className="relative grid h-44 place-items-center border-b border-line bg-bg-2">
                <LiveEmblem id={m.id} size={140} lang={lang} className={open ? "" : "opacity-70"} />
                {open && (
                  <span className="absolute end-5 top-4 inline-flex items-center gap-1.5 text-xs font-medium text-accent">
                    <IconSpark size={14} />
                    {ar ? "نموذج أولي" : "Prototype"}
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap gap-2">
                  <StatusBadge status={m.status} lang={lang} />
                  <DataKindBadge kind={m.dataKind} lang={lang} />
                </div>
                <h2 className="mt-4 font-display text-[1.9rem] leading-tight">{t(m.title, lang)}</h2>
                <p className="mt-3 leading-relaxed text-muted">{t(m.question, lang)}</p>
                <div className="mt-6 space-y-4 border-t border-line pt-5">
                  <Meta icon={IconLevel} label={t(ui.common.level, lang)}>
                    {t(ui.level[m.level], lang)}
                  </Meta>
                  <Meta icon={IconKey} label={t(ui.common.prerequisites, lang)}>
                    {t(m.prerequisites, lang)}
                  </Meta>
                  <Meta icon={IconClock} label={ar ? "الوقت المتوقع" : "Estimated time"}>
                    <span className="text-muted">{ar ? "يُحدَّد بعد تجربة مع المتعلّمين" : "Set after a learner pilot"}</span>
                  </Meta>
                </div>
                <div className="mt-auto pt-7">
                  <Link
                    href={href(lang, `/missions/${m.slug}`)}
                    className={`inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                      open ? "bg-accent text-accent-ink hover:opacity-90" : "border border-line-strong hover:border-accent hover:text-accent"
                    }`}
                  >
                    {open ? (ar ? "ابدأ المهمة" : "Start mission") : ar ? "خطة المهمة" : "Mission plan"}
                    <IconArrow size={16} />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
