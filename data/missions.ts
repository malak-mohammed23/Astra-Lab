import type { L } from "@/lib/i18n";

export type MissionStatus = "prototype" | "datasetPending" | "targetPending";

export interface Mission {
  id: "M001" | "M002" | "M003";
  slug: string;
  title: L;
  question: L;
  level: "beginnerIntermediate" | "intermediate";
  concepts: L;
  dataKind: "simulated" | "observed";
  status: MissionStatus;
  prerequisites: L;
  limits: L[];
}

export const missions: Mission[] = [
  {
    id: "M001",
    slug: "orbit-investigator",
    title: { en: "Orbit Investigator", ar: "محقّق المدارات" },
    question: {
      en: "How does the initial sideways (tangential) speed change the path of a small body moving around a much larger mass?",
      ar: "كيف تغيّر السرعة الابتدائية الجانبية (المماسية) مسار جسم صغير يتحرك حول كتلة أكبر منه بكثير؟",
    },
    level: "beginnerIntermediate",
    concepts: {
      en: "Newtonian gravity · circular speed · escape speed · specific orbital energy · angular momentum",
      ar: "جاذبية نيوتن · السرعة الدائرية · سرعة الإفلات · الطاقة المدارية النوعية · الزخم الزاوي",
    },
    dataKind: "simulated",
    status: "prototype",
    prerequisites: {
      en: "Speed and direction; reading a line graph. Helpful: LP02 U01.",
      ar: "السرعة والاتجاه؛ قراءة رسم بياني خطي. مفيد: المسار الثاني، الوحدة الأولى.",
    },
    limits: [
      { en: "Newtonian gravity only — no General Relativity.", ar: "جاذبية نيوتن فقط — دون النسبية العامة." },
      {
        en: "No atmosphere, drag, thrust, radiation pressure, oblateness, tides or third bodies.",
        ar: "لا غلاف جوي ولا مقاومة ولا دفع ولا ضغط إشعاعي ولا تفلطح ولا مدّ ولا أجسام ثالثة.",
      },
      {
        en: "The central mass is fixed at the origin (test-particle approximation).",
        ar: "الكتلة المركزية ثابتة عند نقطة الأصل (تقريب الجسيم الاختباري).",
      },
      {
        en: "Model units are dimensionless — not kilometres, not seconds.",
        ar: "وحدات النموذج لابُعدية — ليست كيلومترات ولا ثوانيَ.",
      },
      {
        en: "Educational model — not a mission-design or navigation tool.",
        ar: "نموذج تعليمي — وليس أداة لتصميم المهام الفضائية أو الملاحة.",
      },
    ],
  },
  {
    id: "M002",
    slug: "stellar-detective",
    title: { en: "Stellar Detective", ar: "المحقّق النجمي" },
    question: {
      en: "What broad pattern appears when stellar effective temperature is plotted against luminosity on an H–R diagram?",
      ar: "ما النمط العام الذي يظهر عند رسم درجة الحرارة الفعّالة للنجوم مقابل لمعانها على مخطط H–R؟",
    },
    level: "intermediate",
    concepts: {
      en: "Effective temperature · luminosity · logarithmic scales · main sequence · selection effects",
      ar: "درجة الحرارة الفعّالة · اللمعان · المقاييس اللوغاريتمية · النسق الرئيسي · تأثيرات الاختيار",
    },
    dataKind: "observed",
    status: "datasetPending",
    prerequisites: {
      en: "LP02 U03–U05 (planned).",
      ar: "المسار الثاني، الوحدات 3–5 (مخطّطة).",
    },
    limits: [
      {
        en: "An H–R position alone does not give a star’s age.",
        ar: "موضع النجم على مخطط H–R وحده لا يحدّد عمره.",
      },
      {
        en: "The H–R diagram is not simply a plot of star size or age.",
        ar: "مخطط H–R ليس مجرد رسم لحجم النجم أو عمره.",
      },
      {
        en: "Sample selection shapes what the diagram shows.",
        ar: "طريقة اختيار العيّنة تؤثّر فيما يُظهره المخطط.",
      },
    ],
  },
  {
    id: "M003",
    slug: "exoplanet-hunter",
    title: { en: "Exoplanet Hunter", ar: "صائد الكواكب الخارجية" },
    question: {
      en: "Does one selected TESS light curve show a repeating dip in brightness that is consistent with a possible transit signal?",
      ar: "هل يُظهر منحنى ضوء واحد مختار من TESS انخفاضًا متكررًا في السطوع يتّسق مع إشارة عبور محتملة؟",
    },
    level: "intermediate",
    concepts: {
      en: "Light curves · flux · cadence · quality flags · transit geometry · alternative explanations",
      ar: "منحنيات الضوء · التدفّق · معدّل الرصد · علامات الجودة · هندسة العبور · التفسيرات البديلة",
    },
    dataKind: "observed",
    status: "targetPending",
    prerequisites: {
      en: "LP03 U01–U04 (planned).",
      ar: "المسار الثالث، الوحدات 1–4 (مخطّطة).",
    },
    limits: [
      {
        en: "A dip is not a planet confirmation. This is a data-interpretation task, not a discovery.",
        ar: "الانخفاض ليس تأكيدًا لوجود كوكب. هذه مهمة لتفسير البيانات، وليست اكتشافًا.",
      },
      {
        en: "Other causes: stellar variability, eclipsing binaries, instrumental effects, contamination.",
        ar: "أسباب أخرى ممكنة: تغيّر النجم نفسه، نجوم ثنائية كاسفة، تأثيرات الأجهزة، تداخل ضوء نجوم أخرى.",
      },
    ],
  },
];

export function getMission(slug: string): Mission | undefined {
  return missions.find((m) => m.slug === slug);
}

export const missionById = (id: string) => missions.find((m) => m.id === id);
