import type { Metadata } from "next";
import { LiveEmblem } from "@/components/LiveEmblem";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { tools, type Tool } from "@/data/tools";
import { ACCESSED_ON } from "@/data/sources";
import { href, isLocale, t, type Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";
import { Meta, PageHeader, SectionHeading } from "@/components/ui";
import { Emblem } from "@/components/Emblem";
import { IconArrow, IconCheck, IconExternal, IconLevel, IconOrbit, IconTelescope, IconWarning, IconCompass, IconUser } from "@/components/icons";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: isLocale(lang) ? t(ui.nav.simulations, lang) : "Simulations" };
}

function NotModelled({ tool, lang }: { tool: Tool; lang: Locale }) {
  return (
    <p className="mt-3 text-xs leading-relaxed text-faint">
      {lang === "ar" ? "لا يحاكي: " : "Leaves out: "}
      {t(tool.notModelled, lang)}
    </p>
  );
}

export default async function Simulations({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ar = lang === "ar";
  const originals = tools.filter((x) => x.kind === "original");
  const external = tools.filter((x) => x.kind === "external");

  return (
    <>
      <PageHeader
        icon={IconOrbit}
        eyebrow={t(ui.nav.simulations, lang)}
        title={ar ? "المحاكيات والأدوات" : "Simulations & instruments"}
        lead={
          ar
            ? "نماذجنا الأصلية في جهة، والأدوات الخارجية الموثوقة في جهة أخرى. تُفتح الأدوات الخارجية لدى جهاتها الرسمية دائمًا."
            : "Our original models on one side, trusted external tools on the other. External tools always open at their official providers."
        }
      />

      <section aria-labelledby="orig-h">
        <SectionHeading id="orig-h" title={ar ? "نماذج ASTRA LAB الأصلية" : "Original ASTRA LAB models"} />
        <div className="grid gap-6 lg:grid-cols-2">
          {originals.map((tool, i) => {
            const shot = i === 0 ? "orbit-investigator" : "sky-explorer";
            return (
              <article key={tool.id} className="group overflow-hidden rounded-3xl border border-line bg-surface transition-shadow hover:shadow-card">
                <Link href={href(lang, tool.href)} className="block" tabIndex={-1} aria-hidden="true">
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-bg-2">
                    <Image src={`/screens/${shot}-light.png`} alt="" fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] dark:hidden" />
                    <Image src={`/screens/${shot}-dark.png`} alt="" fill sizes="(min-width: 1024px) 600px, 100vw" className="hidden object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] dark:block" />
                  </div>
                </Link>
                <div className="p-7">
                  <p className="text-sm text-faint">{t(tool.topic, lang)} · {t(ui.level[tool.level], lang)}</p>
                  <h3 className="mt-1 text-2xl font-semibold tracking-[-0.03em]">{t(tool.title, lang)}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{t(tool.useCase, lang)}</p>
                  <p className="mt-3 text-sm text-faint">
                    {ar ? "لا يحاكي: " : "Leaves out: "}
                    {t(tool.notModelled, lang)}
                  </p>
                  <Link
                    href={href(lang, tool.href)}
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-medium text-accent-ink transition-opacity hover:opacity-90"
                  >
                    {i === 0 ? (ar ? "افتح محقّق المدارات" : "Open the Orbit Investigator") : ar ? "افتح في الدرس" : "Open in the lesson"} <IconArrow size={15} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="ext-h" className="mt-24">
        <SectionHeading id="ext-h" title={ar ? "أدوات خارجية مختارة" : "Curated external tools"} />
        <p className="-mt-4 mb-8 max-w-3xl text-sm text-faint">
          {ar
            ? "هذه الجهات مصادر، وليست شركاء. لكل أداة شروطها وترخيصها. آخر تحقّق من القائمة:"
            : "These organizations are sources, not partners. Each tool has its own terms and license. List last checked:"}{" "}
          <span className="font-mono ltr">{ACCESSED_ON}</span>
        </p>
        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {external.map((tool) => (
            <article key={tool.id} className="flex flex-col bg-bg p-5">
              <p className="text-xs text-faint">{t(ui.level[tool.level], lang)}</p>
              <h3 className="mt-1 text-lg font-semibold tracking-tight">{t(tool.title, lang)}</h3>
              <p className="text-sm text-faint">
                {tool.provider} · {t(tool.topic, lang)}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{t(tool.useCase, lang)}</p>
              {tool.attribution && <p className="mt-3 text-xs text-faint">{t(tool.attribution, lang)}</p>}
              <NotModelled tool={tool} lang={lang} />
              <div className="mt-auto pt-4">
                <a
                  href={tool.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
                >
                  {ar ? "افتح لدى الجهة المزوّدة" : "Open at the provider"}
                  <IconExternal size={15} />
                  <span className="sr-only">{t(ui.common.opensExternal, lang)}</span>
                </a>
              </div>
            </article>
          ))}
          {/* Fills the last grid row (keeps the hairline grid whole) with the selection criteria. */}
          {external.length % 3 !== 0 && (
            <aside
              className={`hidden flex-col bg-bg-2 p-6 lg:flex ${external.length % 3 === 1 ? "lg:col-span-2" : ""}`}
              aria-labelledby="criteria-h"
            >
              <span className="grid h-11 w-11 place-items-center rounded-full border border-accent/50 text-accent">
                <IconCompass size={20} />
              </span>
              <h3 id="criteria-h" className="mt-5 font-display text-2xl">
                {ar ? "كيف نختار الأدوات" : "How tools are chosen"}
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-muted">
                {(ar
                  ? ["من الجهة الرسمية المزوّدة، لا من نسخة منقولة", "تعمل في المتصفحات الحالية (تُختبر قبل كل استخدام)", "ترخيصها وشروط استخدامها مسجّلة", "مستواها يناسب المسار المرتبط بها"]
                  : ["From the official provider, never a re-upload", "Works in current browsers (re-tested before use)", "License and terms are recorded", "Level matches the path it supports"]
                ).map((x) => (
                  <li key={x} className="flex gap-2.5">
                    <span className="mt-0.5 shrink-0 text-accent">
                      <IconCheck size={16} />
                    </span>
                    {x}
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      </section>
    </>
  );
}
