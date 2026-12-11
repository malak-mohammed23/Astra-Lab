import type { Metadata } from "next";
import { LiveEmblem } from "@/components/LiveEmblem";
import { notFound } from "next/navigation";
import { getMission, missions, type Mission } from "@/data/missions";
import { isLocale, locales, t, type Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";
import { Breadcrumb, Callout, Card, DataKindBadge, SourceList, StatusBadge } from "@/components/ui";
import { OrbitInvestigator } from "@/components/orbit/OrbitInvestigator";
import { MODEL_VERSION } from "@/models/orbit/orbit";
import { Emblem } from "@/components/Emblem";
import { IconCheck, IconPending } from "@/components/icons";

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.flatMap((lang) => missions.map((m) => ({ lang, mission: m.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; mission: string }> }): Promise<Metadata> {
  const { lang, mission } = await params;
  const m = getMission(mission);
  return { title: m && isLocale(lang) ? `${m.id} ${t(m.title, lang)}` : "Mission" };
}

/** Validation gate (blueprint §7.1) — statuses reflect what has actually been run. */
const gate = [
  { en: "Circular baseline (f = 1)", ar: "خط الأساس الدائري (f = 1)", auto: true },
  { en: "Escape threshold (f = √2)", ar: "عتبة الإفلات (f = √2)", auto: true },
  { en: "Analytic conic & period comparison", ar: "المقارنة مع المقطع المخروطي والدورة التحليلية", auto: true },
  { en: "Timestep convergence (dt, dt/2, dt/4)", ar: "تقارب الخطوة الزمنية (dt وdt/2 وdt/4)", auto: true },
  { en: "Energy & angular-momentum conservation", ar: "حفظ الطاقة والزخم الزاوي", auto: true },
  { en: "Edge cases (invalid input, collision, runtime cap)", ar: "الحالات الحدّية (مدخلات غير صالحة، تصادم، حدّ زمن التشغيل)", auto: true },
  { en: "Independent review by a second physics reviewer", ar: "مراجعة مستقلة من مراجع فيزياء ثانٍ", auto: false },
];

function OrbitPage({ m, lang }: { m: Mission; lang: Locale }) {
  const ar = lang === "ar";
  return (
    <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_300px]">
      <div className="min-w-0">
        <OrbitInvestigator lang={lang} />
      </div>
      <aside className="space-y-5 xl:sticky xl:top-24 xl:self-start">
        <Callout tone="sim" title={ar ? "ما هذا النموذج" : "What this model is"}>
          <p>
            {ar
              ? "نموذج عددي تعليمي لمسألة الجسمين وفق نيوتن. مخرجاته محاكاة، وليست بيانات رصدية."
              : "An educational numerical model of Newton’s two-body problem. Its output is simulated, not observed data."}
          </p>
          <ul className="mt-3 list-disc space-y-1 ps-5">
            {m.limits.map((l) => (
              <li key={l.en}>{t(l, lang)}</li>
            ))}
          </ul>
        </Callout>

        <Card>
          <h2 className="font-display text-base font-semibold">{ar ? "بوابة التحقّق من النموذج" : "Model validation gate"}</h2>
          <p className="mt-1 font-mono text-xs text-faint ltr">model v{MODEL_VERSION} · tests/orbit.test.ts</p>
          <ul className="mt-3 space-y-2 text-sm">
            {gate.map((g) => (
              <li key={g.en} className="flex gap-2">
                <span className={`mt-0.5 shrink-0 ${g.auto ? "text-success" : "text-warning"}`}>
                  {g.auto ? <IconCheck size={16} /> : <IconPending size={16} />}
                </span>
                <span>
                  {ar ? g.ar : g.en}
                  <span className="block text-xs text-faint">
                    {g.auto
                      ? ar
                        ? "الاختبار الآلي ناجح — العتبات بانتظار اعتماد المراجع"
                        : "Automated test passes — thresholds await reviewer approval"
                      : ar
                        ? "لم تُجرَ بعد"
                        : "Not yet done"}
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted">
            {ar
              ? "لن نصف هذه الأداة بأنها «محاكاة علمية معتمدة» قبل اكتمال المراجعة المستقلة."
              : "We will not call this a “validated scientific simulation” until the independent review is complete."}
          </p>
        </Card>
      </aside>
    </div>
  );
}

function PlannedMission({ m, lang }: { m: Mission; lang: Locale }) {
  const ar = lang === "ar";
  const isM2 = m.id === "M002";
  const needs = isM2
    ? ar
      ? ["الجهة المزوّدة ومعرّف مجموعة البيانات", "طريقة اختيار العيّنة", "الأعمدة والوحدات (درجة الحرارة الفعّالة، اللمعان بالنسبة للشمس)", "شروط إعادة الاستخدام وتاريخ الاسترجاع", "التحيّزات والقيود المعروفة"]
      : ["Provider and dataset identifier", "Sample selection method", "Columns and units (effective temperature, luminosity relative to the Sun)", "Reuse conditions and retrieval date", "Known biases and limitations"]
    : ar
      ? ["معرّف الهدف (TIC) والقطاع", "اسم ملف المنتج ومعدّل الرصد", "النظام الزمني ووحدات التدفّق", "علامات الجودة والفجوات وأي معالجة مسبقة", "رابط السجل المباشر في الأرشيف وتاريخ الاسترجاع"]
      : ["Target identifier (TIC) and sector", "Product filename and cadence", "Time system and flux units", "Quality flags, gaps and any preprocessing", "Direct archive record link and retrieval date"];

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <h2 className="font-display text-xl font-semibold">{ar ? "لماذا لم تُفتح المهمة بعد؟" : "Why isn’t this mission open yet?"}</h2>
        <p className="mt-2 text-muted">
          {isM2
            ? ar
              ? "لا نعرض بيانات نجوم قبل توثيق مصدرها بالكامل. تُختار حاليًا عيّنة رصدية موثّقة، أو تُعدّ مجموعة تدريبية اصطناعية موسومة بوضوح بأنها ليست نجومًا حقيقية."
              : "We don’t show stellar data until its provenance is fully documented. A documented observed sample is being selected — or a clearly labelled synthetic teaching set that is never presented as real stars."
            : ar
              ? "يجب اختيار منحنى ضوء رسمي واحد من أرشيف MAST وتدقيقه قبل كتابة المهمة. لن نختار هدفًا أو نخمّن بيانات."
              : "One official TESS light curve from MAST must be selected and audited before the mission is written. We will not guess a target or its data."}
        </p>
        <h3 className="mt-5 font-semibold">{ar ? "ما يجب توثيقه قبل الفتح" : "What must be documented before opening"}</h3>
        <ul className="mt-2 space-y-1.5 text-sm text-muted">
          {needs.map((x) => (
            <li key={x} className="flex gap-2.5">
              <span className="mt-0.5 shrink-0 text-faint">
                <IconPending size={16} />
              </span>
              {x}
            </li>
          ))}
        </ul>
      </Card>
      <div className="space-y-5">
        <Callout tone="warn" title={ar ? "حدود التفسير" : "Limits of interpretation"}>
          <ul className="list-disc space-y-1 ps-5">
            {m.limits.map((l) => (
              <li key={l.en}>{t(l, lang)}</li>
            ))}
          </ul>
        </Callout>
        <Card>
          <h2 className="font-display text-lg font-semibold">{ar ? "استعد الآن" : "Prepare now"}</h2>
          <p className="mt-2 text-sm text-muted">
            {isM2
              ? ar
                ? "جرّب أداة Star in a Box من مرصد لاس كومبريس لترى كيف يتحرّك نجم نموذجي على مخطط H–R، واقرأ دليل «قراءة رسم بياني علمي»."
                : "Try Las Cumbres Observatory’s Star in a Box to see how a model star moves on an H–R diagram, and read the “Reading a scientific graph” guide."
              : ar
                ? "اقرأ دليلَي «عدم اليقين وجودة البيانات» و«النموذج مقابل الرصد»، وتعرّف على مقدمة TESS وLightkurve من ناسا."
                : "Read the “Uncertainty and data quality” and “Model vs observation” guides, and look at NASA’s TESS / Lightkurve introduction."}
          </p>
        </Card>
      </div>
    </div>
  );
}

export default async function MissionPage({ params }: { params: Promise<{ lang: string; mission: string }> }) {
  const { lang, mission } = await params;
  if (!isLocale(lang)) notFound();
  const m = getMission(mission);
  if (!m) notFound();

  const sources = m.id === "M001" ? ["S02", "S01"] : m.id === "M002" ? ["S12", "S01"] : ["S18", "S19", "S20"];

  return (
    <>
      <Breadcrumb lang={lang} items={[{ label: ui.nav.missions, to: "/missions" }, { label: `${m.id} ${t(m.title, lang)}` }]} />
      <header className="mb-12 grid items-center gap-8 md:grid-cols-[1fr_auto]">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={m.status} lang={lang} />
            <DataKindBadge kind={m.dataKind} lang={lang} />
          </div>
          <h1 className="mt-5 font-display text-[2.6rem] leading-[1.05] sm:text-[3.4rem]">{t(m.title, lang)}</h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">{t(m.question, lang)}</p>
        </div>
        <LiveEmblem id={m.id} size={150} lang={lang} className="hidden md:block" />
      </header>

      {m.id === "M001" ? <OrbitPage m={m} lang={lang} /> : <PlannedMission m={m} lang={lang} />}

      <SourceList ids={sources} lang={lang} />
    </>
  );
}
