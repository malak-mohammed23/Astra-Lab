import type { L } from "./i18n";

/** Shared interface strings (navigation, labels, statuses). */
export const ui = {
  siteName: { en: "ASTRA LAB", ar: "ASTRA LAB" },
  tagline: { en: "Explore. Investigate. Understand.", ar: "استكشف. تحقّق. افهم." },
  skip: { en: "Skip to main content", ar: "انتقل إلى المحتوى الرئيسي" },
  menu: { en: "Menu", ar: "القائمة" },
  closeMenu: { en: "Close menu", ar: "إغلاق القائمة" },
  mainNav: { en: "Main navigation", ar: "التنقل الرئيسي" },
  switchTo: { en: "العربية", ar: "English" },
  switchLabel: { en: "Switch language to Arabic", ar: "تغيير اللغة إلى الإنجليزية" },

  nav: {
    home: { en: "Home", ar: "الرئيسية" },
    academy: { en: "Academy", ar: "الأكاديمية" },
    simulations: { en: "Simulations", ar: "المحاكيات" },
    missions: { en: "Missions", ar: "المهام" },
    library: { en: "Library", ar: "المكتبة" },
    guides: { en: "Guides", ar: "الأدلة" },
    glossary: { en: "Glossary", ar: "المصطلحات" },
    about: { en: "About & Method", ar: "عن المنصة ومنهجها" },
    founder: { en: "Founder", ar: "المؤسِّسة" },
    aboutShort: { en: "About", ar: "عن المنصة" },
    privacy: { en: "Privacy", ar: "الخصوصية" },
  },

  status: {
    available: { en: "Available — draft under review", ar: "متاح — مسودة قيد المراجعة" },
    prototype: { en: "Working model — review pending", ar: "نموذج عامل — بانتظار المراجعة" },
    planned: { en: "Planned", ar: "مخطّط" },
    datasetPending: { en: "Dataset pending", ar: "البيانات قيد الاختيار" },
    targetPending: { en: "Target audit pending", ar: "تدقيق الهدف قيد الانتظار" },
    draft: { en: "Draft", ar: "مسودة" },
    reviewPending: { en: "Review pending", ar: "بانتظار المراجعة" },
  },

  level: {
    beginner: { en: "Beginner", ar: "مبتدئ" },
    beginnerIntermediate: { en: "Beginner → Intermediate", ar: "مبتدئ ← متوسط" },
    intermediate: { en: "Intermediate", ar: "متوسط" },
  },

  dataKind: {
    simulated: { en: "Simulated model output", ar: "مخرجات نموذج محاكاة" },
    observed: { en: "Observed data", ar: "بيانات رصدية" },
    synthetic: { en: "Synthetic practice data", ar: "بيانات تدريبية اصطناعية" },
  },

  common: {
    open: { en: "Open", ar: "افتح" },
    learnMore: { en: "Learn more", ar: "اعرف المزيد" },
    opensExternal: { en: "(opens the provider’s site in a new tab)", ar: "(يفتح موقع الجهة المزوّدة في تبويب جديد)" },
    sources: { en: "Sources", ar: "المصادر" },
    status: { en: "Status", ar: "الحالة" },
    level: { en: "Level", ar: "المستوى" },
    prerequisites: { en: "Prerequisites", ar: "المتطلبات السابقة" },
    outcomes: { en: "Learning outcomes", ar: "نواتج التعلّم" },
    units: { en: "Units", ar: "الوحدات" },
    lessons: { en: "Lessons", ar: "الدروس" },
    publishedLessons: { en: "Published lessons", ar: "الدروس المنشورة" },
    tools: { en: "Tools", ar: "الأدوات" },
    relatedMissions: { en: "Related missions", ar: "مهام مرتبطة" },
    backTo: { en: "Back to", ar: "العودة إلى" },
    search: { en: "Search", ar: "بحث" },
    all: { en: "All", ar: "الكل" },
    results: { en: "results", ar: "نتيجة" },
    noResults: { en: "No results match these filters.", ar: "لا توجد نتائج تطابق هذه المرشّحات." },
    accessed: { en: "Last checked", ar: "آخر تحقّق" },
    print: { en: "Print / save as PDF", ar: "اطبع / احفظ PDF" },
    notYetPublished: { en: "Not yet published", ar: "لم يُنشر بعد" },
    startLesson: { en: "Start lesson", ar: "ابدأ الدرس" },
    estimate: { en: "estimate — to be confirmed in a learner pilot", ar: "تقدير — يُؤكَّد في تجربة مع المتعلّمين" },
  },
} satisfies Record<string, L | Record<string, L>>;
