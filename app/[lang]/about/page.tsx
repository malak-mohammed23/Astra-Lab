import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, t } from "@/lib/i18n";
import { ui } from "@/lib/ui";
import { Card, PageHeader } from "@/components/ui";
import { IconPending, IconShield, IconTelescope } from "@/components/icons";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: isLocale(lang) ? t(ui.nav.about, lang) : "About" };
}

export default async function About({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ar = lang === "ar";

  const principles = ar
    ? [
        ["المصدر أولًا", "لكل معلومة مصدر مذكور، ولكل مصدر تاريخ اطلاع وترخيص."],
        ["النموذج ليس رصدًا", "نَسِم كل مخرجات بأنها رصدية أو محاكاة أو اصطناعية، بشكل ظاهر دائمًا."],
        ["القيود بجانب الأداة", "نذكر افتراضات كل نموذج وحدوده بجانبه، لا في هامش بعيد."],
        ["لا ادّعاء قبل المراجعة", "لا نصف أي درس أو نموذج بأنه نهائي قبل مراجعته علميًا ولغويًا."],
        ["لغتان متكافئتان", "لا يُنشر محتوى قبل اكتمال نسختيه العربية والإنجليزية."],
        ["الخصوصية افتراضيًا", "لا حسابات ولا تتبّع ولا جمع لبيانات شخصية."],
      ]
    : [
        ["Source first", "Every fact has a cited source; every source has an access date and a license note."],
        ["A model is not an observation", "Every output is visibly labelled as observed, simulated or synthetic."],
        ["Limits next to the tool", "Each model’s assumptions and limits sit beside it, not in a distant footnote."],
        ["No claims before review", "No lesson or model is called final before science and language review."],
        ["Two equal languages", "Nothing is published until both the Arabic and English versions are complete."],
        ["Private by default", "No accounts, no tracking, no personal data collection."],
      ];

  const review = ar
    ? [
        ["المحتوى العلمي للدروس", "مراجع علمي مؤهّل في الفلك أو الفيزياء", "بانتظار المراجعة"],
        ["معادلات M001 وتنفيذها واختباراتها", "مراجع فيزياء مستقل", "الاختبارات الآلية ناجحة؛ المراجعة البشرية لم تُجرَ"],
        ["المصطلحات العربية واتجاه RTL", "مراجع لغوي ثنائي اللغة", "بانتظار المراجعة"],
        ["الحقوق والتراخيص", "مراجع تحريري", "بانتظار المراجعة"],
        ["إمكانية الوصول (WCAG 2.2 AA)", "مراجع إمكانية الوصول", "هدف التطوير؛ لم تُختبر يدويًا بعد"],
      ]
    : [
        ["Lesson science content", "Qualified astronomy/physics reviewer", "Awaiting review"],
        ["M001 equations, code and tests", "Independent physics reviewer", "Automated tests pass; human review not yet done"],
        ["Arabic terminology and RTL", "Bilingual language reviewer", "Awaiting review"],
        ["Rights and licenses", "Editorial reviewer", "Awaiting review"],
        ["Accessibility (WCAG 2.2 AA)", "Accessibility reviewer", "Development target; manual testing not yet done"],
      ];

  return (
    <>
      <PageHeader icon={IconTelescope}
        eyebrow={t(ui.nav.about, lang)}
        title={ar ? "عن ASTRA LAB ومنهجها" : "About ASTRA LAB and its method"}
        lead={
          ar
            ? "ASTRA LAB مشروع تعليمي مستقل يهدف إلى جعل علم الفلك والفيزياء الفلكية مفهومين وقابلين للتحقيق، بربط شروح موثوقة بأدوات تفاعلية وبيانات علمية حقيقية ومهام موجّهة مبنية على الدليل."
            : "ASTRA LAB is an independent educational project. It aims to make astronomy and astrophysics understandable and investigable by connecting reliable explanations with interactive tools, real scientific data and guided, evidence-based tasks."
        }
      />

      <section aria-labelledby="pr-h">
        <h2 id="pr-h" className="font-display text-2xl font-bold">
          {ar ? "مبادئنا" : "Our principles"}
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map(([h, p]) => (
            <Card key={h}>
              <h3 className="font-semibold">{h}</h3>
              <p className="mt-1 text-sm text-muted">{p}</p>
            </Card>
          ))}
        </div>
      </section>

      <section aria-labelledby="ind-h" className="mt-12">
        <h2 id="ind-h" className="font-display text-2xl font-bold">
          {ar ? "الاستقلالية" : "Independence"}
        </h2>
        <p className="mt-3 max-w-3xl text-muted">
          {ar
            ? "الجهات المذكورة في المنصة — مثل ناسا وOpenStax وPhET ومرصد لاس كومبريس وMAST — مصادر وجهات مزوّدة، وليست شركاء، ولا يُقصد أي تأييد منها. لا توجد شراكة رسمية مع أي جهة."
            : "Organizations named on this platform — such as NASA, OpenStax, PhET, Las Cumbres Observatory and MAST — are sources and providers, not partners, and no endorsement is implied. There is no formal partnership with any organization."}
        </p>
      </section>

      <section aria-labelledby="rv-h" className="mt-12">
        <h2 id="rv-h" className="font-display text-2xl font-bold">
          {ar ? "ما الذي يُراجَع، ومن يراجعه" : "What is reviewed, and by whom"}
        </h2>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead>
              <tr className="border-b border-line text-start text-faint">
                <th scope="col" className="py-2 pe-4 text-start">{ar ? "البند" : "Item"}</th>
                <th scope="col" className="py-2 pe-4 text-start">{ar ? "المراجع" : "Reviewer"}</th>
                <th scope="col" className="py-2 text-start">{t(ui.common.status, lang)}</th>
              </tr>
            </thead>
            <tbody>
              {review.map(([a, b, c]) => (
                <tr key={a} className="border-b border-line">
                  <td className="py-2.5 pe-4">{a}</td>
                  <td className="py-2.5 pe-4 text-muted">{b}</td>
                  <td className="py-2.5 text-muted"><span className="inline-flex items-center gap-1.5"><IconPending size={14} /> {c}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="cor-h" className="mt-12">
        <h2 id="cor-h" className="font-display text-2xl font-bold">
          {ar ? "سياسة التصحيح" : "Corrections policy"}
        </h2>
        <p className="mt-3 max-w-3xl text-muted">
          {ar
            ? "إذا وجدت خطأً علميًا أو لغويًا أو رابطًا معطّلًا، فسنصحّحه ونسجّل التصحيح وتاريخه. لم يُفعَّل بريد التواصل بعد في نسخة التطوير هذه؛ سيُضاف قبل النشر العام."
            : "If you find a scientific or language error or a broken link, we will fix it and log the correction with its date. A contact address is not yet configured in this development build; it will be added before public launch."}
        </p>
      </section>
    </>
  );
}
