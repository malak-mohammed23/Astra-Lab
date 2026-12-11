import type { L } from "@/lib/i18n";

export type UnitStatus = "available" | "planned";
export type Level = "beginner" | "beginnerIntermediate" | "intermediate";

export interface Unit {
  id: string; // e.g. "U01"
  title: L;
  topics: L;
  outcome: L;
  level: Level;
  status: UnitStatus;
  /** Slug of the published lesson under /learn, if any. */
  lessonSlug?: string;
  /** Source IDs from data/sources.ts */
  sources: string[];
  missions: string[];
}

export interface LearningPath {
  id: "LP01" | "LP02" | "LP03";
  slug: string;
  title: L;
  short: L;
  why: L;
  outcome: L;
  level: Level;
  area: "astronomy" | "astrophysics" | "data";
  prerequisites: L;
  units: Unit[];
  tools: string[]; // tool IDs from data/tools.ts
  missions: string[]; // mission IDs
}

export const paths: LearningPath[] = [
  {
    id: "LP01",
    slug: "astronomy-foundations",
    title: { en: "Astronomy Foundations", ar: "أساسيات علم الفلك" },
    short: {
      en: "Read the sky like a map, then meet the objects that fill it.",
      ar: "اقرأ السماء كخريطة، ثم تعرّف على الأجرام التي تملؤها.",
    },
    why: {
      en: "Every astronomical investigation starts with knowing where to look and how to describe what you see. This path builds that shared language — directions, angles and coordinates — before moving out to the Solar System, stars and galaxies.",
      ar: "يبدأ كل بحث فلكي بمعرفة أين ننظر وكيف نصف ما نراه. يبني هذا المسار تلك اللغة المشتركة — الاتجاهات والزوايا والإحداثيات — قبل الانتقال إلى المجموعة الشمسية والنجوم والمجرّات.",
    },
    outcome: {
      en: "Describe apparent sky positions, identify major Solar System structures and distinguish common astronomical objects.",
      ar: "وصف المواضع الظاهرية في السماء، والتعرّف على البُنى الرئيسية في المجموعة الشمسية، والتمييز بين الأجرام الفلكية الشائعة.",
    },
    level: "beginner",
    area: "astronomy",
    prerequisites: {
      en: "Basic angle measurement. No prior astronomy needed.",
      ar: "قياس الزوايا الأساسي. لا تلزم معرفة سابقة بعلم الفلك.",
    },
    tools: ["sky-position-explorer", "stellarium", "naap", "nasa-eyes"],
    missions: ["M001"],
    units: [
      {
        id: "U01",
        title: { en: "The sky as a map", ar: "السماء كخريطة" },
        topics: {
          en: "Horizon, zenith, cardinal directions, altitude, azimuth, observer location.",
          ar: "الأفق، سمت الرأس، الاتجاهات الأصلية، الارتفاع الزاوي، السمت، موقع الراصد.",
        },
        outcome: {
          en: "Describe an object’s apparent direction and altitude using a clearly stated convention.",
          ar: "وصف الاتجاه الظاهري لجرم وارتفاعه الزاوي باستخدام اصطلاح مذكور بوضوح.",
        },
        level: "beginner",
        status: "available",
        lessonSlug: "observing-the-sky",
        sources: ["S01", "S17"],
        missions: ["M001"],
      },
      {
        id: "U02",
        title: { en: "Earth’s rotation and apparent motion", ar: "دوران الأرض والحركة الظاهرية" },
        topics: {
          en: "Daily motion of stars; local horizon; the celestial sphere as a model.",
          ar: "الحركة اليومية للنجوم؛ الأفق المحلي؛ الكرة السماوية بوصفها نموذجًا.",
        },
        outcome: {
          en: "Explain daily apparent motion as a consequence of Earth’s rotation.",
          ar: "تفسير الحركة الظاهرية اليومية بوصفها نتيجة لدوران الأرض.",
        },
        level: "beginner",
        status: "available",
        lessonSlug: "earths-rotation",
        sources: ["S17", "S05"],
        missions: [],
      },
      {
        id: "U03",
        title: { en: "Celestial coordinates", ar: "الإحداثيات السماوية" },
        topics: {
          en: "Horizon system vs equatorial system; right ascension and declination at an introductory level.",
          ar: "نظام الأفق مقابل النظام الاستوائي؛ المطلع المستقيم والميل بمستوى تمهيدي.",
        },
        outcome: {
          en: "Distinguish local horizon coordinates from equatorial coordinates.",
          ar: "التمييز بين إحداثيات الأفق المحلي والإحداثيات الاستوائية.",
        },
        level: "beginner",
        status: "available",
        lessonSlug: "celestial-coordinates",
        sources: ["S17", "S05"],
        missions: ["M001"],
      },
      {
        id: "U04",
        title: { en: "Solar System scale and structure", ar: "حجم المجموعة الشمسية وبنيتها" },
        topics: {
          en: "Sun, planets, dwarf planets, moons, asteroids, comets; scale and models.",
          ar: "الشمس، الكواكب، الكواكب القزمة، الأقمار، الكويكبات، المذنبات؛ المقياس والنماذج.",
        },
        outcome: {
          en: "Classify major Solar System object types and identify the limits of not-to-scale models.",
          ar: "تصنيف أنواع الأجرام الرئيسية في المجموعة الشمسية وتحديد حدود النماذج غير المرسومة بمقياس صحيح.",
        },
        level: "beginner",
        status: "available",
        lessonSlug: "solar-system-scale",
        sources: ["S09", "S01"],
        missions: [],
      },
      {
        id: "U05",
        title: { en: "Stars, nebulae and galaxies", ar: "النجوم والسدم والمجرّات" },
        topics: {
          en: "What stars are; interstellar gas and dust; galaxies.",
          ar: "ما النجوم؛ الغاز والغبار بين النجوم؛ المجرّات.",
        },
        outcome: {
          en: "Distinguish a star, a nebula, a planetary system and a galaxy.",
          ar: "التمييز بين النجم والسديم والنظام الكوكبي والمجرّة.",
        },
        level: "beginner",
        status: "available",
        lessonSlug: "stars-nebulae-galaxies",
        sources: ["S10", "S01"],
        missions: ["M002"],
      },
    ],
  },
  {
    id: "LP02",
    slug: "intro-astrophysics",
    title: { en: "Introduction to Astrophysics", ar: "مدخل إلى الفيزياء الفلكية" },
    short: {
      en: "Use physics — gravity and light — to explain what we observe.",
      ar: "استخدم الفيزياء — الجاذبية والضوء — لتفسير ما نرصده.",
    },
    why: {
      en: "Almost everything we know about stars comes from two things: how objects move under gravity, and the light they send us. This path connects those physical ideas to real astronomical questions.",
      ar: "معظم ما نعرفه عن النجوم يأتي من أمرين: كيف تتحرك الأجرام تحت تأثير الجاذبية، والضوء الذي يصلنا منها. يربط هذا المسار تلك الأفكار الفيزيائية بأسئلة فلكية حقيقية.",
    },
    outcome: {
      en: "Relate gravity to orbital motion and read the information carried by light, up to the H–R diagram.",
      ar: "ربط الجاذبية بالحركة المدارية وقراءة المعلومات التي يحملها الضوء، وصولًا إلى مخطط هرتزشبرونغ–راسل.",
    },
    level: "beginnerIntermediate",
    area: "astrophysics",
    prerequisites: {
      en: "LP01 or equivalent; basic algebra; comfort with graphs.",
      ar: "المسار الأول أو ما يعادله؛ جبر أساسي؛ ألفة بقراءة الرسوم البيانية.",
    },
    tools: ["orbit-investigator", "phet-blackbody", "star-in-a-box"],
    missions: ["M001", "M002"],
    units: [
      {
        id: "U01",
        title: { en: "Gravity and orbital motion", ar: "الجاذبية والحركة المدارية" },
        topics: {
          en: "Newtonian gravity; Kepler’s laws; idealized two-body systems.",
          ar: "جاذبية نيوتن؛ قوانين كبلر؛ أنظمة الجسمين المثالية.",
        },
        outcome: {
          en: "Relate gravity to acceleration and identify the assumptions of the model.",
          ar: "ربط الجاذبية بالتسارع وتحديد افتراضات النموذج.",
        },
        level: "beginnerIntermediate",
        status: "available",
        lessonSlug: "gravity-and-orbits",
        sources: ["S01", "S02"],
        missions: ["M001"],
      },
      {
        id: "U02",
        title: { en: "Light and the electromagnetic spectrum", ar: "الضوء والطيف الكهرومغناطيسي" },
        topics: {
          en: "Wavelength, frequency, photon energy, spectral bands.",
          ar: "الطول الموجي، التردد، طاقة الفوتون، النطاقات الطيفية.",
        },
        outcome: {
          en: "Describe light as information from astronomical objects.",
          ar: "وصف الضوء بوصفه معلومات قادمة من الأجرام الفلكية.",
        },
        level: "intermediate",
        status: "available",
        lessonSlug: "light-and-spectrum",
        sources: ["S01", "S10"],
        missions: ["M002"],
      },
      {
        id: "U03",
        title: { en: "Blackbody radiation", ar: "إشعاع الجسم الأسود" },
        topics: {
          en: "Thermal spectrum; peak wavelength; temperature.",
          ar: "الطيف الحراري؛ الطول الموجي للذروة؛ درجة الحرارة.",
        },
        outcome: {
          en: "Describe how the blackbody curve and its peak shift with temperature.",
          ar: "وصف كيف يتغيّر منحنى الجسم الأسود وموضع ذروته مع درجة الحرارة.",
        },
        level: "intermediate",
        status: "available",
        lessonSlug: "blackbody-radiation",
        sources: ["S07", "S08"],
        missions: ["M002"],
      },
      {
        id: "U04",
        title: { en: "Luminosity and brightness", ar: "اللمعان الذاتي والسطوع الظاهري" },
        topics: {
          en: "Intrinsic luminosity, apparent brightness, distance, units.",
          ar: "اللمعان الذاتي، السطوع الظاهري، المسافة، الوحدات.",
        },
        outcome: {
          en: "Distinguish luminosity from received brightness.",
          ar: "التمييز بين اللمعان الذاتي والسطوع المستقبَل.",
        },
        level: "intermediate",
        status: "available",
        lessonSlug: "luminosity-and-brightness",
        sources: ["S01"],
        missions: ["M002"],
      },
      {
        id: "U05",
        title: { en: "H–R diagram and stellar evolution", ar: "مخطط H–R وتطوّر النجوم" },
        topics: {
          en: "Temperature, luminosity, main sequence, giants, white dwarfs; evolutionary context.",
          ar: "درجة الحرارة، اللمعان، النسق الرئيسي، العمالقة، الأقزام البيضاء؛ السياق التطوّري.",
        },
        outcome: {
          en: "Read the axes and broad regions — without inferring a star’s age from its position alone.",
          ar: "قراءة المحاور والمناطق العامة — دون استنتاج عمر النجم من موضعه وحده.",
        },
        level: "intermediate",
        status: "available",
        lessonSlug: "hr-diagram",
        sources: ["S12", "S01"],
        missions: ["M002"],
      },
    ],
  },
  {
    id: "LP03",
    slug: "astronomy-through-data",
    title: { en: "Astronomy Through Data", ar: "علم الفلك من خلال البيانات" },
    short: {
      en: "Read plots, inspect light curves and write a reproducible conclusion.",
      ar: "اقرأ الرسوم البيانية، وافحص منحنيات الضوء، واكتب استنتاجًا قابلًا للتكرار.",
    },
    why: {
      en: "Modern astronomy is done with data. This path teaches the habits of a careful analyst: check the units, respect the gaps and quality flags, consider other explanations, and say only what the evidence supports.",
      ar: "يُمارَس علم الفلك الحديث من خلال البيانات. يعلّم هذا المسار عادات المحلّل الدقيق: تحقّق من الوحدات، واحترم الفجوات وعلامات الجودة، وفكّر في تفسيرات بديلة، ولا تقل إلا ما يدعمه الدليل.",
    },
    outcome: {
      en: "Interpret a time series without confusing trend, noise and missing data, and document a reproducible mini-investigation.",
      ar: "تفسير سلسلة زمنية دون الخلط بين الاتجاه العام والضوضاء والبيانات المفقودة، وتوثيق تحقيق مصغّر قابل للتكرار.",
    },
    level: "intermediate",
    area: "data",
    prerequisites: {
      en: "Comfort with graphs and units; LP01 recommended.",
      ar: "ألفة بالرسوم البيانية والوحدات؛ يُنصح بالمسار الأول.",
    },
    tools: ["aavso", "lightkurve"],
    missions: ["M003"],
    units: [
      {
        id: "U01",
        title: { en: "Reading scientific plots", ar: "قراءة الرسوم البيانية العلمية" },
        topics: {
          en: "Axes, scales, labels, units, trends, scatter and gaps.",
          ar: "المحاور، المقاييس، العناوين، الوحدات، الاتجاهات، التشتّت والفجوات.",
        },
        outcome: {
          en: "Interpret a graph without confusing trend, noise and missing data.",
          ar: "تفسير رسم بياني دون الخلط بين الاتجاه والضوضاء والبيانات المفقودة.",
        },
        level: "intermediate",
        status: "planned",
        sources: ["S11"],
        missions: ["M003"],
      },
      {
        id: "U02",
        title: { en: "Time series and light curves", ar: "السلاسل الزمنية ومنحنيات الضوء" },
        topics: {
          en: "Brightness or flux over time; cadence; variability.",
          ar: "السطوع أو التدفّق عبر الزمن؛ معدّل أخذ العيّنات؛ التغيّر.",
        },
        outcome: {
          en: "Describe what a light curve records — and what it does not directly prove.",
          ar: "وصف ما يسجّله منحنى الضوء — وما لا يثبته مباشرة.",
        },
        level: "intermediate",
        status: "planned",
        sources: ["S16", "S20"],
        missions: ["M003"],
      },
      {
        id: "U03",
        title: { en: "Transit geometry and signals", ar: "هندسة العبور وإشاراته" },
        topics: {
          en: "Occultation from a viewpoint; repeating flux dips; alternative causes.",
          ar: "الاحتجاب من نقطة رصد؛ انخفاضات متكررة في التدفّق؛ أسباب بديلة.",
        },
        outcome: {
          en: "Explain a possible transit signal and list non-planet explanations.",
          ar: "تفسير إشارة عبور محتملة وسرد تفسيرات لا تتضمن كوكبًا.",
        },
        level: "intermediate",
        status: "planned",
        sources: ["S19", "S18"],
        missions: ["M003"],
      },
      {
        id: "U04",
        title: { en: "TESS products and data quality", ar: "منتجات TESS وجودة البيانات" },
        topics: {
          en: "MAST; target, sector, cadence, time standard, flux units, quality flags and gaps.",
          ar: "أرشيف MAST؛ الهدف، القطاع، معدّل الرصد، المعيار الزمني، وحدات التدفّق، علامات الجودة والفجوات.",
        },
        outcome: {
          en: "Identify the essential provenance and quality metadata of a data product.",
          ar: "تحديد بيانات المصدر والجودة الأساسية لمنتج بيانات.",
        },
        level: "intermediate",
        status: "planned",
        sources: ["S18", "S19"],
        missions: ["M003"],
      },
      {
        id: "U05",
        title: { en: "Reproducible mini-investigation", ar: "تحقيق مصغّر قابل للتكرار" },
        topics: {
          en: "Selection, plot, method, evidence, limitations and report.",
          ar: "الاختيار، الرسم، المنهج، الدليل، القيود والتقرير.",
        },
        outcome: {
          en: "Write a concise, reproducible interpretation.",
          ar: "كتابة تفسير موجز قابل للتكرار.",
        },
        level: "intermediate",
        status: "planned",
        sources: ["S20"],
        missions: ["M003"],
      },
    ],
  },
];

export function getPath(slug: string): LearningPath | undefined {
  return paths.find((p) => p.slug === slug);
}

export function publishedLessonCount(path: LearningPath): number {
  return path.units.filter((u) => u.status === "available").length;
}
