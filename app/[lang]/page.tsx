import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, BookOpen, Crosshair, PenLine, Telescope } from "lucide-react";
import { paths, publishedLessonCount } from "@/data/curriculum";
import { missions } from "@/data/missions";
import { tools } from "@/data/tools";
import { sourceById } from "@/data/sources";
import { href, isLocale, t } from "@/lib/i18n";
import { ui } from "@/lib/ui";
import { PublishMeter } from "@/components/ui";
import { HeroPhoto } from "@/components/HeroPhoto";
import { Scene } from "@/components/remotion/Scene";
import { Reveal } from "@/components/Reveal";
import { LiveEmblem } from "@/components/LiveEmblem";
import { ReportPreview } from "@/components/ReportPreview";

const loop = [
  { scene: "icon-learn" as const, Icon: BookOpen, title: { en: "Learn", ar: "تعلّم" }, text: { en: "A short lesson with one clear goal per section.", ar: "درس قصير، لكل قسم فيه هدف واضح." } },
  { scene: "icon-explore" as const, Icon: Telescope, title: { en: "Explore", ar: "استكشف" }, text: { en: "Try a model or a trusted tool — and see what it leaves out.", ar: "جرّب نموذجًا أو أداة موثوقة — واعرف ما الذي تُغفله." } },
  { scene: "icon-investigate" as const, Icon: Crosshair, title: { en: "Investigate", ar: "تحقّق" }, text: { en: "Predict, change one variable, record the evidence.", ar: "توقّع، غيّر متغيّرًا واحدًا، سجّل الأدلة." } },
  { scene: "icon-explain" as const, Icon: PenLine, title: { en: "Explain", ar: "فسّر" }, text: { en: "Write a conclusion the evidence supports — with its limits.", ar: "اكتب استنتاجًا يدعمه الدليل — مع حدوده." } },
];

