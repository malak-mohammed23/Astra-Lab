import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { founder, languages, leadership, programs, projects, recognition, skills, volunteering, type Entry } from "@/data/founder";
import { href, isLocale, t, type L, type Locale } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return { title: t(founder.name, lang), description: t(founder.role, lang) };
}

/** Three featured projects, each with one real figure from her record. */
const featured: { title: L; kind: L; figure: string; figureLabel: L; text: L; link?: string }[] = [
  {
    kind: { en: "Renewable energy · Hardware", ar: "طاقة متجددة · عتاد" },
    title: { en: "SAVOX wind turbine", ar: "توربين الرياح SAVOX" },
    figure: "≈ 1.97 W",
    figureLabel: { en: "average power in the documented test", ar: "متوسط القدرة في الاختبار الموثّق" },
    text: {
      en: "A modified Savonius turbine built with recycled-plastic blades. Malak led the electrical systems: generator integration, load tests and uncertainty analysis. Smart Innovation Competition 2026 finalist.",
      ar: "توربين سافونيوس معدّل بشفرات من بلاستيك معاد تدويره. قادت ملك الأنظمة الكهربائية: دمج المولّد واختبارات الحِمل وتحليل عدم اليقين. متأهّلة لنهائي مسابقة الابتكار الذكي 2026.",
    },
  },
  {
    kind: { en: "Data science · GCI World 2026", ar: "علم البيانات · GCI World 2026" },
    title: { en: "The Right Moment", ar: "اللحظة المناسبة" },
    figure: "0.70",
    figureLabel: { en: "ROC-AUC on 100,000 customer records", ar: "ROC-AUC على 100,000 سجل عملاء" },
    text: {
      en: "A churn-prediction model (LightGBM, 5-fold cross-validation) and three targeted retention strategies, with a designed A/B pilot. Completed final project of GCI World 2026.",
      ar: "نموذج للتنبؤ بتسرّب العملاء (LightGBM مع تحقق متقاطع خماسي) وثلاث استراتيجيات استبقاء موجّهة مع تصميم تجربة A/B. المشروع النهائي المكتمل لبرنامج GCI World 2026.",
    },
  },
  {
    kind: { en: "Astronomy education · Ongoing", ar: "تعليم الفلك · مستمر" },
    title: { en: "ASTRA LAB", ar: "ASTRA LAB" },
    figure: "14 / 14",
    figureLabel: { en: "physics validation tests passing", ar: "اختبار تحقّق فيزيائي ناجح" },
    text: {
      en: "This platform: bilingual lessons, an educational Newtonian orbit model and guided missions that end in a written report.",
      ar: "هذه المنصة: دروس ثنائية اللغة، ونموذج مداري نيوتني تعليمي، ومهام موجّهة تنتهي بتقرير مكتوب.",
    },
    link: "/missions/orbit-investigator",
  },
];

function Section({ id, title, lead, children }: { id: string; title: string; lead?: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-32 pt-20">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
        <h2 id={`${id}-h`} className="text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-[1.75rem]">
          {title}
        </h2>
        {lead && <p className="max-w-md text-sm text-faint">{lead}</p>}
      </div>
      {children}
    </section>
  );
}

