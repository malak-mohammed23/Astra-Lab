import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { sources } from "@/data/sources";
import { isLocale, t } from "@/lib/i18n";
import { ui } from "@/lib/ui";
import { Callout, PageHeader } from "@/components/ui";
import { IconLibrary } from "@/components/icons";
import { LibraryBrowser } from "@/components/LibraryBrowser";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: isLocale(lang) ? t(ui.nav.library, lang) : "Library" };
}

export default async function Library({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ar = lang === "ar";
  return (
    <>
      <PageHeader icon={IconLibrary}
        eyebrow={t(ui.nav.library, lang)}
        title={ar ? "مكتبة المصادر" : "Research Library"}
        lead={
          ar
            ? "كل مصدر تعتمد عليه المنصة، مع الغرض منه وترخيصه وتنبيهات استخدامه ومكان استخدامه."
            : "Every source the platform relies on — with its purpose, license, usage cautions and where it is used."
        }
      />
      <div className="mb-8">
        <Callout tone="warn" title={ar ? "وجود المصدر هنا لا يعني أنه رُوجع" : "Being listed is not the same as being reviewed"}>
          {ar
            ? "حالة المراجعة ظاهرة على كل بطاقة. لا تنسخ نصوص الكتب أو صورها أو أدواتها؛ اتّبع ترخيص كل مصدر واستخدم رابطه الرسمي."
            : "Each card shows its review status. Don’t copy text, images or tools from these sources; follow each license and use the official link."}
        </Callout>
      </div>
      <LibraryBrowser sources={sources} lang={lang} />
    </>
  );
}
