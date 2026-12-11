import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { founder, languages, leadership, projects } from "@/data/founder";
import { href, isLocale, t } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return { title: t(founder.name, lang), description: t(founder.role, lang) };
}

export default async function Founder({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ar = lang === "ar";
  const tr = (en: string, a: string) => (ar ? a : en);

  const facts: [string, string][] = [
    [tr("School", "المدرسة"), tr("STEM Ismailia School, Egypt", "مدرسة STEM الإسماعيلية، مصر")],
    [tr("Class of", "دفعة"), "2028"],
    [tr("Heading toward", "تتجه نحو"), tr("Aerospace engineering", "هندسة الطيران والفضاء")],
    [tr("Leads", "تقود"), tr("STEM Astronomy Club (founder)", "نادي الفلك بمدرسة STEM (المؤسِّسة)")],
    [tr("Languages", "اللغات"), languages.map((l) => t(l.lang, lang)).join(ar ? "، " : ", ")],
    [tr("Building now", "تبني الآن"), "ASTRA LAB · ASTRA HAVEN"],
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
              "A STEM student from Ismailia who learns by building — and is now building an astronomy lab for other students.",
              "طالبة STEM من الإسماعيلية تتعلّم بالبناء — وتبني الآن مختبر فلك لزملائها الطلاب.",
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
            {founder.linkedin && (
              <a
                href={founder.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-line px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-bg-2"
              >
                LinkedIn
                <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                <span className="sr-only">{tr("(opens in a new tab)", "(يفتح في تبويب جديد)")}</span>
              </a>
            )}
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

      {/* ───────── Astronomy & space ───────── */}
      <section aria-labelledby="space-h" className="pt-20">
        <div className="mb-8 border-b border-line pb-4">
          <h2 id="space-h" className="text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-[1.75rem]">
            {tr("Astronomy and space", "الفلك والفضاء")}
          </h2>
        </div>
        <ul className="grid gap-5 lg:grid-cols-3">
          {[...leadership, ...projects].map((e) => (
            <li key={e.title.en} className="flex flex-col rounded-3xl border border-line bg-surface p-7">
              <p className="text-sm font-medium text-muted">{t(e.status, lang)}</p>
              <h3 className="mt-1.5 text-xl font-semibold leading-snug tracking-tight text-ink">{t(e.title, lang)}</h3>
              <p className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-faint">{t(e.text, lang)}</p>
              {e.when && <p className="mt-5 text-sm tabular-nums text-faint ltr">{e.when}</p>}
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-20 border-t border-line pt-6 text-xs text-faint">
        {tr(
          "Photo loaded live from her GitHub profile.",
          "الصورة تُحمَّل مباشرة من حسابها على GitHub.",
        )}
      </p>
    </>
  );
}
