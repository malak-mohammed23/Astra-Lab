import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, t } from "@/lib/i18n";
import { ui } from "@/lib/ui";
import { Card, PageHeader } from "@/components/ui";
import { IconPending, IconShield, IconTelescope } from "@/components/icons";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: isLocale(lang) ? t(ui.nav.privacy, lang) : "Privacy" };
}

export default async function Privacy({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ar = lang === "ar";
  const rows = ar
    ? [
        ["الحسابات", "لا توجد. لا تسجيل دخول ولا ملفات تعريف للمتعلّمين."],
        ["التحليلات والتتبّع", "لا يوجد. لا ملفات تعريف ارتباط للتتبّع ولا أدوات تحليلات."],
        ["إجابات الاختبارات", "تبقى في الصفحة فقط، ولا تُرسل إلى أي مكان."],
        ["جدول أدلة المهمة وملاحظاتك", "تبقى في تبويب المتصفح فقط وتُمسح عند إعادة التحميل. احتفظ بها عبر CSV أو الطباعة."],
        ["سجل الملاحظة", "لا يُحفظ. اكتب المدينة أو المنطقة فقط، لا عنوانًا دقيقًا."],
        ["الروابط الخارجية", "تفتح مواقع جهات أخرى لها سياسات خصوصية خاصة بها."],
        ["تفضيل المظهر", "يُحفظ اختيارك للوضع الفاتح أو الداكن في هذا المتصفح فقط (مفتاح localStorage باسم «astra-theme»). لا يُرسل إلى أي مكان، وليس تتبّعًا."],
        ["صورة صفحة المؤسِّسة", "تُحمَّل مباشرة من GitHub، لذا يتصل متصفحك بخوادم GitHub عند فتح تلك الصفحة."],
      ]
    : [
        ["Accounts", "None. No sign-in and no learner profiles."],
        ["Analytics and tracking", "None. No tracking cookies and no analytics tools."],
        ["Quiz answers", "Stay on the page only; never sent anywhere."],
        ["Mission evidence table and notes", "Stay in your browser tab only and are cleared on reload. Keep them with CSV or Print."],
        ["Observation record", "Not stored. Write a city or area only — never a precise address."],
        ["External links", "Open other organizations’ sites, which have their own privacy policies."],
        ["Theme preference", "Your light/dark choice is saved in this browser only (localStorage key “astra-theme”). It is not sent anywhere and is not tracking."],
        ["Founder page photo", "Loaded directly from GitHub, so your browser contacts GitHub’s servers when you open that page."],
      ];
  return (
    <>
      <PageHeader icon={IconShield}
        eyebrow={t(ui.nav.privacy, lang)}
        title={ar ? "الخصوصية" : "Privacy"}
        lead={ar ? "باختصار: لا نجمع أي بيانات شخصية." : "In short: we don’t collect personal data."}
      />
      <Card>
        <dl className="divide-y divide-line">
          {rows.map(([k, v]) => (
            <div key={k} className="grid gap-1 py-3 sm:grid-cols-[220px_1fr]">
              <dt className="font-semibold">{k}</dt>
              <dd className="text-muted">{v}</dd>
            </div>
          ))}
        </dl>
      </Card>
      <p className="mt-6 max-w-3xl text-sm text-faint">
        {ar
          ? "قبل إضافة أي حسابات أو تحليلات أو مشاركات من المستخدمين، سنحدّد الحقول المجمّعة ومدة الاحتفاظ والوصول والحذف ومتطلبات أولياء الأمور، ونُجري مراجعة قانونية، ونحدّث هذه الصفحة."
          : "Before any accounts, analytics or user submissions are added, we will define the data fields, retention, access, deletion and guardian requirements, run a legal review, and update this page."}
      </p>
    </>
  );
}
