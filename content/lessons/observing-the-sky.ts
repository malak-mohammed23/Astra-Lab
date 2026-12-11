import type { L } from "@/lib/i18n";

export interface QuizQuestion {
  id: string;
  prompt: L;
  options: L[];
  correct: number;
  /** Explanation shown for every answer (blueprint: never just a correct letter). */
  explanation: L;
}

export interface LessonSection {
  id: string;
  heading: L;
  body: L[];
}

/** What the "Explore" section shows. */
export type Explore =
  | { kind: "sky-explorer" }
  | { kind: "tools"; tools: string[]; prompt: L };

export interface Lesson {
  id: string;
  /** Position within its path (1-based). */
  number: number;
  slug: string;
  pathSlug: string;
  unit: string;
  title: L;
  level: L;
  duration: L;
  objectives: L[];
  prerequisites: L;
  sections: LessonSection[];
  vocabulary: string[]; // glossary IDs
  workedExample: { heading: L; body: L[] };
  explore: Explore;
  activity: { heading: L; intro: L; steps: L[]; link?: { label: L; href: string } };
  observationFields: { id: string; label: L }[];
  misconceptions: L[];
  quiz: QuizQuestion[];
  further: { label: L; href: string; external: boolean }[];
  references: string[]; // source IDs
  reviewNote: L;
}

