import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { glossary } from "@/data/glossary";
import { isLocale, t } from "@/lib/i18n";
import { ui } from "@/lib/ui";
import { PageHeader } from "@/components/ui";
import { IconGlossary } from "@/components/icons";
import { GlossarySearch } from "@/components/GlossarySearch";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: isLocale(lang) ? t(ui.nav.glossary, lang) : "Glossary" };
}

export default async function Glossary({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ar = lang === "ar";
  return (
    <>
      <PageHeader icon={IconGlossary}
        eyebrow={t(ui.nav.glossary, lang)}
        title={ar ? "المسرد ثنائي اللغة" : "Bilingual glossary"}
        lead={
          ar
            ? "مصطلح واحد ثابت لكل مفهوم، يُستخدم بالصيغة نفسها في الدروس وأدوات التحكم وتعليقات الاختبارات. كل المصطلحات مسودات بانتظار مراجعة لغوية."
            : "One consistent term per concept, used the same way in lessons, tool controls and quiz feedback. All terms are drafts awaiting language review."
        }
      />
      <GlossarySearch terms={glossary} lang={lang} />
    </>
  );
}
