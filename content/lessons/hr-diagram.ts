import type { Lesson } from "./observing-the-sky";

export const hrDiagram: Lesson = {
  id: "LP02-U05-L01",
  number: 5,
  slug: "hr-diagram",
  pathSlug: "intro-astrophysics",
  unit: "U05",
  title: {
    en: "The H–R Diagram and the Lives of Stars",
    ar: "مخطط H–R وحياة النجوم",
  },
  level: { en: "High-school intermediate", ar: "متوسط — المرحلة الثانوية" },
  duration: { en: "40–50 minutes", ar: "40–50 دقيقة" },
  objectives: [
    { en: "Read the axes of the Hertzsprung–Russell (H–R) diagram, including its reversed temperature axis.", ar: "قراءة محوري مخطط هرتزشبرونغ–راسل (H–R)، بما في ذلك محور درجة الحرارة المعكوس." },
    { en: "Identify the main sequence, giants and supergiants, and white dwarfs.", ar: "تحديد النسق الرئيسي، والعمالقة والعمالقة الفائقة، والأقزام البيضاء." },
    { en: "Use temperature and luminosity to compare the sizes of stars.", ar: "استخدام درجة الحرارة واللمعان لمقارنة أحجام النجوم." },
    { en: "Explain why a star’s position alone does not tell us its age.", ar: "تفسير سبب عدم دلالة موضع النجم وحده على عمره." },
  ],
  prerequisites: {
    en: "Lessons 3 and 4 of this path (temperature, luminosity, L = 4πR²σT⁴).",
    ar: "الدرسان الثالث والرابع من هذا المسار (درجة الحرارة، واللمعان الذاتي، وL = 4πR²σT⁴).",
  },
  sections: [
    {
      id: "question",
      heading: { en: "Start with a question", ar: "ابدأ بسؤال" },
      body: [
        {
          en: "Imagine plotting thousands of stars on a graph, with temperature on one axis and luminosity on the other. Would they scatter randomly, like stars across the sky — or form a pattern?",
          ar: "تخيّل أنك ترسم آلاف النجوم على رسم بياني، درجة الحرارة على أحد محوريه واللمعان الذاتي على الآخر. هل ستتوزّع عشوائيًا مثل النجوم في السماء — أم ستشكّل نمطًا؟",
        },
      ],
    },
    {
      id: "axes",
      heading: { en: "Reading the axes", ar: "قراءة المحورين" },
      body: [
        {
          en: "Around 1910, Ejnar Hertzsprung and Henry Norris Russell made exactly this graph. The vertical axis is luminosity (in units of the Sun’s, L☉), usually on a logarithmic scale running from about 10⁻⁴ to 10⁶. The horizontal axis is surface temperature — but it runs backwards: hot stars on the left, cool stars on the right. This follows the historical ordering of spectral types O, B, A, F, G, K, M.",
          ar: "رسم إينار هرتزشبرونغ وهنري نوريس راسل هذا الرسم البياني بالضبط نحو عام 1910. المحور الرأسي هو اللمعان الذاتي (بوحدات لمعان الشمس L☉)، وعادة ما يكون بمقياس لوغاريتمي من نحو 10⁻⁴ إلى 10⁶. والمحور الأفقي هو درجة حرارة السطح — لكنه معكوس: النجوم الساخنة على اليسار والباردة على اليمين. وهذا يتبع الترتيب التاريخي للأنواع الطيفية O وB وA وF وG وK وM.",
        },
      ],
    },
    {
      id: "regions",
      heading: { en: "The main regions", ar: "المناطق الرئيسية" },
      body: [
        {
          en: "Main sequence: a band from hot, luminous stars at the top left to cool, dim stars at the bottom right. About 90% of stars, including the Sun, lie here. These stars are fusing hydrogen into helium in their cores, and their position along the band is set mainly by their mass: more massive stars are hotter and much more luminous.",
          ar: "النسق الرئيسي: شريط يمتد من النجوم الساخنة شديدة اللمعان أعلى اليسار إلى النجوم الباردة الخافتة أسفل اليمين. يقع هنا نحو 90% من النجوم، ومنها الشمس. هذه النجوم تدمج الهيدروجين إلى هيليوم في لبّها، ويتحدّد موضعها على الشريط أساسًا بكتلتها: النجوم الأثقل أسخن وأعلى لمعانًا بكثير.",
        },
        {
          en: "Giants and supergiants: upper right — cool but very luminous, so they must be huge (Betelgeuse is hundreds of times the Sun’s radius). White dwarfs: lower left — hot but very dim, so they must be tiny, about the size of Earth.",
          ar: "العمالقة والعمالقة الفائقة: أعلى اليمين — باردة لكنها شديدة اللمعان، فلا بدّ أنها ضخمة (نصف قطر منكب الجوزاء مئات أضعاف نصف قطر الشمس). الأقزام البيضاء: أسفل اليسار — ساخنة لكنها خافتة جدًا، فلا بدّ أنها صغيرة جدًا، بحجم الأرض تقريبًا.",
        },
      ],
    },
    {
      id: "evolution",
      heading: { en: "A map of stellar lives — read with care", ar: "خريطة لحياة النجوم — اقرأها بحذر" },
      body: [
        {
          en: "As stars age they change temperature and luminosity, so they move on the diagram. A Sun-like star spends about 10 billion years on the main sequence, then swells into a red giant, and finally leaves a white dwarf. Massive stars live only millions of years and become supergiants before exploding.",
          ar: "مع تقدّم النجوم في العمر تتغيّر درجة حرارتها ولمعانها، فتتحرك على المخطط. يقضي نجم يشبه الشمس نحو 10 مليارات سنة على النسق الرئيسي، ثم ينتفخ ليصبح عملاقًا أحمر، ويخلّف في النهاية قزمًا أبيض. أما النجوم الثقيلة فلا تعيش إلا ملايين السنين، وتصبح عمالقة فائقة قبل أن تنفجر.",
        },
        {
          en: "But the diagram is a snapshot, not a timeline. Stars of very different ages can sit at the same point, and stars do not slide along the main sequence as they age. To estimate ages, astronomers study clusters, whose stars formed together, and compare them with models.",
          ar: "لكن المخطط لقطة لا خط زمني. فقد تقع نجوم مختلفة الأعمار جدًا عند النقطة نفسها، والنجوم لا تنزلق على النسق الرئيسي مع تقدّمها في العمر. ولتقدير الأعمار يدرس الفلكيون العناقيد النجمية التي تكوّنت نجومها معًا، ويقارنونها بالنماذج.",
        },
      ],
    },
  ],
  vocabulary: ["hr-diagram", "main-sequence", "white-dwarf", "luminosity", "spectral-type"],
  workedExample: {
    heading: { en: "Worked example: how big is a red giant?", ar: "مثال محلول: ما حجم العملاق الأحمر؟" },
    body: [
      {
        en: "A red giant has T ≈ 4,000 K and L ≈ 400 L☉. Compare it with the Sun (5,800 K, 1 L☉) using L ∝ R²T⁴.",
        ar: "عملاق أحمر درجة حرارته T ≈ 4,000 كلفن ولمعانه L ≈ 400 L☉. قارنه بالشمس (5,800 كلفن، 1 L☉) باستخدام L ∝ R²T⁴.",
      },
      {
        en: "R / R☉ = √(L / L☉) × (T☉ / T)² = √400 × (5,800 ÷ 4,000)² = 20 × 2.10 ≈ 42.",
        ar: "R / R☉ = √(L / L☉) × (T☉ / T)² = √400 × (5,800 ÷ 4,000)² = 20 × 2.10 ≈ 42.",
      },
      {
        en: "The giant is about 42 times wider than the Sun. Being cooler means it needs an even larger surface to give out 400 times the power.",
        ar: "العملاق أعرض من الشمس بنحو 42 مرة. ولأنه أبرد يحتاج إلى سطح أكبر حتى يُصدر قدرة أكبر بـ 400 مرة.",
      },
    ],
  },
  explore: {
    kind: "tools",
    tools: ["star-in-a-box", "naap"],
    prompt: {
      en: "In Star in a Box, choose a star of 1 solar mass and follow its track on the H–R diagram. Then try 10 solar masses. Compare how long each spends on the main sequence and where each ends up.",
      ar: "في Star in a Box، اختر نجمًا كتلته كتلة شمسية واحدة وتتبّع مساره على مخطط H–R. ثم جرّب 10 كتل شمسية. قارن المدة التي يقضيها كل منهما على النسق الرئيسي وأين ينتهي.",
    },
  },
  activity: {
    link: { label: { en: "Star in a Box (Las Cumbres Observatory)", ar: "Star in a Box (مرصد لاس كومبريس)" }, href: "https://lco.global/education/activities/star-in-a-box/" },
    heading: { en: "Try it: place stars on the diagram", ar: "نشاط: ضع النجوم على المخطط" },
    intro: {
      en: "Sketch your own H–R diagram (hot on the left, log luminosity upwards) and place these stars using approximate values.",
      ar: "ارسم مخطط H–R خاصًا بك (الساخن على اليسار، واللمعان اللوغاريتمي إلى الأعلى) وضع عليه هذه النجوم باستخدام قيم تقريبية.",
    },
    steps: [
      { en: "The Sun: 5,800 K, 1 L☉.", ar: "الشمس: 5,800 كلفن، 1 L☉." },
      { en: "Sirius A: 9,900 K, 25 L☉. Sirius B: 25,000 K, 0.056 L☉.", ar: "الشعرى اليمانية A: ‏9,900 كلفن، 25 L☉. الشعرى اليمانية B: ‏25,000 كلفن، 0.056 L☉." },
      { en: "Betelgeuse: 3,600 K, about 100,000 L☉. Proxima Centauri: 3,000 K, 0.0017 L☉.", ar: "منكب الجوزاء: 3,600 كلفن، نحو 100,000 L☉. بروكسيما قنطورس: 3,000 كلفن، 0.0017 L☉." },
      { en: "Label each star as main sequence, giant/supergiant or white dwarf.", ar: "صنّف كل نجم: نسق رئيسي، أو عملاق/عملاق فائق، أو قزم أبيض." },
      { en: "Which is largest and which is smallest? Explain using L = 4πR²σT⁴.", ar: "أيّها الأكبر وأيّها الأصغر؟ فسّر باستخدام L = 4πR²σT⁴." },
    ],
  },
  observationFields: [
    { id: "sun", label: { en: "The Sun — region", ar: "الشمس — المنطقة" } },
    { id: "siriusA", label: { en: "Sirius A — region", ar: "الشعرى اليمانية A — المنطقة" } },
    { id: "siriusB", label: { en: "Sirius B — region", ar: "الشعرى اليمانية B — المنطقة" } },
    { id: "betelgeuse", label: { en: "Betelgeuse — region", ar: "منكب الجوزاء — المنطقة" } },
    { id: "proxima", label: { en: "Proxima Centauri — region", ar: "بروكسيما قنطورس — المنطقة" } },
    { id: "observed", label: { en: "Largest and smallest star", ar: "النجم الأكبر والأصغر" } },
    { id: "inferred", label: { en: "My reasoning, using L = 4πR²σT⁴", ar: "استدلالي باستخدام L = 4πR²σT⁴" } },
  ],
  misconceptions: [
    { en: "The H–R diagram is not a map of the sky; nearby points are stars with similar properties, not stars close together in space.", ar: "مخطط H–R ليس خريطة للسماء؛ فالنقاط المتجاورة نجوم متشابهة الخصائص، لا نجوم متقاربة في الفضاء." },
    { en: "Stars do not travel along the main sequence as they age; they stay at nearly the same place, then leave it.", ar: "النجوم لا تنتقل على امتداد النسق الرئيسي مع تقدّمها في العمر؛ بل تبقى في الموضع نفسه تقريبًا ثم تغادره." },
    { en: "The temperature axis is reversed: hot stars are on the left.", ar: "محور درجة الحرارة معكوس: النجوم الساخنة على اليسار." },
    { en: "A star’s position alone does not reveal its age.", ar: "موضع النجم وحده لا يكشف عمره." },
  ],
  quiz: [
    {
      id: "q1",
      prompt: { en: "On a standard H–R diagram, where are the hottest stars?", ar: "في مخطط H–R القياسي، أين تقع النجوم الأسخن؟" },
      options: [
        { en: "On the left", ar: "على اليسار" },
        { en: "On the right", ar: "على اليمين" },
        { en: "At the top", ar: "في الأعلى" },
        { en: "At the bottom", ar: "في الأسفل" },
      ],
      correct: 0,
      explanation: {
        en: "The temperature axis is reversed, so the hottest stars are on the left.",
        ar: "محور درجة الحرارة معكوس، فتقع النجوم الأسخن على اليسار.",
      },
    },
    {
      id: "q2",
      prompt: { en: "Where do most stars, including the Sun, lie?", ar: "أين تقع معظم النجوم، ومنها الشمس؟" },
      options: [
        { en: "Among the white dwarfs", ar: "بين الأقزام البيضاء" },
        { en: "On the main sequence", ar: "على النسق الرئيسي" },
        { en: "Among the supergiants", ar: "بين العمالقة الفائقة" },
        { en: "Spread evenly over the diagram", ar: "موزّعة بالتساوي على المخطط" },
      ],
      correct: 1,
      explanation: {
        en: "Stars spend most of their lives fusing hydrogen in their cores, which is what places them on the main sequence.",
        ar: "تقضي النجوم معظم حياتها في دمج الهيدروجين في لبّها، وهذا ما يضعها على النسق الرئيسي.",
      },
    },
    {
      id: "q3",
      prompt: { en: "A star is in the lower left of the diagram. It is…", ar: "يقع نجم أسفل يسار المخطط. إنه…" },
      options: [
        { en: "Hot, dim and small — a white dwarf", ar: "ساخن وخافت وصغير — قزم أبيض" },
        { en: "Cool, bright and large — a red giant", ar: "بارد وساطع وكبير — عملاق أحمر" },
        { en: "Like the Sun", ar: "يشبه الشمس" },
        { en: "A very young star", ar: "نجم حديث جدًا" },
      ],
      correct: 0,
      explanation: {
        en: "Lower left means high temperature but low luminosity, which requires a very small surface: a white dwarf.",
        ar: "أسفل اليسار يعني درجة حرارة عالية ولمعانًا منخفضًا، وهذا يتطلّب سطحًا صغيرًا جدًا: قزم أبيض.",
      },
    },
    {
      id: "q4",
      prompt: { en: "What mainly decides where a star sits on the main sequence?", ar: "ما الذي يحدّد أساسًا موضع النجم على النسق الرئيسي؟" },
      options: [
        { en: "Its distance from Earth", ar: "بُعده عن الأرض" },
        { en: "Its mass", ar: "كتلته" },
        { en: "Its age", ar: "عمره" },
        { en: "Its colour in photographs", ar: "لونه في الصور" },
      ],
      correct: 1,
      explanation: {
        en: "More massive main-sequence stars are hotter and more luminous. Distance does not change luminosity, and age alone does not set the position.",
        ar: "نجوم النسق الرئيسي الأثقل أسخن وأعلى لمعانًا. والمسافة لا تغيّر اللمعان الذاتي، والعمر وحده لا يحدّد الموضع.",
      },
    },
    {
      id: "q5",
      prompt: {
        en: "Two stars sit at exactly the same point on the H–R diagram. What can you conclude?",
        ar: "نجمان يقعان عند النقطة نفسها تمامًا على مخطط H–R. ماذا تستنتج؟",
      },
      options: [
        { en: "They are the same age", ar: "لهما العمر نفسه" },
        { en: "They are next to each other in the sky", ar: "متجاوران في السماء" },
        { en: "They have the same temperature, luminosity and therefore radius", ar: "لهما درجة الحرارة واللمعان نفسهما، وبالتالي نصف القطر نفسه" },
        { en: "They are at the same distance from us", ar: "على المسافة نفسها منّا" },
      ],
      correct: 2,
      explanation: {
        en: "Same T and L gives the same R (from L = 4πR²σT⁴). Their age, sky position and distance can all differ.",
        ar: "تساوي T وL يعطي R نفسه (من L = 4πR²σT⁴). أما العمر والموضع في السماء والمسافة فقد تختلف كلها.",
      },
    },
  ],
  further: [
    { label: { en: "Mission: Stellar Detective", ar: "مهمة: المحقّق النجمي" }, href: "/missions/stellar-detective", external: false },
    { label: { en: "Star in a Box — Las Cumbres Observatory", ar: "Star in a Box — مرصد لاس كومبريس" }, href: "https://lco.global/education/activities/star-in-a-box/", external: true },
    { label: { en: "OpenStax Astronomy 2e — The Stars: A Celestial Census", ar: "OpenStax Astronomy 2e — النجوم: تعداد سماوي" }, href: "https://openstax.org/books/astronomy-2e/pages/preface", external: true },
  ],
  references: ["S01", "S12"],
  reviewNote: {
    en: "Draft content, awaiting science review and Arabic-language review before public release. Stellar values are approximate; Betelgeuse’s luminosity in particular varies between published estimates.",
    ar: "محتوى مسودة، بانتظار المراجعة العلمية ومراجعة اللغة العربية قبل النشر العام. قيم النجوم تقريبية؛ ويختلف لمعان منكب الجوزاء خاصة بين التقديرات المنشورة.",
  },
};
