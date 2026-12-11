import type { Lesson } from "./observing-the-sky";

export const luminosityAndBrightness: Lesson = {
  id: "LP02-U04-L01",
  number: 4,
  slug: "luminosity-and-brightness",
  pathSlug: "intro-astrophysics",
  unit: "U04",
  title: {
    en: "Luminosity and Brightness: How Bright Is a Star Really?",
    ar: "اللمعان الذاتي والسطوع الظاهري: ما مدى سطوع النجم حقًّا؟",
  },
  level: { en: "High-school intermediate", ar: "متوسط — المرحلة الثانوية" },
  duration: { en: "35–45 minutes", ar: "35–45 دقيقة" },
  objectives: [
    { en: "Distinguish a star’s luminosity from its apparent brightness.", ar: "التمييز بين اللمعان الذاتي للنجم وسطوعه الظاهري." },
    { en: "Use the inverse-square law b = L / (4πd²).", ar: "استخدام قانون التربيع العكسي b = L / (4πd²)." },
    { en: "Explain what the magnitude scale measures and why it runs “backwards”.", ar: "تفسير ما يقيسه مقياس القدر ولماذا يسير «بالعكس»." },
    { en: "Relate luminosity to a star’s size and temperature.", ar: "ربط اللمعان الذاتي بحجم النجم ودرجة حرارته." },
  ],
  prerequisites: {
    en: "Lesson 3 of this path (temperature and the Stefan–Boltzmann law).",
    ar: "الدرس الثالث من هذا المسار (درجة الحرارة وقانون ستيفان–بولتزمان).",
  },
  sections: [
    {
      id: "question",
      heading: { en: "Start with a question", ar: "ابدأ بسؤال" },
      body: [
        {
          en: "A torch held close to your face looks dazzling; a stadium floodlight far away looks dim. Which one is really more powerful? Stars raise the same problem: a star can look bright because it is powerful, or simply because it is close.",
          ar: "مصباح يدوي قريب من وجهك يبدو مبهرًا، وكشّاف ملعب بعيد يبدو خافتًا. فأيّهما أقوى حقًّا؟ تطرح النجوم المشكلة نفسها: قد يبدو النجم ساطعًا لأنه قوي، أو لمجرد أنه قريب.",
        },
      ],
    },
    {
      id: "two",
      heading: { en: "Two different quantities", ar: "كمّيتان مختلفتان" },
      body: [
        {
          en: "Luminosity L is the total power a star emits, in watts. It is a property of the star and does not depend on where we stand. The Sun’s luminosity is about 3.83 × 10²⁶ W, often written 1 L☉.",
          ar: "اللمعان الذاتي L هو القدرة الكلية التي يُصدرها النجم، بالواط. وهو خاصية للنجم لا تعتمد على موقعنا. لمعان الشمس نحو 3.83 × 10²⁶ واط، ويُكتب غالبًا 1 L☉.",
        },
        {
          en: "Apparent brightness b is the power we receive per square metre, in W/m². It depends on both the luminosity and the distance.",
          ar: "السطوع الظاهري b هو القدرة التي نستقبلها على كل متر مربع، بوحدة واط/م². وهو يعتمد على اللمعان الذاتي وعلى المسافة معًا.",
        },
      ],
    },
    {
      id: "inverse",
      heading: { en: "The inverse-square law", ar: "قانون التربيع العكسي" },
      body: [
        {
          en: "A star’s light spreads out over a sphere of area 4πd² as it travels. So the brightness at distance d is b = L / (4πd²). At twice the distance the same light covers four times the area, so the star looks four times dimmer; at ten times the distance, a hundred times dimmer.",
          ar: "ينتشر ضوء النجم أثناء انتقاله على سطح كرة مساحتها 4πd². لذلك يكون السطوع على مسافة d هو b = L / (4πd²). عند ضعف المسافة يغطي الضوء نفسه أربعة أضعاف المساحة، فيبدو النجم أخفت أربع مرات؛ وعند عشرة أضعاف المسافة يبدو أخفت مئة مرة.",
        },
        {
          en: "This works in both directions: if we can measure a star’s brightness and its distance, we can calculate its luminosity, L = 4πd² b.",
          ar: "وهذا يعمل في الاتجاهين: إذا استطعنا قياس سطوع النجم وبُعده، أمكننا حساب لمعانه الذاتي L = 4πd² b.",
        },
      ],
    },
    {
      id: "magnitudes",
      heading: { en: "Magnitudes", ar: "الأقدار" },
      body: [
        {
          en: "Astronomers often describe brightness with the magnitude scale, which comes from ancient Greek star catalogues. Smaller numbers mean brighter stars, and very bright objects have negative magnitudes (Sirius ≈ −1.5). A difference of 5 magnitudes is exactly a factor of 100 in brightness.",
          ar: "كثيرًا ما يصف الفلكيون السطوع بمقياس القدر، المأخوذ من فهارس النجوم الإغريقية القديمة. الأرقام الأصغر تعني نجومًا أسطع، والأجرام الساطعة جدًا أقدارها سالبة (الشعرى اليمانية ≈ −1.5). والفرق بمقدار 5 أقدار يعادل تمامًا عامل 100 في السطوع.",
        },
      ],
    },
    {
      id: "size",
      heading: { en: "Size and temperature set luminosity", ar: "الحجم ودرجة الحرارة يحدّدان اللمعان" },
      body: [
        {
          en: "Combining Lesson 3 with the area of a sphere gives L = 4πR²σT⁴. A star can be very luminous because it is very hot, because it is very large, or both. Two stars with the same temperature but different luminosities must have different sizes.",
          ar: "بالجمع بين الدرس الثالث ومساحة سطح الكرة نحصل على L = 4πR²σT⁴. قد يكون النجم شديد اللمعان لأنه ساخن جدًا، أو لأنه كبير جدًا، أو للسببين معًا. ونجمان لهما درجة الحرارة نفسها ولمعانان مختلفان لا بدّ أن يختلفا في الحجم.",
        },
      ],
    },
  ],
  vocabulary: ["luminosity", "apparent-brightness", "inverse-square-law", "magnitude"],
  workedExample: {
    heading: { en: "Worked example: sunlight at Earth and at Mars", ar: "مثال محلول: ضوء الشمس عند الأرض وعند المريخ" },
    body: [
      {
        en: "At Earth, d = 1.496 × 10¹¹ m, so 4πd² ≈ 2.81 × 10²³ m².",
        ar: "عند الأرض d = 1.496 × 10¹¹ م، إذن 4πd² ≈ 2.81 × 10²³ م².",
      },
      {
        en: "b = 3.83 × 10²⁶ ÷ 2.81 × 10²³ ≈ 1,360 W/m². This is the measured “solar constant” above the atmosphere.",
        ar: "b = 3.83 × 10²⁶ ÷ 2.81 × 10²³ ≈ 1,360 واط/م². وهذا هو «الثابت الشمسي» المقيس فوق الغلاف الجوي.",
      },
      {
        en: "Mars is 1.52 times farther away, so it receives 1,360 ÷ 1.52² ≈ 590 W/m² — less than half of what Earth gets.",
        ar: "المريخ أبعد 1.52 مرة، فيستقبل 1,360 ÷ 1.52² ≈ 590 واط/م² — أقل من نصف ما تستقبله الأرض.",
      },
    ],
  },
  explore: {
    kind: "tools",
    tools: ["naap", "stellarium"],
    prompt: {
      en: "In Stellarium, click Sirius, Rigel and Deneb and note each star’s apparent magnitude and distance. Which looks brightest — and which is really the most luminous?",
      ar: "في Stellarium، انقر على الشعرى اليمانية ورِجل الجبّار وذنب الدجاجة، وسجّل القدر الظاهري والمسافة لكل نجم. أيّها يبدو الأسطع — وأيّها الأعلى لمعانًا ذاتيًا حقًّا؟",
    },
  },
  activity: {
    link: { label: { en: "Official Stellarium guide", ar: "دليل Stellarium الرسمي" }, href: "https://stellarium.org/guide/" },
    heading: { en: "Try it: bright-looking or truly bright?", ar: "نشاط: يبدو ساطعًا أم ساطع حقًّا؟" },
    intro: {
      en: "Compare three stars using approximate catalogue values.",
      ar: "قارن ثلاثة نجوم باستخدام قيم تقريبية من الفهارس.",
    },
    steps: [
      { en: "Sirius: about 8.6 light-years away, about 25 L☉.", ar: "الشعرى اليمانية: على بُعد نحو 8.6 سنة ضوئية، ولمعانها نحو 25 L☉." },
      { en: "Rigel: about 860 light-years away, about 100,000 L☉ or more.", ar: "رِجل الجبّار: على بُعد نحو 860 سنة ضوئية، ولمعانه نحو 100,000 L☉ أو أكثر." },
      { en: "Calculate L ÷ d² for each (use light-years and L☉) to compare their brightness.", ar: "احسب L ÷ d² لكل منهما (بالسنوات الضوئية وL☉) لمقارنة سطوعهما." },
      { en: "Which looks brighter from Earth? Check with their magnitudes in Stellarium.", ar: "أيّهما يبدو أسطع من الأرض؟ تحقّق بمقارنة قدريهما في Stellarium." },
      { en: "Explain in one sentence why the brightest-looking star is not the most luminous one.", ar: "فسّر في جملة واحدة لماذا لا يكون النجم الأسطع ظاهريًا هو الأعلى لمعانًا ذاتيًا." },
    ],
  },
  observationFields: [
    { id: "sirius", label: { en: "Sirius — L ÷ d²", ar: "الشعرى اليمانية — L ÷ d²" } },
    { id: "rigel", label: { en: "Rigel — L ÷ d²", ar: "رِجل الجبّار — L ÷ d²" } },
    { id: "mags", label: { en: "Magnitudes read in Stellarium", ar: "الأقدار المقروءة في Stellarium" } },
    { id: "tool", label: { en: "Tool and version", ar: "الأداة والإصدار" } },
    { id: "observed", label: { en: "Which looks brighter from Earth", ar: "أيّهما يبدو أسطع من الأرض" } },
    { id: "inferred", label: { en: "Why the brightest-looking is not the most luminous", ar: "لماذا لا يكون الأسطع ظاهريًا هو الأعلى لمعانًا" } },
  ],
  misconceptions: [
    { en: "The brightest stars in our sky are not necessarily the most powerful; many are simply nearby.", ar: "ألمع النجوم في سمائنا ليست بالضرورة الأقوى؛ فكثير منها قريب فحسب." },
    { en: "A larger magnitude number means a fainter star, not a brighter one.", ar: "رقم القدر الأكبر يعني نجمًا أخفت، لا أسطع." },
    { en: "Brightness does not fall in proportion to distance; it falls with the square of distance.", ar: "السطوع لا يتناقص بنسبة المسافة؛ بل بمربّعها." },
    { en: "The Sun is not an unusually powerful star; it only looks so bright because it is so close.", ar: "الشمس ليست نجمًا قويًا على نحو استثنائي؛ إنها تبدو ساطعة جدًا لأنها قريبة جدًا." },
  ],
  quiz: [
    {
      id: "q1",
      prompt: { en: "Which quantity does NOT depend on the observer’s distance?", ar: "أيّ الكميات لا تعتمد على بُعد الراصد؟" },
      options: [
        { en: "Apparent brightness", ar: "السطوع الظاهري" },
        { en: "Apparent magnitude", ar: "القدر الظاهري" },
        { en: "Luminosity", ar: "اللمعان الذاتي" },
        { en: "The power received per square metre", ar: "القدرة المستقبَلة لكل متر مربع" },
      ],
      correct: 2,
      explanation: {
        en: "Luminosity is the star’s total power output. The other three all describe what arrives at the observer.",
        ar: "اللمعان الذاتي هو القدرة الكلية للنجم. أما الكميات الثلاث الأخرى فتصف كلها ما يصل إلى الراصد.",
      },
    },
    {
      id: "q2",
      prompt: { en: "A star is moved three times farther away. Its apparent brightness becomes…", ar: "نُقل نجم إلى ثلاثة أضعاف بُعده. يصبح سطوعه الظاهري…" },
      options: [
        { en: "1/3", ar: "الثلث" },
        { en: "1/6", ar: "السدس" },
        { en: "1/9", ar: "التُّسع" },
        { en: "Unchanged", ar: "دون تغيير" },
      ],
      correct: 2,
      explanation: {
        en: "Inverse-square law: brightness ∝ 1/d², and 1/3² = 1/9.",
        ar: "قانون التربيع العكسي: السطوع ∝ 1/d²، و1/3² = 1/9.",
      },
    },
    {
      id: "q3",
      prompt: { en: "Star A has magnitude 1 and star B has magnitude 6. Which is true?", ar: "قدر النجم A يساوي 1 وقدر النجم B يساوي 6. أيّ العبارات صحيحة؟" },
      options: [
        { en: "B looks 100 times brighter than A", ar: "B يبدو أسطع من A بمئة مرة" },
        { en: "A looks 100 times brighter than B", ar: "A يبدو أسطع من B بمئة مرة" },
        { en: "A looks 5 times brighter than B", ar: "A يبدو أسطع من B بخمس مرات" },
        { en: "They look equally bright", ar: "يبدوان بالسطوع نفسه" },
      ],
      correct: 1,
      explanation: {
        en: "Smaller magnitude means brighter, and a 5-magnitude difference is a factor of 100.",
        ar: "القدر الأصغر يعني أسطع، والفرق بمقدار 5 أقدار يعادل عامل 100.",
      },
    },
    {
      id: "q4",
      prompt: {
        en: "Two stars have the same temperature, but one is 100 times more luminous. How do their radii compare?",
        ar: "نجمان لهما درجة الحرارة نفسها، لكن أحدهما أعلى لمعانًا بمئة مرة. كيف يقارن نصفا قطريهما؟",
      },
      options: [
        { en: "The same", ar: "متساويان" },
        { en: "10 times larger", ar: "أكبر 10 مرات" },
        { en: "100 times larger", ar: "أكبر 100 مرة" },
        { en: "10,000 times larger", ar: "أكبر 10,000 مرة" },
      ],
      correct: 1,
      explanation: {
        en: "L = 4πR²σT⁴ with T fixed, so L ∝ R². 100 times the luminosity needs √100 = 10 times the radius.",
        ar: "L = 4πR²σT⁴ مع ثبات T، إذن L ∝ R². ولمعان أكبر بمئة مرة يتطلّب نصف قطر أكبر بـ √100 = 10 مرات.",
      },
    },
    {
      id: "q5",
      prompt: { en: "Why does Sirius look brighter than Rigel?", ar: "لماذا تبدو الشعرى اليمانية أسطع من رِجل الجبّار؟" },
      options: [
        { en: "Sirius is more luminous", ar: "لأن الشعرى أعلى لمعانًا ذاتيًا" },
        { en: "Sirius is much closer", ar: "لأن الشعرى أقرب بكثير" },
        { en: "Rigel is hidden by dust", ar: "لأن الغبار يحجب رِجل الجبّار" },
        { en: "Sirius is hotter", ar: "لأن الشعرى أسخن" },
      ],
      correct: 1,
      explanation: {
        en: "Rigel is thousands of times more luminous, but about 100 times farther away, so its light is spread over about 10,000 times more area.",
        ar: "رِجل الجبّار أعلى لمعانًا بآلاف المرات، لكنه أبعد بنحو 100 مرة، فينتشر ضوؤه على مساحة أكبر بنحو 10,000 مرة.",
      },
    },
  ],
  further: [
    { label: { en: "NAAP Astronomy Labs", ar: "مختبرات NAAP الفلكية" }, href: "https://astro.unl.edu/naap/", external: true },
    { label: { en: "OpenStax Astronomy 2e — Analyzing Starlight", ar: "OpenStax Astronomy 2e — تحليل ضوء النجوم" }, href: "https://openstax.org/books/astronomy-2e/pages/preface", external: true },
    { label: { en: "Next: the H–R diagram", ar: "التالي: مخطط H–R" }, href: "/learn/hr-diagram", external: false },
  ],
  references: ["S01", "S05"],
  reviewNote: {
    en: "Draft content, awaiting science review and Arabic-language review before public release. Star distances and luminosities are approximate; published values vary between catalogues.",
    ar: "محتوى مسودة، بانتظار المراجعة العلمية ومراجعة اللغة العربية قبل النشر العام. مسافات النجوم ولمعانها قيم تقريبية؛ وتختلف القيم المنشورة بين الفهارس.",
  },
};
