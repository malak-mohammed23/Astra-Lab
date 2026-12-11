import type { Lesson } from "./observing-the-sky";

export const solarSystemScale: Lesson = {
  id: "LP01-U04-L01",
  number: 4,
  slug: "solar-system-scale",
  pathSlug: "astronomy-foundations",
  unit: "U04",
  title: {
    en: "The Solar System: Its Members and Its True Scale",
    ar: "المجموعة الشمسية: أعضاؤها وحجمها الحقيقي",
  },
  level: { en: "High-school beginner", ar: "مبتدئ — المرحلة الثانوية" },
  duration: { en: "30–40 minutes", ar: "30–40 دقيقة" },
  objectives: [
    { en: "Classify Solar System objects: planets, dwarf planets, moons, asteroids and comets.", ar: "تصنيف أجرام المجموعة الشمسية: الكواكب، والكواكب القزمة، والأقمار، والكويكبات، والمذنّبات." },
    { en: "Use the astronomical unit (AU) to compare distances.", ar: "استخدام الوحدة الفلكية (AU) لمقارنة المسافات." },
    { en: "Build a scale model and explain why most diagrams are not to scale.", ar: "بناء نموذج بمقياس رسم وتفسير سبب عدم التزام معظم الرسوم بالمقياس الصحيح." },
    { en: "Correct common misconceptions about distance and the seasons.", ar: "تصحيح مفاهيم خاطئة شائعة عن المسافات والفصول." },
  ],
  prerequisites: {
    en: "Basic multiplication and division; scientific notation helps.",
    ar: "الضرب والقسمة الأساسيان؛ ويفيد الترميز العلمي.",
  },
  sections: [
    {
      id: "question",
      heading: { en: "Start with a question", ar: "ابدأ بسؤال" },
      body: [
        {
          en: "Most pictures of the Solar System show planets lined up close together, almost touching the Sun. If you drew them at their real sizes and distances on one page, what would you see?",
          ar: "تُظهر معظم صور المجموعة الشمسية الكواكب مصطفّة متقاربة، وتكاد تلامس الشمس. لو رسمتها بأحجامها ومسافاتها الحقيقية على صفحة واحدة، فماذا سترى؟",
        },
      ],
    },
    {
      id: "members",
      heading: { en: "Who lives in the Solar System?", ar: "مَن يسكن المجموعة الشمسية؟" },
      body: [
        {
          en: "The Sun is a star holding about 99.8% of the Solar System’s mass. Eight planets orbit it: four small rocky planets (Mercury, Venus, Earth, Mars) and four giant planets — the gas giants Jupiter and Saturn and the ice giants Uranus and Neptune.",
          ar: "الشمس نجم يحتوي نحو 99.8% من كتلة المجموعة الشمسية. ويدور حولها ثمانية كواكب: أربعة كواكب صخرية صغيرة (عطارد، والزهرة، والأرض، والمريخ) وأربعة كواكب عملاقة — العملاقان الغازيان المشتري وزحل، والعملاقان الجليديان أورانوس ونبتون.",
        },
        {
          en: "Dwarf planets such as Pluto and Ceres orbit the Sun and are round, but they have not cleared their orbital neighbourhood. Moons orbit planets. Asteroids are rocky or metallic bodies, many in the main belt between Mars and Jupiter. Comets are icy bodies; when they come close to the Sun they can grow a glowing coma and tails.",
          ar: "الكواكب القزمة مثل بلوتو وسيريس تدور حول الشمس وشكلها كروي، لكنها لم تُخلِ جوار مدارها. والأقمار تدور حول الكواكب. والكويكبات أجرام صخرية أو معدنية، يقع كثير منها في الحزام الرئيسي بين المريخ والمشتري. أما المذنّبات فأجرام جليدية؛ عندما تقترب من الشمس قد تتكوّن لها هالة متوهّجة وذيول.",
        },
      ],
    },
    {
      id: "au",
      heading: { en: "A ruler for the Solar System: the AU", ar: "مسطرة المجموعة الشمسية: الوحدة الفلكية" },
      body: [
        {
          en: "Kilometres become awkward at this scale, so astronomers use the astronomical unit: 1 AU ≈ 149.6 million km, about the average Earth–Sun distance. Jupiter is about 5.2 AU from the Sun and Neptune about 30 AU.",
          ar: "تصبح الكيلومترات غير عملية عند هذا المقياس، لذا يستخدم الفلكيون الوحدة الفلكية: 1 AU ≈ 149.6 مليون كيلومتر، وهي تقريبًا متوسط المسافة بين الأرض والشمس. يبعد المشتري عن الشمس نحو 5.2 وحدة فلكية، ونبتون نحو 30 وحدة فلكية.",
        },
        {
          en: "Light, the fastest thing there is, takes about 8.3 minutes to travel 1 AU. We always see the Sun as it was a little over 8 minutes ago.",
          ar: "الضوء، أسرع شيء في الكون، يحتاج نحو 8.3 دقيقة ليقطع وحدة فلكية واحدة. فنحن نرى الشمس دائمًا كما كانت قبل ما يزيد قليلًا على 8 دقائق.",
        },
      ],
    },
    {
      id: "scale",
      heading: { en: "Mostly empty space", ar: "معظمها فضاء فارغ" },
      body: [
        {
          en: "Shrink the Sun to a ball 1 metre across. On that scale Earth is a 9 mm peppercorn about 107 m away, Jupiter is a 10 cm ball about 560 m away, and Neptune is a 3.5 cm marble more than 3 km away. The nearest other star would be about 29,000 km away — more than twice Earth’s real diameter.",
          ar: "صغّر الشمس إلى كرة قطرها متر واحد. بهذا المقياس تصبح الأرض حبّة فلفل قطرها 9 مم على بُعد نحو 107 أمتار، ويصبح المشتري كرة قطرها 10 سم على بُعد نحو 560 مترًا، ونبتون كرية قطرها 3.5 سم على بُعد أكثر من 3 كيلومترات. أما أقرب نجم آخر فيكون على بُعد نحو 29,000 كيلومتر — أي أكثر من ضعف قطر الأرض الحقيقي.",
        },
        {
          en: "That is why diagrams cannot show sizes and distances on the same scale: if the planets were big enough to see, the page would need to be kilometres wide.",
          ar: "لهذا لا تستطيع الرسوم إظهار الأحجام والمسافات بالمقياس نفسه: لو كانت الكواكب كبيرة بما يكفي لتُرى، لاحتاجت الصفحة إلى عرض يبلغ كيلومترات.",
        },
      ],
    },
  ],
  vocabulary: ["astronomical-unit", "dwarf-planet", "asteroid", "comet", "light-year"],
  workedExample: {
    heading: { en: "Worked example: placing Earth in the model", ar: "مثال محلول: وضع الأرض في النموذج" },
    body: [
      {
        en: "Scale factor: the real Sun is about 1,392,700 km across and the model Sun is 1 m, so 1 m in the model stands for 1,392,700 km.",
        ar: "معامل المقياس: قطر الشمس الحقيقي نحو 1,392,700 كم وقطر شمس النموذج متر واحد، إذن كل متر في النموذج يمثّل 1,392,700 كم.",
      },
      {
        en: "Earth’s size: 12,742 km ÷ 1,392,700 km ≈ 0.0091 m ≈ 9 mm.",
        ar: "حجم الأرض: 12,742 كم ÷ 1,392,700 كم ≈ 0.0091 م ≈ 9 مم.",
      },
      {
        en: "Earth’s distance: 149,600,000 km ÷ 1,392,700 km ≈ 107 m. A peppercorn more than a football pitch away from a beach ball — that is the real Solar System.",
        ar: "بُعد الأرض: 149,600,000 كم ÷ 1,392,700 كم ≈ 107 أمتار. حبّة فلفل على بُعد أكثر من طول ملعب كرة قدم من كرة شاطئ — هذه هي المجموعة الشمسية الحقيقية.",
      },
    ],
  },
  explore: {
    kind: "tools",
    tools: ["nasa-eyes"],
    prompt: {
      en: "Open NASA’s Eyes on the Solar System. Zoom from Earth out to Neptune and compare how the view changes when the display switches between true scale and enlarged planets.",
      ar: "افتح «عيون ناسا على المجموعة الشمسية». كبّر وصغّر من الأرض حتى نبتون، وقارن كيف يتغيّر العرض بين المقياس الحقيقي والكواكب المكبّرة.",
    },
  },
  activity: {
    heading: { en: "Try it: build your own scale model", ar: "نشاط: ابنِ نموذجك بمقياس رسم" },
    intro: {
      en: "Use a calculator and the real values below to place four planets in a model where the Sun is 1 m across.",
      ar: "استخدم آلة حاسبة والقيم الحقيقية أدناه لوضع أربعة كواكب في نموذج قطر الشمس فيه متر واحد.",
    },
    steps: [
      { en: "Write the scale: 1 m = 1,392,700 km.", ar: "اكتب المقياس: 1 م = 1,392,700 كم." },
      { en: "Mars: diameter 6,779 km, distance 227.9 million km. Find its model size and distance.", ar: "المريخ: القطر 6,779 كم، والمسافة 227.9 مليون كم. احسب حجمه وبُعده في النموذج." },
      { en: "Saturn: diameter 116,460 km, distance 1,433 million km. Do the same.", ar: "زحل: القطر 116,460 كم، والمسافة 1,433 مليون كم. احسب الشيء نفسه." },
      { en: "Find a real place near you at each model distance (your street, a park, a nearby town).", ar: "ابحث عن مكان حقيقي قربك عند كل مسافة في النموذج (شارعك، حديقة، بلدة قريبة)." },
      { en: "Write one sentence about what surprised you, and one about why textbook diagrams look different.", ar: "اكتب جملة عمّا فاجأك، وأخرى عن سبب اختلاف رسوم الكتب." },
    ],
  },
  observationFields: [
    { id: "scale", label: { en: "Scale used", ar: "المقياس المستخدم" } },
    { id: "mars", label: { en: "Mars — model size and distance", ar: "المريخ — الحجم والبُعد في النموذج" } },
    { id: "saturn", label: { en: "Saturn — model size and distance", ar: "زحل — الحجم والبُعد في النموذج" } },
    { id: "places", label: { en: "Real places at those distances", ar: "أماكن حقيقية عند تلك المسافات" } },
    { id: "observed", label: { en: "What surprised me", ar: "ما الذي فاجأني" } },
    { id: "inferred", label: { en: "Why diagrams are not to scale", ar: "لماذا لا تلتزم الرسوم بالمقياس" } },
  ],
  misconceptions: [
    { en: "Solar System diagrams are almost never to scale; real distances are enormous compared with planet sizes.", ar: "رسوم المجموعة الشمسية لا تلتزم بالمقياس تقريبًا أبدًا؛ المسافات الحقيقية هائلة مقارنة بأحجام الكواكب." },
    { en: "Seasons are caused by the tilt of Earth’s axis, not by Earth’s distance from the Sun (Earth is closest to the Sun in early January).", ar: "سبب الفصول ميل محور الأرض، لا بُعدها عن الشمس (فالأرض تكون أقرب إلى الشمس في أوائل يناير)." },
    { en: "The asteroid belt is not crowded; spacecraft cross it without steering around rocks.", ar: "حزام الكويكبات ليس مزدحمًا؛ تعبره المركبات الفضائية دون أن تحتاج إلى المناورة حول الصخور." },
    { en: "Pluto did not disappear; since 2006 it has been classified as a dwarf planet.", ar: "بلوتو لم يختفِ؛ منذ عام 2006 يُصنَّف كوكبًا قزمًا." },
  ],
  quiz: [
    {
      id: "q1",
      prompt: { en: "Which of these is a dwarf planet?", ar: "أيّ هذه الأجرام كوكب قزم؟" },
      options: [
        { en: "Mars", ar: "المريخ" },
        { en: "Ceres", ar: "سيريس" },
        { en: "The Moon", ar: "القمر" },
        { en: "Halley’s Comet", ar: "مذنّب هالي" },
      ],
      correct: 1,
      explanation: {
        en: "Ceres orbits the Sun and is round but shares its orbit with many asteroids, so it is a dwarf planet. Mars is a planet, the Moon is a moon and Halley is a comet.",
        ar: "سيريس يدور حول الشمس وشكله كروي، لكنه يتقاسم مداره مع كويكبات كثيرة، لذلك هو كوكب قزم. المريخ كوكب، والقمر قمر تابع، وهالي مذنّب.",
      },
    },
    {
      id: "q2",
      prompt: { en: "About how long does sunlight take to reach Earth?", ar: "كم يستغرق ضوء الشمس تقريبًا ليصل إلى الأرض؟" },
      options: [
        { en: "Instantly", ar: "لحظيًا" },
        { en: "About 8 seconds", ar: "نحو 8 ثوانٍ" },
        { en: "About 8 minutes", ar: "نحو 8 دقائق" },
        { en: "About 8 hours", ar: "نحو 8 ساعات" },
      ],
      correct: 2,
      explanation: {
        en: "1 AU ≈ 149.6 million km and light travels about 300,000 km/s: 149,600,000 ÷ 300,000 ≈ 500 s ≈ 8.3 minutes.",
        ar: "1 AU ≈ 149.6 مليون كم، والضوء يقطع نحو 300,000 كم/ث: ‏149,600,000 ÷ 300,000 ≈ 500 ثانية ≈ 8.3 دقيقة.",
      },
    },
    {
      id: "q3",
      prompt: { en: "Where are most asteroids found?", ar: "أين توجد معظم الكويكبات؟" },
      options: [
        { en: "Between Mars and Jupiter", ar: "بين المريخ والمشتري" },
        { en: "Between Earth and the Moon", ar: "بين الأرض والقمر" },
        { en: "Inside the Sun", ar: "داخل الشمس" },
        { en: "Beyond the nearest star", ar: "خلف أقرب نجم" },
      ],
      correct: 0,
      explanation: {
        en: "Most known asteroids orbit in the main belt between Mars and Jupiter — and they are very widely spaced.",
        ar: "تدور معظم الكويكبات المعروفة في الحزام الرئيسي بين المريخ والمشتري — وهي متباعدة جدًا.",
      },
    },
    {
      id: "q4",
      prompt: { en: "What causes Earth’s seasons?", ar: "ما سبب الفصول على الأرض؟" },
      options: [
        { en: "Earth moving closer to and farther from the Sun", ar: "اقتراب الأرض من الشمس وابتعادها عنها" },
        { en: "The tilt of Earth’s axis", ar: "ميل محور الأرض" },
        { en: "The Moon’s phases", ar: "أطوار القمر" },
        { en: "Changes in the Sun’s brightness", ar: "تغيّر سطوع الشمس" },
      ],
      correct: 1,
      explanation: {
        en: "Earth’s tilted axis changes how high the Sun climbs and how long days are. Distance cannot be the cause: Earth is closest to the Sun during northern winter.",
        ar: "ميل محور الأرض يغيّر ارتفاع الشمس في السماء وطول النهار. ولا يمكن أن تكون المسافة هي السبب: فالأرض أقرب إلى الشمس في شتاء نصف الكرة الشمالي.",
      },
    },
    {
      id: "q5",
      prompt: {
        en: "In a model where the Sun is 1 m across, roughly how far away is Earth?",
        ar: "في نموذج قطر الشمس فيه متر واحد، كم تبعد الأرض تقريبًا؟",
      },
      options: [
        { en: "About 1 m", ar: "نحو متر واحد" },
        { en: "About 10 m", ar: "نحو 10 أمتار" },
        { en: "About 107 m", ar: "نحو 107 أمتار" },
        { en: "About 10 km", ar: "نحو 10 كيلومترات" },
      ],
      correct: 2,
      explanation: {
        en: "149,600,000 km ÷ 1,392,700 km per metre ≈ 107 m. The Earth–Sun distance is about 107 Sun-diameters.",
        ar: "149,600,000 كم ÷ 1,392,700 كم لكل متر ≈ 107 أمتار. أي إن المسافة بين الأرض والشمس تعادل نحو 107 أضعاف قطر الشمس.",
      },
    },
  ],
  further: [
    { label: { en: "NASA’s Eyes on the Solar System", ar: "عيون ناسا على المجموعة الشمسية" }, href: "https://science.nasa.gov/eyes/", external: true },
    { label: { en: "OpenStax Astronomy 2e — Other Worlds: The Solar System", ar: "OpenStax Astronomy 2e — عوالم أخرى: المجموعة الشمسية" }, href: "https://openstax.org/books/astronomy-2e/pages/preface", external: true },
    { label: { en: "Next: stars, nebulae and galaxies", ar: "التالي: النجوم والسدم والمجرّات" }, href: "/learn/stars-nebulae-galaxies", external: false },
  ],
  references: ["S01", "S09"],
  reviewNote: {
    en: "Draft content, awaiting science review and Arabic-language review before public release. Sizes and distances are rounded average values.",
    ar: "محتوى مسودة، بانتظار المراجعة العلمية ومراجعة اللغة العربية قبل النشر العام. الأحجام والمسافات قيم متوسطة مقرّبة.",
  },
};
