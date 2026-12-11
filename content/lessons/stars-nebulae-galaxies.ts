import type { Lesson } from "./observing-the-sky";

export const starsNebulaeGalaxies: Lesson = {
  id: "LP01-U05-L01",
  number: 5,
  slug: "stars-nebulae-galaxies",
  pathSlug: "astronomy-foundations",
  unit: "U05",
  title: {
    en: "Stars, Nebulae and Galaxies",
    ar: "النجوم والسدم والمجرّات",
  },
  level: { en: "High-school beginner", ar: "مبتدئ — المرحلة الثانوية" },
  duration: { en: "30–40 minutes", ar: "30–40 دقيقة" },
  objectives: [
    { en: "Explain what a star is and where its energy comes from.", ar: "تفسير ماهية النجم ومصدر طاقته." },
    { en: "Distinguish a star, a planetary system, a nebula and a galaxy.", ar: "التمييز بين النجم والنظام الكوكبي والسديم والمجرّة." },
    { en: "Use the light-year and explain why we see distant objects as they were in the past.", ar: "استخدام السنة الضوئية وتفسير سبب رؤيتنا للأجرام البعيدة كما كانت في الماضي." },
    { en: "Place the Sun, the Milky Way and nearby galaxies on a scale of distance.", ar: "ترتيب الشمس ودرب التبانة والمجرّات القريبة على سلّم المسافات." },
  ],
  prerequisites: {
    en: "Lesson 4 (the Solar System and the astronomical unit).",
    ar: "الدرس الرابع (المجموعة الشمسية والوحدة الفلكية).",
  },
  sections: [
    {
      id: "question",
      heading: { en: "Start with a question", ar: "ابدأ بسؤال" },
      body: [
        {
          en: "On a dark night you can see a few thousand points of light, a faint misty band across the sky, and here and there a fuzzy patch. Are they all the same kind of thing at different distances — or completely different objects?",
          ar: "في ليلة مظلمة يمكنك أن ترى بضعة آلاف من النقاط المضيئة، وشريطًا ضبابيًا خافتًا يعبر السماء، وبقعًا باهتة هنا وهناك. فهل هي كلها نوع واحد من الأجرام على مسافات مختلفة — أم أجرام مختلفة تمامًا؟",
        },
      ],
    },
    {
      id: "stars",
      heading: { en: "Stars", ar: "النجوم" },
      body: [
        {
          en: "A star is a huge ball of hot gas held together by its own gravity. Deep in its core, nuclear fusion turns light elements into heavier ones — in the Sun, mostly hydrogen into helium — and releases the energy that makes the star shine. The Sun is a star; the other stars are suns, but much farther away.",
          ar: "النجم كرة هائلة من الغاز الساخن تتماسك بفعل جاذبيتها الذاتية. وفي أعماق لبّه يحوّل الاندماج النووي العناصر الخفيفة إلى عناصر أثقل — وفي الشمس يحوّل الهيدروجين في الغالب إلى هيليوم — فيطلق الطاقة التي تجعل النجم يتوهّج. الشمس نجم، والنجوم الأخرى شموس لكنها أبعد كثيرًا.",
        },
        {
          en: "Distances to stars are measured in light-years. One light-year is the distance light travels in a year, about 9.46 trillion km. The nearest star after the Sun, Proxima Centauri, is about 4.2 light-years away.",
          ar: "تُقاس المسافات إلى النجوم بالسنوات الضوئية. السنة الضوئية هي المسافة التي يقطعها الضوء في سنة، أي نحو 9.46 تريليون كيلومتر. وأقرب نجم بعد الشمس، بروكسيما قنطورس، يبعد نحو 4.2 سنة ضوئية.",
        },
      ],
    },
    {
      id: "systems",
      heading: { en: "Planetary systems", ar: "الأنظمة الكوكبية" },
      body: [
        {
          en: "A planetary system is a star (or several) with the planets and smaller bodies that orbit it. Our Solar System is one example. Astronomers have now confirmed thousands of planets around other stars, called exoplanets.",
          ar: "النظام الكوكبي نجم (أو عدة نجوم) مع الكواكب والأجرام الأصغر التي تدور حوله. ومجموعتنا الشمسية مثال على ذلك. وقد أكّد الفلكيون حتى الآن آلاف الكواكب حول نجوم أخرى، وتُسمّى الكواكب الخارجية.",
        },
      ],
    },
    {
      id: "nebulae",
      heading: { en: "Nebulae", ar: "السدم" },
      body: [
        {
          en: "A nebula is a cloud of gas and dust in space. Some glow because nearby hot stars energise their gas (emission nebulae, such as the Orion Nebula); some reflect starlight (reflection nebulae); some are dark clouds that block the light behind them. Many nebulae are places where new stars are forming.",
          ar: "السديم سحابة من الغاز والغبار في الفضاء. بعضها يتوهّج لأن نجومًا ساخنة قريبة تمنح غازه طاقة (سدم الانبعاث، مثل سديم الجبّار)، وبعضها يعكس ضوء النجوم (سدم الانعكاس)، وبعضها سحب مظلمة تحجب الضوء القادم من خلفها. وكثير من السدم أماكن تتكوّن فيها نجوم جديدة.",
        },
        {
          en: "Careful with names: a “planetary nebula” has nothing to do with planets. It is the glowing shell of gas thrown off by a dying Sun-like star; early telescopes made these shells look like small disks, like planets.",
          ar: "انتبه للأسماء: «السديم الكوكبي» لا علاقة له بالكواكب. إنه قشرة متوهّجة من الغاز يقذفها نجم يحتضر يشبه الشمس؛ وقد جعلت التلسكوبات القديمة هذه القشور تبدو أقراصًا صغيرة تشبه الكواكب.",
        },
      ],
    },
    {
      id: "galaxies",
      heading: { en: "Galaxies", ar: "المجرّات" },
      body: [
        {
          en: "A galaxy is an enormous system of stars, gas, dust and dark matter bound together by gravity. The Sun is one of hundreds of billions of stars in the Milky Way, a galaxy about 100,000 light-years across. The faint band across a dark sky is our edge-on view of its disk.",
          ar: "المجرّة نظام هائل من النجوم والغاز والغبار والمادة المظلمة تربطها الجاذبية. والشمس واحدة من مئات المليارات من النجوم في مجرّة درب التبانة، التي يبلغ قطرها نحو 100,000 سنة ضوئية. والشريط الخافت الذي يعبر السماء المظلمة هو منظرنا لقرص مجرّتنا من الجانب.",
        },
        {
          en: "The nearest large galaxy, Andromeda, is about 2.5 million light-years away. Its light left it about 2.5 million years ago, so we see Andromeda as it was then — looking far away is also looking back in time.",
          ar: "أقرب مجرّة كبيرة، أندروميدا (المرأة المسلسلة)، تبعد نحو 2.5 مليون سنة ضوئية. وقد غادرها ضوؤها قبل نحو 2.5 مليون سنة، فنحن نراها كما كانت حينها — فالنظر إلى البعيد نظر إلى الماضي أيضًا.",
        },
      ],
    },
  ],
  vocabulary: ["light-year", "nebula", "galaxy", "luminosity", "apparent-brightness"],
  workedExample: {
    heading: { en: "Worked example: how old is the light?", ar: "مثال محلول: كم عمر الضوء؟" },
    body: [
      {
        en: "Proxima Centauri is 4.2 light-years away, so its light took 4.2 years to reach us: we see it as it was 4.2 years ago.",
        ar: "يبعد بروكسيما قنطورس 4.2 سنة ضوئية، فقد احتاج ضوؤه 4.2 سنة ليصل إلينا: نحن نراه كما كان قبل 4.2 سنة.",
      },
      {
        en: "In kilometres: 4.2 × 9.46 trillion km ≈ 40 trillion km (4.0 × 10¹³ km) — about 270,000 times the Earth–Sun distance.",
        ar: "بالكيلومترات: 4.2 × 9.46 تريليون كم ≈ 40 تريليون كم (4.0 × 10¹³ كم) — أي نحو 270,000 ضعف المسافة بين الأرض والشمس.",
      },
      {
        en: "Andromeda at 2.5 million light-years is about 600,000 times farther than Proxima. The ladder of distances: AU for planets, light-years for stars, millions of light-years for galaxies.",
        ar: "أندروميدا على بُعد 2.5 مليون سنة ضوئية أبعد من بروكسيما بنحو 600,000 مرة. سلّم المسافات: الوحدة الفلكية للكواكب، والسنوات الضوئية للنجوم، وملايين السنوات الضوئية للمجرّات.",
      },
    ],
  },
  explore: {
    kind: "tools",
    tools: ["wwt", "star-in-a-box"],
    prompt: {
      en: "In WorldWide Telescope, find the Orion Nebula and the Andromeda Galaxy. Then open Star in a Box and follow how a star like the Sun changes over its life. Which objects are clouds, which are stars and which are whole galaxies?",
      ar: "في WorldWide Telescope ابحث عن سديم الجبّار ومجرّة أندروميدا. ثم افتح Star in a Box وتتبّع كيف يتغيّر نجم يشبه الشمس خلال حياته. أيّ الأجرام سحب، وأيّها نجوم، وأيّها مجرّات كاملة؟",
    },
  },
  activity: {
    link: { label: { en: "WorldWide Telescope (official)", ar: "WorldWide Telescope (الرسمي)" }, href: "https://www.worldwidetelescope.org/About/WebClient" },
    heading: { en: "Try it: sort the sky", ar: "نشاط: صنّف السماء" },
    intro: {
      en: "Look up five objects and sort each one into star, nebula, planetary system or galaxy, with its distance.",
      ar: "ابحث عن خمسة أجرام وصنّف كلًّا منها إلى نجم أو سديم أو نظام كوكبي أو مجرّة، مع ذكر بُعده.",
    },
    steps: [
      { en: "Choose: Sirius, the Orion Nebula, the Andromeda Galaxy, the Pleiades, and the Solar System.", ar: "اختر: الشِّعرى اليمانية، وسديم الجبّار، ومجرّة أندروميدا، والثريا، والمجموعة الشمسية." },
      { en: "For each, write what type of object it is.", ar: "اكتب لكل منها نوع الجرم." },
      { en: "Find its approximate distance and the unit (AU, light-years or millions of light-years).", ar: "ابحث عن بُعده التقريبي والوحدة المناسبة (وحدة فلكية، أو سنة ضوئية، أو ملايين السنين الضوئية)." },
      { en: "Order them from nearest to farthest.", ar: "رتّبها من الأقرب إلى الأبعد." },
      { en: "Write how long ago the light you see left the farthest one.", ar: "اكتب منذ كم من الزمن غادر الضوءُ الذي تراه أبعدَها." },
    ],
  },
  observationFields: [
    { id: "o1", label: { en: "Object 1 — type and distance", ar: "الجرم 1 — النوع والبُعد" } },
    { id: "o2", label: { en: "Object 2 — type and distance", ar: "الجرم 2 — النوع والبُعد" } },
    { id: "o3", label: { en: "Object 3 — type and distance", ar: "الجرم 3 — النوع والبُعد" } },
    { id: "o4", label: { en: "Object 4 — type and distance", ar: "الجرم 4 — النوع والبُعد" } },
    { id: "o5", label: { en: "Object 5 — type and distance", ar: "الجرم 5 — النوع والبُعد" } },
    { id: "tool", label: { en: "Sources or tool used", ar: "المصادر أو الأداة المستخدمة" } },
    { id: "observed", label: { en: "Nearest to farthest", ar: "من الأقرب إلى الأبعد" } },
    { id: "inferred", label: { en: "How old is the light from the farthest?", ar: "كم عمر الضوء القادم من الأبعد؟" } },
  ],
  misconceptions: [
    { en: "“Shooting stars” are not stars; they are meteors — small particles burning up in Earth’s atmosphere.", ar: "«الشهب» ليست نجومًا؛ إنها نيازك صغيرة تحترق في الغلاف الجوي للأرض." },
    { en: "A planetary nebula is not related to planets; it comes from a dying star.", ar: "السديم الكوكبي لا علاقة له بالكواكب؛ إنه ناتج عن نجم يحتضر." },
    { en: "The Solar System is not a galaxy; it is one small planetary system inside the Milky Way.", ar: "المجموعة الشمسية ليست مجرّة؛ إنها نظام كوكبي صغير داخل درب التبانة." },
    { en: "A light-year measures distance, not time.", ar: "السنة الضوئية تقيس المسافة، لا الزمن." },
  ],
  quiz: [
    {
      id: "q1",
      prompt: { en: "Where does a star’s energy come from?", ar: "من أين تأتي طاقة النجم؟" },
      options: [
        { en: "Burning, like a fire", ar: "الاحتراق، مثل النار" },
        { en: "Nuclear fusion in its core", ar: "الاندماج النووي في لبّه" },
        { en: "Reflected light from planets", ar: "ضوء منعكس من الكواكب" },
        { en: "Electricity from its magnetic field", ar: "كهرباء من مجاله المغناطيسي" },
      ],
      correct: 1,
      explanation: {
        en: "In a star’s core, nuclear fusion turns light elements into heavier ones and releases energy. It is not chemical burning.",
        ar: "في لبّ النجم يحوّل الاندماج النووي العناصر الخفيفة إلى عناصر أثقل ويطلق الطاقة. وليس احتراقًا كيميائيًا.",
      },
    },
    {
      id: "q2",
      prompt: { en: "What is a light-year?", ar: "ما السنة الضوئية؟" },
      options: [
        { en: "The time light takes to reach Earth from the Sun", ar: "الزمن الذي يستغرقه الضوء من الشمس إلى الأرض" },
        { en: "The distance light travels in one year", ar: "المسافة التي يقطعها الضوء في سنة واحدة" },
        { en: "One year on another planet", ar: "سنة واحدة على كوكب آخر" },
        { en: "The age of a star", ar: "عمر النجم" },
      ],
      correct: 1,
      explanation: {
        en: "A light-year is a distance: about 9.46 trillion km, the distance light covers in one year.",
        ar: "السنة الضوئية مسافة: نحو 9.46 تريليون كم، وهي المسافة التي يقطعها الضوء في سنة.",
      },
    },
    {
      id: "q3",
      prompt: { en: "What is a nebula?", ar: "ما السديم؟" },
      options: [
        { en: "A cloud of gas and dust in space", ar: "سحابة من الغاز والغبار في الفضاء" },
        { en: "A small galaxy", ar: "مجرّة صغيرة" },
        { en: "A planet without a star", ar: "كوكب بلا نجم" },
        { en: "A bright comet", ar: "مذنّب لامع" },
      ],
      correct: 0,
      explanation: {
        en: "Nebulae are clouds of gas and dust. Some glow, some reflect starlight and some are dark; many are where stars form.",
        ar: "السدم سحب من الغاز والغبار. بعضها يتوهّج، وبعضها يعكس ضوء النجوم، وبعضها مظلم؛ وكثير منها أماكن لتكوّن النجوم.",
      },
    },
    {
      id: "q4",
      prompt: { en: "Which list is in order from smallest to largest?", ar: "أيّ قائمة مرتّبة من الأصغر إلى الأكبر؟" },
      options: [
        { en: "Galaxy, star, planetary system", ar: "مجرّة، نجم، نظام كوكبي" },
        { en: "Star, planetary system, galaxy", ar: "نجم، نظام كوكبي، مجرّة" },
        { en: "Planetary system, galaxy, star", ar: "نظام كوكبي، مجرّة، نجم" },
        { en: "Galaxy, planetary system, star", ar: "مجرّة، نظام كوكبي، نجم" },
      ],
      correct: 1,
      explanation: {
        en: "A planetary system contains a star and its planets, and a galaxy contains billions of stars and their systems.",
        ar: "النظام الكوكبي يضم نجمًا وكواكبه، والمجرّة تضم مليارات النجوم وأنظمتها.",
      },
    },
    {
      id: "q5",
      prompt: {
        en: "Andromeda is about 2.5 million light-years away. What does that tell you about the light we see from it?",
        ar: "تبعد أندروميدا نحو 2.5 مليون سنة ضوئية. ماذا يخبرك ذلك عن الضوء الذي نراه منها؟",
      },
      options: [
        { en: "It left Andromeda about 2.5 million years ago", ar: "غادر أندروميدا قبل نحو 2.5 مليون سنة" },
        { en: "It arrives instantly", ar: "يصل لحظيًا" },
        { en: "Andromeda is 2.5 million years old", ar: "عمر أندروميدا 2.5 مليون سنة" },
        { en: "Andromeda is inside the Milky Way", ar: "أندروميدا داخل درب التبانة" },
      ],
      correct: 0,
      explanation: {
        en: "Light needs one year to cross each light-year, so we see Andromeda as it was about 2.5 million years ago. That is its distance, not its age.",
        ar: "يحتاج الضوء سنة لقطع كل سنة ضوئية، فنحن نرى أندروميدا كما كانت قبل نحو 2.5 مليون سنة. هذا بُعدها، لا عمرها.",
      },
    },
  ],
  further: [
    { label: { en: "WorldWide Telescope web client", ar: "عميل الويب لـ WorldWide Telescope" }, href: "https://www.worldwidetelescope.org/About/WebClient", external: true },
    { label: { en: "Star in a Box — Las Cumbres Observatory", ar: "Star in a Box — مرصد لاس كومبريس" }, href: "https://lco.global/education/activities/star-in-a-box/", external: true },
    { label: { en: "Next path: Introduction to Astrophysics", ar: "المسار التالي: مدخل إلى الفيزياء الفلكية" }, href: "/academy/intro-astrophysics", external: false },
  ],
  references: ["S01", "S10", "S12", "S13"],
  reviewNote: {
    en: "Draft content, awaiting science review and Arabic-language review before public release. Distances are rounded teaching values.",
    ar: "محتوى مسودة، بانتظار المراجعة العلمية ومراجعة اللغة العربية قبل النشر العام. المسافات قيم تعليمية مقرّبة.",
  },
};
