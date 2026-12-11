import type { Metadata } from "next";
import type { ComponentType } from "react";
import { notFound } from "next/navigation";
import { guides } from "@/data/guides";
import { isLocale, t } from "@/lib/i18n";
import { ui } from "@/lib/ui";
import { PageHeader } from "@/components/ui";
import { IconBulb, IconChart, IconGuide, IconLink, IconLevel, IconObserved, IconPencil, IconWarning } from "@/components/icons";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: isLocale(lang) ? t(ui.nav.guides, lang) : "Guides" };
}

const guideIcon: Record<string, ComponentType<{ size?: number }>> = {
  "reading-graphs": IconChart,
  units: IconLevel,
  "model-vs-observation": IconObserved,
  uncertainty: IconWarning,
  "scientific-report": IconPencil,
  citing: IconLink,
};

export default async function Guides({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ar = lang === "ar";
  return (
    <>
      <PageHeader
        icon={IconGuide}
        eyebrow={t(ui.nav.guides, lang)}
        title={ar ? "أدوات التفكير العلمي" : "Tools for thinking like a scientist"}
        lead={
          ar
            ? "ست مهارات قصيرة تحتاجها في كل مسار ومهمة."
            : "Six short skills you’ll use in every path and mission."
        }
      />
      <nav aria-label={ar ? "الأدلة" : "Guides"} className="mb-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {guides.map((g, i) => {
          const Icon = guideIcon[g.id] ?? IconGuide;
          return (
            <a key={g.id} href={`#${g.id}`} className="group flex items-center gap-4 bg-bg p-5 transition-colors hover:bg-surface">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line-strong text-accent transition-colors group-hover:border-accent">
                <Icon size={20} />
              </span>
              <span>
                <span className="eyebrow block ltr">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-display text-lg leading-tight">{t(g.title, lang)}</span>
              </span>
            </a>
          );
        })}
      </nav>
      <div className="space-y-px">
        {guides.map((g, i) => {
          const Icon = guideIcon[g.id] ?? IconGuide;
          return (
            <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`} className="grid scroll-mt-24 gap-8 border-t border-line py-12 lg:grid-cols-[260px_1fr]">
              <div>
                <span className="text-accent">
                  <Icon size={36} />
                </span>
                <p className="eyebrow mt-4 ltr">{ar ? "دليل" : "Guide"} {String(i + 1).padStart(2, "0")}</p>
                <h2 id={`${g.id}-h`} className="mt-2 font-display text-[1.9rem] leading-tight">
                  {t(g.title, lang)}
                </h2>
                <p className="mt-3 text-muted">{t(g.summary, lang)}</p>
              </div>
              <div>
                <ol className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
                  {g.points.map((p, k) => (
                    <li key={p.en} className="flex gap-3 bg-bg p-5 text-[0.95rem] leading-relaxed">
                      <span className="font-mono text-xs text-accent ltr" style={{ paddingTop: "0.3em" }}>
                        {k + 1}
                      </span>
                      {t(p, lang)}
                    </li>
                  ))}
                </ol>
                <p className="mt-5 flex gap-3 border-s-2 border-accent bg-surface/40 px-5 py-4">
                  <span className="mt-0.5 shrink-0 text-accent">
                    <IconBulb size={18} />
                  </span>
                  <span>
                    <span className="font-medium">{ar ? "مثال: " : "Example: "}</span>
                    <span className="text-muted">{t(g.example, lang)}</span>
                  </span>
                </p>
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
