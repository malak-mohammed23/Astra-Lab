import type { L } from "@/lib/i18n";

export interface Tool {
  id: string;
  kind: "original" | "external";
  title: L;
  provider: string;
  topic: L;
  level: "beginner" | "beginnerIntermediate" | "intermediate";
  useCase: L;
  device: L;
  access: L;
  /** What this tool does NOT model — shown on every card. */
  notModelled: L;
  /** Internal route (original) or provider URL (external). */
  href: string;
  attribution?: L;
  sourceId?: string;
}

export const tools: Tool[] = [
  {
    id: "orbit-investigator",
    kind: "original",
    title: { en: "Orbit Investigator", ar: "محقّق المدارات" },
    provider: "ASTRA LAB",
    topic: { en: "Gravity & orbits", ar: "الجاذبية والمدارات" },
    level: "beginnerIntermediate",
    useCase: {
      en: "Change the starting speed of a body around a central mass and measure how the orbit, energy and period respond.",
      ar: "غيّر السرعة الابتدائية لجسم حول كتلة مركزية وقِس كيف يتغيّر المدار والطاقة والدورة.",
    },
    device: { en: "Any modern browser; works on phones.", ar: "أي متصفح حديث؛ يعمل على الهواتف." },
    access: { en: "Free, in the browser, no account.", ar: "مجاني، في المتصفح، دون حساب." },
    notModelled: {
      en: "Does not model relativity, drag, thrust, tides, third bodies or a moving central mass. Units are model units.",
      ar: "لا يحاكي النسبية أو المقاومة أو الدفع أو المدّ أو الأجسام الثالثة أو حركة الكتلة المركزية. الوحدات وحدات نموذج.",
    },
    href: "/missions/orbit-investigator",
  },
  {
    id: "sky-position-explorer",
    kind: "original",
    title: { en: "Sky Position Explorer", ar: "مستكشف المواضع السماوية" },
    provider: "ASTRA LAB",
    topic: { en: "Sky & coordinates", ar: "السماء والإحداثيات" },
    level: "beginner",
    useCase: {
      en: "Move a star with altitude and azimuth controls and read its position on a horizon diagram.",
      ar: "حرّك نجمًا بأداتَي الارتفاع الزاوي والسمت واقرأ موضعه على مخطط الأفق.",
    },
    device: { en: "Any modern browser; keyboard friendly.", ar: "أي متصفح حديث؛ يدعم لوحة المفاتيح." },
    access: { en: "Built into Lesson 1, “The Sky as a Map”.", ar: "مدمج في الدرس الأول «السماء كخريطة»." },
    notModelled: {
      en: "A concept diagram: it does not compute real star positions for a place and time.",
      ar: "مخطط مفاهيمي: لا يحسب مواضع النجوم الحقيقية لمكان وزمان محدّدين.",
    },
    href: "/learn/observing-the-sky#explorer",
  },
  {
    id: "stellarium",
    kind: "external",
    title: { en: "Stellarium", ar: "Stellarium" },
    provider: "Stellarium project",
    topic: { en: "Sky & coordinates", ar: "السماء والإحداثيات" },
    level: "beginner",
    useCase: {
      en: "Planetarium software: set a location and time, then explore the real sky.",
      ar: "برنامج قبة سماوية: اضبط الموقع والوقت ثم استكشف السماء الحقيقية.",
    },
    device: { en: "Desktop app or web version.", ar: "تطبيق لسطح المكتب أو نسخة ويب." },
    access: { en: "Free; opens at the provider.", ar: "مجاني؛ يُفتح لدى الجهة المزوّدة." },
    notModelled: {
      en: "A rendered model of the sky; check its azimuth convention against the lesson’s.",
      ar: "نموذج مرسوم للسماء؛ قارن اصطلاح السمت فيه باصطلاح الدرس.",
    },
    href: "https://stellarium.org/guide/",
    attribution: { en: "User guide: GNU FDL 1.3 or later.", ar: "الدليل: رخصة GNU FDL 1.3 أو أحدث." },
    sourceId: "S17",
  },
  {
    id: "naap",
    kind: "external",
    title: { en: "NAAP Astronomy Labs", ar: "مختبرات NAAP الفلكية" },
    provider: "University of Nebraska–Lincoln",
    topic: { en: "Sky, coordinates, orbits", ar: "السماء والإحداثيات والمدارات" },
    level: "beginner",
    useCase: {
      en: "Guided labs that pair background reading with a simulator and a student guide.",
      ar: "مختبرات موجّهة تجمع بين قراءة تمهيدية ومحاكٍ ودليل للطالب.",
    },
    device: { en: "Varies by module — test in your browser.", ar: "يختلف حسب الوحدة — اختبرها في متصفحك." },
    access: { en: "Free; opens at the provider.", ar: "مجاني؛ يُفتح لدى الجهة المزوّدة." },
    notModelled: {
      en: "Some legacy modules may not run in current browsers.",
      ar: "قد لا تعمل بعض الوحدات القديمة في المتصفحات الحالية.",
    },
    href: "https://astro.unl.edu/naap/",
    sourceId: "S05",
  },
  {
    id: "phet-blackbody",
    kind: "external",
    title: { en: "PhET Blackbody Spectrum", ar: "طيف الجسم الأسود — PhET" },
    provider: "PhET, University of Colorado Boulder",
    topic: { en: "Light & spectra", ar: "الضوء والأطياف" },
    level: "intermediate",
    useCase: {
      en: "Change temperature and watch the thermal spectrum and its peak shift.",
      ar: "غيّر درجة الحرارة وشاهد الطيف الحراري وذروته تنزاح.",
    },
    device: { en: "HTML5 — desktop, tablet, phone.", ar: "HTML5 — حاسوب، جهاز لوحي، هاتف." },
    access: { en: "Free; opens at the provider.", ar: "مجاني؛ يُفتح لدى الجهة المزوّدة." },
    notModelled: {
      en: "An ideal blackbody — real stellar spectra also show absorption lines.",
      ar: "جسم أسود مثالي — الأطياف النجمية الحقيقية تُظهر أيضًا خطوط امتصاص.",
    },
    href: "https://phet.colorado.edu/en/simulations/blackbody-spectrum",
    attribution: {
      en: "PhET Interactive Simulations, University of Colorado Boulder — CC BY-NC 4.0.",
      ar: "محاكيات PhET التفاعلية، جامعة كولورادو بولدر — CC BY-NC 4.0.",
    },
    sourceId: "S07",
  },
  {
    id: "nasa-eyes",
    kind: "external",
    title: { en: "NASA’s Eyes", ar: "عيون ناسا (NASA’s Eyes)" },
    provider: "NASA",
    topic: { en: "Solar System", ar: "المجموعة الشمسية" },
    level: "beginner",
    useCase: {
      en: "Explore the Solar System and spacecraft in 3D.",
      ar: "استكشف المجموعة الشمسية والمركبات الفضائية بثلاثة أبعاد.",
    },
    device: { en: "Modern browser with WebGL; heavier on older devices.", ar: "متصفح حديث يدعم WebGL؛ أثقل على الأجهزة القديمة." },
    access: { en: "Free; opens at the provider.", ar: "مجاني؛ يُفتح لدى الجهة المزوّدة." },
    notModelled: {
      en: "Visual scale choices may differ from true scale — read the on-screen notes.",
      ar: "قد تختلف مقاييس العرض عن المقياس الحقيقي — اقرأ الملاحظات على الشاشة.",
    },
    href: "https://science.nasa.gov/eyes/",
    attribution: { en: "NASA. No endorsement implied.", ar: "ناسا. لا يُقصد أي تأييد." },
    sourceId: "S09",
  },
  {
    id: "star-in-a-box",
    kind: "external",
    title: { en: "Star in a Box", ar: "نجم في صندوق (Star in a Box)" },
    provider: "Las Cumbres Observatory",
    topic: { en: "Stars & H–R diagram", ar: "النجوم ومخطط H–R" },
    level: "intermediate",
    useCase: {
      en: "Follow a star’s life on an H–R diagram by choosing its mass.",
      ar: "تتبّع حياة نجم على مخطط H–R باختيار كتلته.",
    },
    device: { en: "Modern browser.", ar: "متصفح حديث." },
    access: { en: "Free; opens at the provider.", ar: "مجاني؛ يُفتح لدى الجهة المزوّدة." },
    notModelled: {
      en: "An educational model of stellar evolution, not observations.",
      ar: "نموذج تعليمي لتطوّر النجوم، وليس بيانات رصدية.",
    },
    href: "https://lco.global/education/activities/star-in-a-box/",
    sourceId: "S12",
  },
  {
    id: "wwt",
    kind: "external",
    title: { en: "WorldWide Telescope", ar: "WorldWide Telescope" },
    provider: "WorldWide Telescope / NumFOCUS",
    topic: { en: "Sky visualization", ar: "تصوّر السماء" },
    level: "intermediate",
    useCase: {
      en: "Pan across real sky surveys and take guided tours.",
      ar: "تنقّل عبر مسوح حقيقية للسماء وخذ جولات موجّهة.",
    },
    device: { en: "Desktop browser recommended.", ar: "يُنصح بمتصفح على الحاسوب." },
    access: { en: "Free; opens at the provider.", ar: "مجاني؛ يُفتح لدى الجهة المزوّدة." },
    notModelled: {
      en: "Individual data layers carry their own terms and processing.",
      ar: "لكل طبقة بيانات شروطها ومعالجتها الخاصة.",
    },
    href: "https://www.worldwidetelescope.org/About/WebClient",
    sourceId: "S13",
  },
  {
    id: "aavso",
    kind: "external",
    title: { en: "AAVSO for Educators", ar: "AAVSO للمعلّمين" },
    provider: "AAVSO",
    topic: { en: "Light curves", ar: "منحنيات الضوء" },
    level: "intermediate",
    useCase: {
      en: "Variable-star light curves and classroom activities.",
      ar: "منحنيات ضوء النجوم المتغيّرة وأنشطة صفّية.",
    },
    device: { en: "Browser; some tools are desktop apps.", ar: "متصفح؛ بعض الأدوات تطبيقات حاسوب." },
    access: { en: "Free; opens at the provider.", ar: "مجاني؛ يُفتح لدى الجهة المزوّدة." },
    notModelled: {
      en: "Observer-contributed data: check each dataset’s quality notes.",
      ar: "بيانات يسهم بها راصدون: راجع ملاحظات الجودة لكل مجموعة.",
    },
    href: "https://aavso.org/for-educators/",
    sourceId: "S16",
  },
  {
    id: "lightkurve",
    kind: "external",
    title: { en: "Lightkurve (Python)", ar: "Lightkurve (بايثون)" },
    provider: "Lightkurve contributors",
    topic: { en: "TESS / Kepler data", ar: "بيانات TESS وKepler" },
    level: "intermediate",
    useCase: {
      en: "Download and inspect TESS light curves — for advanced learners and data curation.",
      ar: "تنزيل منحنيات ضوء TESS وفحصها — للمتعلّمين المتقدّمين وتنظيم البيانات.",
    },
    device: { en: "Python environment (e.g. a notebook).", ar: "بيئة Python (مثل دفتر Jupyter)." },
    access: { en: "Free, open source; opens at the provider.", ar: "مجاني ومفتوح المصدر؛ يُفتح لدى الجهة المزوّدة." },
    notModelled: {
      en: "A software library — results depend on the product, flags and steps you choose.",
      ar: "مكتبة برمجية — تعتمد النتائج على المنتج والعلامات والخطوات التي تختارها.",
    },
    href: "https://lightkurve.github.io/lightkurve/",
    sourceId: "S20",
  },
];

export const toolById = (id: string) => tools.find((t) => t.id === id);