/** Left-aligned editorial section heading: title on one side, a short lead on the other. */
function Heading({ title, lead, id, action }: { title: string; lead?: string; id: string; action?: React.ReactNode }) {
  return (
    <div className="mb-12 grid gap-4 border-t border-line pt-8 md:grid-cols-[1fr_1fr] md:items-end">
      <h2 id={id} className="text-3xl font-semibold tracking-[-0.035em] text-ink sm:text-[2.6rem] sm:leading-[1.1]">
        {title}
      </h2>
      <div className="flex flex-col gap-3 md:items-end md:text-end">
        {lead && <p className="max-w-md text-faint md:text-lg">{lead}</p>}
        {action}
      </div>
    </div>
  );
}

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ar = lang === "ar";
  const m1 = missions[0];
  const toolRows = tools.filter((x) => ["orbit-investigator", "sky-position-explorer", "stellarium", "phet-blackbody", "star-in-a-box"].includes(x.id));
  const reading = ["S01", "S17", "S02"].map(sourceById).filter((s): s is NonNullable<typeof s> => Boolean(s));
  const readingUse: Record<string, { en: string; ar: string }> = {
    S01: { en: "The textbook we check every lesson against — chapters 2–5 for the first paths.", ar: "الكتاب الذي نراجع عليه كل درس — الفصول 2–5 للمسارات الأولى." },
    S17: { en: "The planetarium you’ll use in Lesson 1 to find altitude and azimuth in the real sky.", ar: "برنامج القبة السماوية الذي ستستخدمه في الدرس الأول لإيجاد الارتفاع والسمت في السماء الحقيقية." },
    S02: { en: "The gravity and Kepler’s-law equations behind the Orbit Investigator.", ar: "معادلات الجاذبية وقوانين كبلر التي يقوم عليها محقّق المدارات." },
  };

  return (
    <>
      <HeroPhoto lang={lang} />

      {/* How it works */}
      <section aria-labelledby="how-h" className="py-16">
        <Heading
          id="how-h"
          title={ar ? "حلقة واحدة لكل موضوع" : "One loop for every topic"}
          lead={ar ? "تنتقل في كل موضوع من فهم الفكرة إلى الدفاع عنها بالدليل." : "Every topic takes you from understanding an idea to defending it with evidence."}
        />
        <div role="list" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {loop.map(({ scene, Icon, title, text }, i) => (
            <Reveal key={title.en} delay={i * 0.08}>
              <div role="listitem" className="h-full rounded-2xl border border-line bg-surface p-6">
                <span className="grid h-16 w-16 place-items-center overflow-hidden rounded-2xl bg-surface-2">
                  <Scene id={scene} className="h-14 w-14" fallback={<Icon className="h-6 w-6" aria-hidden="true" />} />
                </span>
                <h3 className="mt-6 text-lg font-semibold tracking-tight">{t(title, lang)}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-faint">{t(text, lang)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Paths */}
      <section aria-labelledby="paths-h" className="py-16">
        <Heading
          id="paths-h"
          title={ar ? "ثلاثة مسارات تعلّم" : "Three learning paths"}
          lead={ar ? "ابدأ من الأساسيات أو اختر المستوى الذي يناسبك." : "Start with the foundations, or jump to the level that fits you."}
          action={
            <Link href={href(lang, "/academy")} className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:underline">
              {ar ? "كل المسارات" : "All paths"} <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
            </Link>
          }
        />
        <div className="grid gap-5 md:grid-cols-3">
          {paths.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08}>
              <Link
                href={href(lang, `/academy/${p.slug}`)}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-all hover:-translate-y-0.5 hover:shadow-card"
              >
                <div className="grid place-items-center bg-bg-2 py-5">
                  <LiveEmblem id={p.id} size={140} lang={lang} />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-sm text-faint">{t(ui.level[p.level], lang)}</p>
                  <h3 className="mt-1 text-xl font-semibold tracking-tight">{t(p.title, lang)}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-faint">{t(p.short, lang)}</p>
                  <div className="mt-6 flex items-center justify-between">
                    <PublishMeter done={publishedLessonCount(p)} total={p.units.length} label={t(ui.common.publishedLessons, lang)} />
                    <ArrowRight className="h-4 w-4 text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-ink rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" aria-hidden="true" />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured mission: what you actually produce */}
      <section aria-labelledby="feat-h" className="py-16">
        <Reveal>
          <div className="grid overflow-hidden rounded-3xl border border-line bg-surface lg:grid-cols-[1.1fr_1fr]">
            <div className="p-8 sm:p-12">
              <p className="text-sm text-faint">{ar ? "نموذج عامل — بانتظار المراجعة" : "Working model — review pending"}</p>
              <h2 id="feat-h" className="mt-2 text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">
                {t(m1.title, lang)}
              </h2>
              <p className="mt-4 text-muted md:text-lg">{t(m1.question, lang)}</p>
              <ol className="mt-8 space-y-4">
                {(ar
                  ? [
                      ["توقّع", "اختر الشكل الذي تتوقعه قبل أن ترى أي نتيجة."],
                      ["شغّل وسجّل", "غيّر السرعة، وشغّل النموذج الفيزيائي، وأضف كل تجربة إلى جدولك."],
                      ["اكتب", "يُبنى تقريرك من أدلتك، جاهزًا للطباعة."],
                    ]
                  : [
                      ["Predict", "Commit to a shape before you see any result."],
                      ["Run and record", "Change the speed, run the physics, log every run in your table."],
                      ["Write it up", "Your report builds itself from your evidence, ready to print."],
                    ]
                ).map(([h, d], i) => (
                  <li key={h} className="grid grid-cols-[2rem_1fr] gap-3">
                    <span className="font-mono text-sm text-faint ltr">{i + 1}.</span>
                    <span>
                      <span className="font-medium text-ink">{h}</span>
                      <span className="block text-sm text-faint">{d}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <Link
                href={href(lang, "/missions/orbit-investigator")}
                className="mt-10 inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-medium text-accent-ink transition-opacity hover:opacity-90"
              >
                {ar ? "ابدأ التحقيق" : "Start investigating"}
                <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid place-items-center border-t border-line bg-bg-2 px-8 py-14 lg:border-s lg:border-t-0">
              <ReportPreview lang={lang} />
            </div>
          </div>
        </Reveal>
      </section>

      {/* Tools */}
      <section aria-labelledby="tools-h" className="py-16">
        <Heading
          id="tools-h"
          title={ar ? "أدوات أصلية وأدوات موثوقة" : "Our models, and trusted tools"}
          lead={ar ? "نبني القليل ونختبره، ونحيلك إلى الأفضل لدى جهاته الرسمية." : "We build a few things and test them — and send you to the best tools at their official homes."}
        />
        <Reveal>
          <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
            {toolRows.map((tool) => {
              const internal = tool.kind === "original";
              const inner = (
                <>
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium">{t(tool.title, lang)}</span>
                    <span className="block truncate text-sm text-faint">{t(tool.useCase, lang)}</span>
                  </span>
                  <span className="hidden w-44 text-sm text-faint md:block">{t(tool.topic, lang)}</span>
                  <span className={`hidden w-28 text-sm sm:block ${internal ? "font-medium text-ink" : "text-faint"}`}>
                    {internal ? "ASTRA LAB" : tool.provider.split(",")[0]}
                  </span>
                  {internal ? (
                    <ArrowRight className="h-4 w-4 text-faint rtl:-scale-x-100" aria-hidden="true" />
                  ) : (
                    <ArrowUpRight className="h-4 w-4 text-faint rtl:-scale-x-100" aria-hidden="true" />
                  )}
                </>
              );
              const cls = "flex items-center gap-4 px-6 py-5 transition-colors hover:bg-bg-2";
              return (
                <li key={tool.id}>
                  {internal ? (
                    <Link href={href(lang, tool.href)} className={cls}>
                      {inner}
                    </Link>
                  ) : (
                    <a href={tool.href} target="_blank" rel="noopener noreferrer" className={cls}>
                      {inner}
                      <span className="sr-only">{t(ui.common.opensExternal, lang)}</span>
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </Reveal>
      </section>

      {/* Reading list — what the lessons are actually built on */}
      <section aria-labelledby="read-h" className="py-16">
        <Heading
          id="read-h"
          title={ar ? "ما نقرؤه ونعتمد عليه" : "What we read, and why"}
          lead={ar ? "كل درس مكتوب بكلماتنا، ومُراجَع على هذه المصادر." : "Every lesson is written in our own words and checked against these."}
          action={
            <Link href={href(lang, "/library")} className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:underline">
              {ar ? "المكتبة كاملة" : "The full library"} <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
            </Link>
          }
        />
        <div className="grid gap-5 md:grid-cols-3">
          {reading.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.08}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-shadow hover:shadow-card"
              >
                <span className="block text-lg font-semibold leading-snug tracking-tight text-ink" lang="en">
                  {s.title}
                </span>
                <span className="mt-1 block text-sm text-faint" lang="en">
                  {s.creator.split("—")[0].trim()}
                </span>
                <span className="mt-5 block flex-1 text-[0.95rem] leading-relaxed text-muted">{t(readingUse[s.id], lang)}</span>
                <span className="mt-6 flex items-center justify-between border-t border-line pt-4 text-xs text-faint">
                  <span>{s.type === "book" ? (ar ? "كتاب مفتوح" : "Open textbook") : ar ? "دليل برنامج" : "Software guide"}</span>
                  <ArrowUpRight className="h-4 w-4 transition-colors group-hover:text-ink rtl:-scale-x-100" aria-hidden="true" />
                </span>
                <span className="sr-only">{t(ui.common.opensExternal, lang)}</span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