function Rows({ items, lang }: { items: Entry[]; lang: Locale }) {
  return (
    <ul className="divide-y divide-line">
      {items.map((e) => (
        <li key={e.title.en} className="grid gap-x-8 gap-y-1 py-5 first:pt-0 md:grid-cols-[6.5rem_1fr]">
          <p className="text-sm tabular-nums text-faint ltr">{e.when || "—"}</p>
          <div>
            <h3 className="font-semibold leading-snug text-ink">{t(e.title, lang)}</h3>
            <p className="mt-0.5 text-sm font-medium text-muted">{t(e.status, lang)}</p>
            <p className="mt-2 max-w-3xl text-[0.95rem] leading-relaxed text-faint">{t(e.text, lang)}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

function Compact({ items, lang }: { items: Entry[]; lang: Locale }) {
  return (
    <ul className="divide-y divide-line">
      {items.map((e) => (
        <li key={e.title.en} className="flex items-baseline justify-between gap-4 py-4 first:pt-0">
          <div>
            <h3 className="font-medium leading-snug text-ink">{t(e.title, lang)}</h3>
            <p className="mt-0.5 text-sm text-faint">{t(e.status, lang)}</p>
          </div>
          {e.when && <p className="shrink-0 text-sm tabular-nums text-faint ltr">{e.when}</p>}
        </li>
      ))}
    </ul>
  );
}

export default async function Founder({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ar = lang === "ar";
  const tr = (en: string, a: string) => (ar ? a : en);

  const otherProjects = projects.filter((p) => !/SAVOX|Right Moment|ASTRA LAB/.test(p.title.en));
  const facts: [string, string][] = [
    [tr("School", "المدرسة"), tr("STEM Ismailia School, Egypt", "مدرسة STEM الإسماعيلية، مصر")],
    [tr("Class of", "دفعة"), "2028"],
    [tr("Heading toward", "تتجه نحو"), tr("Aerospace engineering", "هندسة الطيران والفضاء")],
    [tr("Leads", "تقود"), tr("STEM Astronomy Club (founder)", "نادي الفلك بمدرسة STEM (المؤسِّسة)")],
    [tr("Languages", "اللغات"), languages.map((l) => t(l.lang, lang)).join(ar ? "، " : ", ")],
    [tr("Building now", "تبني الآن"), "ASTRA LAB · ASTRA HAVEN"],
  ];
  const nav = [
    ["work", tr("Work", "الأعمال")],
    ["recognition", tr("Recognition", "التقدير")],
    ["leadership", tr("Leadership", "القيادة")],
    ["programmes", tr("Programmes", "البرامج")],
    ["skills", tr("Skills", "المهارات")],
  ];

  return (
    <>
      {/* ───────── Profile ───────── */}
      <section className="grid gap-12 pt-2 lg:grid-cols-[1fr_380px] lg:gap-20">
        <div>
          <p className="text-sm font-medium text-faint">{tr("About the founder", "عن المؤسِّسة")}</p>
          <h1 className="mt-3 text-[3rem] font-semibold leading-none tracking-[-0.045em] text-ink sm:text-[4.5rem]">{t(founder.name, lang)}</h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted sm:text-[1.35rem]">
            {tr(
              "A STEM student from Ismailia who learns by building — wind turbines, sensor systems, data models and now an astronomy lab for other students.",
              "طالبة STEM من الإسماعيلية تتعلّم بالبناء — توربينات رياح، وأنظمة حساسات، ونماذج بيانات، والآن مختبر فلك لزملائها الطلاب.",
            )}
          </p>

          <dl className="mt-10 grid max-w-2xl grid-cols-1 border-t border-line sm:grid-cols-2">
            {facts.map(([k, v], i) => (
              <div key={k} className={`border-b border-line py-3.5 ${i % 2 === 0 ? "sm:pe-6" : "sm:border-s sm:ps-6"}`}>
                <dt className="text-xs text-faint">{k}</dt>
                <dd className="mt-0.5 text-[0.95rem] font-medium text-ink">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={founder.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-medium text-accent-ink transition-opacity hover:opacity-90"
            >
              {tr("GitHub profile", "حسابها على GitHub")}
              <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
              <span className="sr-only">{tr("(opens in a new tab)", "(يفتح في تبويب جديد)")}</span>
            </a>
            <Link
              href={href(lang, "/about")}
              className="inline-flex items-center gap-2 rounded-xl border border-line px-5 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-bg-2 hover:text-ink"
            >
              {tr("How ASTRA LAB works", "منهج ASTRA LAB")}
              <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <figure className="mx-auto w-full max-w-[380px] lg:mx-0">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-white shadow-card ring-1 ring-line">
            {/* Loaded live from GitHub, so it always shows her current profile photo. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${founder.github}.png?size=600`}
              alt={tr("Portrait of Malak Mohamed", "صورة ملك محمد")}
              width={600}
              height={600}
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover object-[50%_30%]"
            />
          </div>
          <figcaption className="mt-3 flex items-center justify-between text-xs text-faint">
            <span>{tr("Founder, ASTRA LAB", "مؤسِّسة ASTRA LAB")}</span>
            <span className="ltr">@malak-mohammed23</span>
          </figcaption>
        </figure>
      </section>

      {/* ───────── Story ───────── */}
      <section className="mt-20 grid gap-10 border-t border-line pt-10 lg:grid-cols-[1fr_380px] lg:gap-20">
        <div className="max-w-2xl space-y-5 text-[1.05rem] leading-[1.8] text-muted">
          {founder.bio.map((p) => (
            <p key={p.en}>{t(p, lang)}</p>
          ))}
        </div>
        <div>
          <p className="text-xs text-faint">{tr("Interests", "الاهتمامات")}</p>
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {founder.focus.map((f) => (
              <li key={f.en} className="py-2.5 text-[0.95rem] text-ink">
                {t(f, lang)}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────── In-page navigation (sticks under the header) ───────── */}
      <nav
        aria-label={tr("On this page", "في هذه الصفحة")}
        className="sticky top-16 z-30 -mx-5 mt-16 border-y border-line bg-bg/90 px-5 backdrop-blur-md sm:-mx-8 sm:px-8"
      >
        <ul className="flex gap-1 overflow-x-auto py-2 text-sm">
          {nav.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className="block whitespace-nowrap rounded-md px-3 py-1.5 font-medium text-faint transition-colors hover:bg-surface-2 hover:text-ink">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* ───────── Work ───────── */}
      <Section
        id="work"
        title={tr("Selected work", "أعمال مختارة")}
        lead={tr("Each project is described with its real status — finished, prototype or in progress.", "يُوصف كل مشروع بحالته الحقيقية — مكتمل، أو نموذج أولي، أو قيد التنفيذ.")}
      >
        <div className="grid gap-5 lg:grid-cols-3">
          {featured.map((f) => {
            const body = (
              <>
                <p className="text-xs font-medium text-faint">{t(f.kind, lang)}</p>
                <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-ink">{t(f.title, lang)}</h3>
                <div className="mt-6 border-y border-line py-5">
                  <p className="text-[2.6rem] font-semibold leading-none tracking-[-0.04em] text-ink ltr">{f.figure}</p>
                  <p className="mt-2 text-sm text-faint">{t(f.figureLabel, lang)}</p>
                </div>
                <p className="mt-5 flex-1 text-[0.95rem] leading-relaxed text-muted">{t(f.text, lang)}</p>
                {f.link && (
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink">
                    {tr("Try it", "جرّبه")} <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                  </span>
                )}
              </>
            );
            const cls = "flex h-full flex-col rounded-3xl border border-line bg-surface p-7";
            return f.link ? (
              <Link key={f.title.en} href={href(lang, f.link)} className={`${cls} transition-shadow hover:shadow-card`}>
                {body}
              </Link>
            ) : (
              <article key={f.title.en} className={cls}>
                {body}
              </article>
            );
          })}
        </div>

        <h3 className="mb-5 mt-14 text-sm font-medium text-faint">{tr("More projects and research", "مشروعات وأبحاث أخرى")}</h3>
        <Rows items={otherProjects} lang={lang} />
      </Section>

      {/* ───────── Recognition ───────── */}
      <Section id="recognition" title={tr("Competitions and recognition", "مسابقات وتقدير")}>
        <ul className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2">
          {recognition.map((r) => (
            <li key={r.title.en} className="bg-surface p-6">
              <p className="text-sm font-semibold text-ink">{t(r.status, lang)}</p>
              <h3 className="mt-1 text-lg font-semibold leading-snug tracking-tight text-ink">{t(r.title, lang)}</h3>
              <p className="mt-2 text-sm text-faint">
                {t(r.text, lang)}
                {r.when && <span className="ltr"> · {r.when}</span>}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      {/* ───────── Leadership ───────── */}
      <Section id="leadership" title={tr("Leadership and community", "القيادة والمجتمع")}>
        <Rows items={leadership} lang={lang} />
      </Section>

      {/* ───────── Programmes & volunteering ───────── */}
      <Section id="programmes" title={tr("Programmes, training and volunteering", "البرامج والتدريب والتطوّع")}>
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h3 className="mb-4 text-sm font-medium text-faint">{tr("Programmes and courses", "البرامج والدورات")}</h3>
            <Compact items={programs} lang={lang} />
          </div>
          <div>
            <h3 className="mb-4 text-sm font-medium text-faint">{tr("Volunteering", "التطوّع")}</h3>
            <Compact items={volunteering} lang={lang} />
          </div>
        </div>
      </Section>

      {/* ───────── Skills ───────── */}
      <Section id="skills" title={tr("Skills and languages", "المهارات واللغات")}>
        <dl className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s) => (
            <div key={s.area.en} className="bg-surface p-6">
              <dt className="font-semibold text-ink">{t(s.area, lang)}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-faint">{t(s.items, lang)}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-sm text-muted">
          <span className="font-medium text-ink">{tr("Languages: ", "اللغات: ")}</span>
          {languages.map((l) => `${t(l.lang, lang)} — ${t(l.level, lang)}`).join(" · ")}
        </p>
      </Section>

      <p className="mt-20 border-t border-line pt-6 text-xs text-faint">
        {tr(
          "Compiled from Malak Mohamed’s achievements record (December 2026). Photo loaded live from her GitHub profile.",
          "مُعدّ من سجلّ إنجازات ملك محمد (ديسمبر 2026). الصورة تُحمَّل مباشرة من حسابها على GitHub.",
        )}
      </p>
    </>
  );
}
