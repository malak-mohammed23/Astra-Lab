import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { href, type Locale } from "@/lib/i18n";
import earth from "@/public/images/earth-from-moon-lro.png";

/**
 * Home hero (split): headline on the page background, a real photograph beside it
 * in full colour with nothing drawn over it: Earth rising over the Moon (NASA LRO).
 */
export function HeroPhoto({ lang }: { lang: Locale }) {
  const ar = lang === "ar";
  const tr = (en: string, a: string) => (ar ? a : en);
  return (
    <section aria-labelledby="hero-h" className="grid items-center gap-10 pb-16 pt-6 lg:grid-cols-[1fr_1.15fr] lg:gap-14 lg:pt-10">
      <div>
        <p className="text-sm font-medium text-faint">
          {tr("Astronomy for high-school learners · English & العربية", "علم الفلك لطلاب المرحلة الثانوية · العربية و English")}
        </p>
        <h1 id="hero-h" className="mt-4 text-[2.5rem] font-semibold leading-[1.06] tracking-[-0.035em] text-ink sm:text-[3.3rem] lg:text-[3.6rem]">
          {tr("Don’t just read the universe.", "لا تكتفِ بقراءة الكون.")}
          <br />
          <span className="text-faint">{tr("Investigate it.", "تحقّق منه.")}</span>
        </h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
          {tr(
            "Short lessons, an educational Newtonian orbit model you can run, and missions that end with a report written from your own evidence.",
            "دروس قصيرة، ونموذج مداري نيوتني تعليمي تشغّله بنفسك، ومهام تنتهي بتقرير تكتبه من أدلتك أنت.",
          )}
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link
            href={href(lang, "/learn/observing-the-sky")}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-medium text-accent-ink transition-opacity hover:opacity-90"
          >
            {tr("Start the first lesson", "ابدأ الدرس الأول")}
            <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
          </Link>
          <Link
            href={href(lang, "/missions/orbit-investigator")}
            className="inline-flex items-center justify-center rounded-xl border border-line px-5 py-3 text-sm font-medium text-muted transition-colors hover:bg-bg-2 hover:text-ink"
          >
            {tr("Try the Orbit Investigator", "جرّب محقّق المدارات")}
          </Link>
        </div>
      </div>

      <figure>
        <div className="relative aspect-[5/4] overflow-hidden rounded-3xl bg-zinc-900 shadow-card">
          <Image
            src={earth}
            alt={tr(
              "Earth rising above the Moon’s horizon, photographed by NASA’s Lunar Reconnaissance Orbiter; Africa is visible on the blue planet above the grey lunar surface.",
              "الأرض تشرق فوق أفق القمر، كما صوّرها مسبار ناسا المداري الاستطلاعي للقمر؛ تظهر أفريقيا على الكوكب الأزرق فوق سطح القمر الرمادي.",
            )}
            priority
            placeholder="blur"
            sizes="(min-width: 1024px) 620px, 100vw"
            className="h-full w-full object-cover object-[50%_42%]"
          />
        </div>
        <figcaption className="mt-3 text-xs text-faint">
          {tr(
            "Earth rising over the Moon, seen by NASA’s Lunar Reconnaissance Orbiter. Image: NASA/Goddard/Arizona State University.",
            "الأرض تشرق فوق القمر، كما رآها مسبار ناسا المداري الاستطلاعي للقمر. الصورة: NASA/Goddard/جامعة ولاية أريزونا.",
          )}
        </figcaption>
      </figure>
    </section>
  );
}