export const observingTheSky: Lesson = {
  id: "LP01-U01-L01",
  number: 1,
  slug: "observing-the-sky",
  pathSlug: "astronomy-foundations",
  unit: "U01",
  title: {
    en: "The Sky as a Map: Horizon, Altitude and Azimuth",
    ar: "السماء كخريطة: الأفق والارتفاع الزاوي والسمت",
  },
  level: { en: "High-school beginner", ar: "مبتدئ — المرحلة الثانوية" },
  duration: { en: "20–30 minutes", ar: "20–30 دقيقة" },
  objectives: [
    { en: "Identify the horizon, the zenith and the nadir.", ar: "تحديد الأفق وسمت الرأس والنظير." },
    { en: "Distinguish altitude from azimuth.", ar: "التمييز بين الارتفاع الزاوي والسمت." },
    {
      en: "Interpret a direction example using a stated convention.",
      ar: "تفسير مثال على الاتجاه باستخدام اصطلاح مذكور.",
    },
    {
      en: "Explain why sky coordinates depend on the observer’s location and time.",
      ar: "تفسير سبب اعتماد الإحداثيات السماوية على موقع الراصد ووقت الرصد.",
    },
  ],
  prerequisites: {
    en: "Basic angle measurement (degrees). No prior astronomy required.",
    ar: "قياس الزوايا الأساسي (بالدرجات). لا تلزم معرفة سابقة بعلم الفلك.",
  },
  sections: [
    {
      id: "question",
      heading: { en: "Start with a question", ar: "ابدأ بسؤال" },
      body: [
        {
          en: "Imagine two learners standing in different cities and looking at the same star at the same moment. The star may appear at different heights above their local horizons. To describe where an object appears in the sky, we need a reference system tied to the observer.",
          ar: "تخيّل متعلّمَين يقفان في مدينتين مختلفتين وينظران إلى النجم نفسه في اللحظة نفسها. قد يظهر النجم على ارتفاعين مختلفين فوق الأفق المحلي لكلٍّ منهما. ولكي نصف موضع جرم كما يبدو في السماء، نحتاج إلى نظام مرجعي مرتبط بالراصد.",
        },
      ],
    },
    {
      id: "horizon",
      heading: { en: "The local horizon", ar: "الأفق المحلي" },
      body: [
        {
          en: "The horizon is the boundary where the sky appears to meet the ground or sea around an observer. The zenith is the point directly overhead. The nadir is the point directly below the observer.",
          ar: "الأفق هو الحدّ الذي تبدو عنده السماء ملتقيةً بسطح الأرض أو البحر حول الراصد. وسمت الرأس (Zenith) هو النقطة الواقعة مباشرة فوق الراصد، أما النظير (Nadir) فهو النقطة المقابلة الواقعة مباشرة أسفله.",
        },
        {
          en: "The four cardinal directions are North, East, South and West. These are directions on the observer’s local horizon, not distances in space.",
          ar: "الاتجاهات الأصلية الأربعة هي الشمال والشرق والجنوب والغرب. وهي اتجاهات على الأفق المحلي للراصد، وليست مسافات في الفضاء.",
        },
      ],
    },
    {
      id: "altitude",
      heading: { en: "Altitude", ar: "الارتفاع الزاوي (Altitude)" },
      body: [
        {
          en: "Altitude is the angle of an object above or below the local horizon. An object on the horizon has altitude 0°. An object at the zenith has altitude 90°.",
          ar: "الارتفاع الزاوي هو زاوية الجرم فوق الأفق المحلي أو تحته. الجرم الواقع على الأفق ارتفاعه 0°، والجرم الواقع عند سمت الرأس ارتفاعه 90°.",
        },
        {
          en: "Objects below the horizon have negative altitude in this convention and are not visible from that location at that time. Altitude tells us how high the object appears; it does not tell us how far away the object is.",
          ar: "وبحسب هذا الاصطلاح، يكون ارتفاع الأجرام الواقعة تحت الأفق سالبًا، فلا تُرى من ذلك المكان في ذلك الوقت. يخبرنا الارتفاع الزاوي بمدى علوّ الجرم الظاهري، ولا يخبرنا ببُعده عنّا.",
        },
      ],
    },
    {
      id: "azimuth",
      heading: { en: "Azimuth", ar: "السمت (Azimuth)" },
      body: [
        {
          en: "Azimuth describes the direction of the object along the horizon. In this lesson we measure it clockwise from North: North = 0°, East = 90°, South = 180° and West = 270°.",
          ar: "يحدّد السمت اتجاه الجرم على امتداد الأفق. في هذا الدرس نقيسه مع اتجاه عقارب الساعة بدءًا من الشمال: الشمال 0°، والشرق 90°، والجنوب 180°، والغرب 270°.",
        },
        {
          en: "Always state the convention — some tools or fields use a different reference direction.",
          ar: "اذكر الاصطلاح دائمًا — فبعض الأدوات أو المجالات تستخدم اتجاهًا مرجعيًا مختلفًا.",
        },
      ],
    },
    {
      id: "location",
      heading: { en: "Why observer location matters", ar: "لماذا يهمّ موقع الراصد؟" },
      body: [
        {
          en: "The altitude and azimuth of a celestial object depend on the observer’s location and the time of observation. A sky map should therefore be set to the correct location, date and time.",
          ar: "يعتمد الارتفاع الزاوي والسمت لأي جرم سماوي على موقع الراصد ووقت الرصد. لذلك يجب ضبط خريطة السماء على الموقع والتاريخ والوقت الصحيحة.",
        },
        {
          en: "A planetarium program such as Stellarium helps you see how the apparent sky changes when these settings change.",
          ar: "يساعدك برنامج قبة سماوية مثل Stellarium على رؤية كيف تتغيّر السماء الظاهرية عند تغيير هذه الإعدادات.",
        },
      ],
    },
  ],
  vocabulary: ["horizon", "zenith", "nadir", "cardinal-directions", "altitude", "azimuth"],
  workedExample: {
    heading: { en: "Worked example", ar: "مثال محلول" },
    body: [
      {
        en: "A star is reported at altitude 35° and azimuth 90°, using the convention above.",
        ar: "رُصد نجم عند ارتفاع زاوي 35° وسمت 90°، وفق الاصطلاح السابق.",
      },
      {
        en: "Meaning: the star appears 35° above the local horizon, in the East direction.",
        ar: "المعنى: يظهر النجم على ارتفاع 35° فوق الأفق المحلي، في اتجاه الشرق.",
      },
      {
        en: "It does NOT mean the star is 35 km away, and it does not, by itself, describe the star’s physical position in three-dimensional space.",
        ar: "ولا يعني ذلك أن النجم يبعد 35 كيلومترًا، ولا يحدّد وحده موضع النجم الفيزيائي في الفضاء ثلاثي الأبعاد.",
      },
    ],
  },
  explore: { kind: "sky-explorer" },
  activity: {
    link: { label: { en: "Official Stellarium guide", ar: "دليل Stellarium الرسمي" }, href: "https://stellarium.org/guide/" },
    heading: { en: "Try it", ar: "نشاط تطبيقي" },
    intro: {
      en: "Use Stellarium or a printed local-sky chart. Record what you actually observe, and keep your interpretation separate.",
      ar: "استخدم Stellarium أو خريطة سماء محلية مطبوعة. سجّل ما تلاحظه فعلًا، وافصل تفسيرك عنه.",
    },
    steps: [
      {
        en: "Set a location and time, and identify the horizon and the cardinal directions.",
        ar: "اضبط الموقع والوقت، وحدّد الأفق والاتجاهات الأصلية.",
      },
      {
        en: "Choose one visible object. Record its name, approximate altitude, azimuth (with the convention), location and time.",
        ar: "اختر جرمًا ظاهرًا واحدًا. سجّل اسمه وارتفاعه الزاوي التقريبي وسمته (مع الاصطلاح) والموقع والوقت.",
      },
      {
        en: "Change the time while keeping the location fixed. Note how the object’s apparent position changes.",
        ar: "غيّر الوقت مع تثبيت الموقع. لاحظ كيف يتغيّر الموضع الظاهري للجرم.",
      },
      {
        en: "Change the location while keeping the time fixed. Note how the local sky view changes.",
        ar: "غيّر الموقع مع تثبيت الوقت. لاحظ كيف يتغيّر مشهد السماء المحلي.",
      },
      {
        en: "Write one sentence that separates what you observed from what you inferred.",
        ar: "اكتب جملة واحدة تفصل بين ما لاحظته مباشرة وما استنتجته.",
      },
    ],
  },
  observationFields: [
    { id: "datetime", label: { en: "Date and local time", ar: "التاريخ والوقت المحلي" } },
    { id: "location", label: { en: "Observing location (city or area only)", ar: "مكان الرصد (المدينة أو المنطقة فقط)" } },
    { id: "object", label: { en: "Object name / identifier", ar: "اسم الجرم أو معرّفه" } },
    { id: "tool", label: { en: "Tool or chart used + version", ar: "الأداة أو الخريطة المستخدمة + الإصدار" } },
    { id: "altitude", label: { en: "Altitude (approx.)", ar: "الارتفاع الزاوي (تقريبًا)" } },
    { id: "azimuth", label: { en: "Azimuth (value + convention)", ar: "السمت (القيمة + الاصطلاح)" } },
    { id: "observed", label: { en: "What I observed directly", ar: "ما لاحظته مباشرة" } },
    { id: "inferred", label: { en: "What I infer from the observation", ar: "ما أستنتجه من الملاحظة" } },
  ],
  misconceptions: [
    { en: "Altitude is an angle, not a height in kilometres.", ar: "الارتفاع الزاوي زاوية، وليس ارتفاعًا بالكيلومترات." },
    {
      en: "Azimuth is a direction around the horizon, not the object’s distance.",
      ar: "السمت اتجاه على امتداد الأفق، وليس بُعد الجرم.",
    },
    { en: "A sky chart depends on the observer and the time.", ar: "خريطة السماء تعتمد على الراصد وعلى الوقت." },
    {
      en: "An apparent change in position across the sky does not, by itself, mean the star is orbiting Earth.",
      ar: "تغيّر موضع النجم الظاهري في السماء لا يعني وحده أنه يدور حول الأرض.",
    },
  ],
  quiz: [
    {
      id: "q1",
      prompt: { en: "Which point is directly overhead an observer?", ar: "ما النقطة الواقعة مباشرة فوق الراصد؟" },
      options: [
        { en: "The nadir", ar: "النظير" },
        { en: "The zenith", ar: "سمت الرأس" },
        { en: "North", ar: "الشمال" },
        { en: "The horizon", ar: "الأفق" },
      ],
      correct: 1,
      explanation: {
        en: "The zenith is directly overhead — altitude 90° in the local horizon system. The nadir is the opposite point, directly below.",
        ar: "سمت الرأس هو النقطة الواقعة مباشرة فوق الراصد — ارتفاعها 90° في نظام الأفق المحلي. أما النظير فهو النقطة المقابلة أسفله مباشرة.",
      },
    },
    {
      id: "q2",
      prompt: { en: "What does altitude measure?", ar: "ماذا يقيس الارتفاع الزاوي؟" },
      options: [
        { en: "How far away the object is, in kilometres", ar: "بُعد الجرم بالكيلومترات" },
        { en: "The object’s direction around the horizon", ar: "اتجاه الجرم على امتداد الأفق" },
        { en: "The angle above or below the local horizon", ar: "الزاوية فوق الأفق المحلي أو تحته" },
        { en: "How bright the object appears", ar: "مدى سطوع الجرم الظاهري" },
      ],
      correct: 2,
      explanation: {
        en: "Altitude is an angular height above (or below) the local horizon. It says nothing about physical distance; direction around the horizon is azimuth.",
        ar: "الارتفاع الزاوي ارتفاع زاوي فوق الأفق المحلي (أو تحته). لا يخبرنا بشيء عن المسافة الفيزيائية؛ أما الاتجاه على امتداد الأفق فهو السمت.",
      },
    },
    {
      id: "q3",
      prompt: {
        en: "Using this lesson’s convention (clockwise from North), which direction is azimuth 180°?",
        ar: "باستخدام اصطلاح هذا الدرس (مع عقارب الساعة بدءًا من الشمال)، أي اتجاه يقابل السمت 180°؟",
      },
      options: [
        { en: "East", ar: "الشرق" },
        { en: "West", ar: "الغرب" },
        { en: "North", ar: "الشمال" },
        { en: "South", ar: "الجنوب" },
      ],
      correct: 3,
      explanation: {
        en: "Measured clockwise from North: N = 0°, E = 90°, S = 180°, W = 270°. So 180° is South.",
        ar: "بالقياس مع عقارب الساعة بدءًا من الشمال: الشمال 0°، الشرق 90°، الجنوب 180°، الغرب 270°. إذن 180° هو الجنوب.",
      },
    },
    {
      id: "q4",
      prompt: { en: "A star has altitude 0°. What does this tell you?", ar: "ارتفاع نجم الزاوي 0°. ماذا يخبرك ذلك؟" },
      options: [
        { en: "It is directly overhead", ar: "أنه فوق الراصد مباشرة" },
        {
          en: "It lies on the local horizon (though buildings or terrain may block it)",
          ar: "أنه يقع على الأفق المحلي (وقد تحجبه المباني أو التضاريس)",
        },
        { en: "It is 0 km away", ar: "أنه على بُعد 0 كيلومتر" },
        { en: "It is always invisible", ar: "أنه غير مرئي دائمًا" },
      ],
      correct: 1,
      explanation: {
        en: "Altitude 0° places the star on the local horizon in the ideal coordinate description. Whether you can actually see it depends on buildings, terrain and atmospheric conditions.",
        ar: "الارتفاع 0° يضع النجم على الأفق المحلي في الوصف الإحداثي المثالي. أما رؤيته فعلًا فتعتمد على المباني والتضاريس والظروف الجوية.",
      },
    },
    {
      id: "q5",
      prompt: {
        en: "Why should you record the location and time of an observation?",
        ar: "لماذا يجب أن تسجّل موقع الرصد ووقته؟",
      },
      options: [
        { en: "Because stars change their real positions every hour", ar: "لأن النجوم تغيّر مواضعها الحقيقية كل ساعة" },
        {
          en: "Because altitude and azimuth depend on the observer’s location and time",
          ar: "لأن الارتفاع الزاوي والسمت يعتمدان على موقع الراصد ووقت الرصد",
        },
        { en: "It is only a formality", ar: "إنه مجرد إجراء شكلي" },
        { en: "Because azimuth measures distance", ar: "لأن السمت يقيس المسافة" },
      ],
      correct: 1,
      explanation: {
        en: "The local apparent sky — and every object’s altitude and azimuth — depends on where and when you observe. Without location and time, someone else cannot check your observation.",
        ar: "تعتمد السماء الظاهرية المحلية — والارتفاع الزاوي والسمت لكل جرم — على مكان الرصد وزمانه. ودون الموقع والوقت لا يستطيع غيرك التحقّق من رصدك.",
      },
    },
  ],
  further: [
    {
      label: { en: "Stellarium user guide (official)", ar: "دليل مستخدم Stellarium (الرسمي)" },
      href: "https://stellarium.org/guide/",
      external: true,
    },
    {
      label: { en: "OpenStax Astronomy 2e — Ch. 2: Observing the Sky", ar: "OpenStax Astronomy 2e — الفصل 2: رصد السماء" },
      href: "https://openstax.org/books/astronomy-2e/pages/preface",
      external: true,
    },
    {
      label: { en: "Next mission idea: Orbit Investigator", ar: "مهمة مقترحة بعد الدرس: محقّق المدارات" },
      href: "/missions/orbit-investigator",
      external: false,
    },
  ],
  references: ["S01", "S17", "S05"],
  reviewNote: {
    en: "Draft content, awaiting science review and Arabic-language review before public release. The duration is an estimate to be confirmed in a learner pilot.",
    ar: "محتوى مسودة، بانتظار المراجعة العلمية ومراجعة اللغة العربية قبل النشر العام. المدة تقديرية وتُؤكَّد في تجربة مع المتعلّمين.",
  },
};

