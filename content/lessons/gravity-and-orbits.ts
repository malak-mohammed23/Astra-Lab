import type { Lesson } from "./observing-the-sky";

export const gravityAndOrbits: Lesson = {
  id: "LP02-U01-L01",
  number: 1,
  slug: "gravity-and-orbits",
  pathSlug: "intro-astrophysics",
  unit: "U01",
  title: {
    en: "Gravity and Orbital Motion",
    ar: "الجاذبية والحركة المدارية",
  },
  level: { en: "High-school, beginner to intermediate", ar: "المرحلة الثانوية — من مبتدئ إلى متوسط" },
  duration: { en: "35–45 minutes", ar: "35–45 دقيقة" },
  objectives: [
    { en: "Use Newton’s law of gravitation to explain why planets orbit the Sun.", ar: "استخدام قانون نيوتن للجذب العام لتفسير سبب دوران الكواكب حول الشمس." },
    { en: "Explain an orbit as falling while moving sideways fast enough.", ar: "تفسير المدار بوصفه سقوطًا مع حركة جانبية سريعة بما يكفي." },
    { en: "Calculate a circular orbital speed and apply Kepler’s third law.", ar: "حساب سرعة مدار دائري وتطبيق قانون كبلر الثالث." },
    { en: "State the assumptions of an idealised two-body model.", ar: "ذكر افتراضات نموذج الجسمين المثالي." },
  ],
  prerequisites: {
    en: "Astronomy Foundations; basic algebra, square roots and powers.",
    ar: "مسار أساسيات علم الفلك؛ جبر أساسي، والجذور التربيعية والقوى.",
  },
  sections: [
    {
      id: "question",
      heading: { en: "Start with a question", ar: "ابدأ بسؤال" },
      body: [
        {
          en: "The Sun pulls on Earth all the time. So why doesn’t Earth fall into the Sun — and why doesn’t it fly away into space?",
          ar: "الشمس تجذب الأرض طوال الوقت. فلماذا لا تسقط الأرض في الشمس — ولماذا لا تنطلق بعيدًا في الفضاء؟",
        },
      ],
    },
    {
      id: "gravity",
      heading: { en: "Newton’s law of gravitation", ar: "قانون نيوتن للجذب العام" },
      body: [
        {
          en: "Every mass attracts every other mass. For two bodies of masses M and m separated by a distance r, the force is F = G M m / r², where G ≈ 6.674 × 10⁻¹¹ N·m²/kg². Double the distance and the force falls to one quarter: this is an inverse-square law.",
          ar: "كل كتلة تجذب كل كتلة أخرى. لجسمين كتلتاهما M وm تفصل بينهما مسافة r، تكون القوة F = G M m / r²، حيث G ≈ 6.674 × 10⁻¹¹ نيوتن·م²/كغ². ضاعِف المسافة تنخفض القوة إلى الربع: هذا قانون التربيع العكسي.",
        },
        {
          en: "Dividing by m gives the acceleration of the smaller body: a = G M / r². It does not depend on m — a feather and a planet at the same distance from the Sun fall towards it with the same acceleration.",
          ar: "بالقسمة على m نحصل على تسارع الجسم الأصغر: a = G M / r². وهو لا يعتمد على m — فالريشة والكوكب على المسافة نفسها من الشمس يسقطان نحوها بالتسارع نفسه.",
        },
      ],
    },
    {
      id: "falling",
      heading: { en: "An orbit is a fall that keeps missing", ar: "المدار سقوط لا يصيب هدفه" },
      body: [
        {
          en: "Newton imagined a cannon on a very high mountain. Fire the ball slowly and it falls to the ground nearby. Fire it faster and it lands farther away. Fire it fast enough and the ground curves away beneath it as quickly as it falls: the ball keeps falling but never lands. That is an orbit.",
          ar: "تخيّل نيوتن مدفعًا على قمة جبل شاهق جدًا. أطلِق القذيفة ببطء فتسقط على الأرض قريبًا. أطلِقها أسرع فتسقط أبعد. أطلِقها بسرعة كافية فينحني سطح الأرض تحتها بالمعدّل نفسه الذي تسقط به: تظل القذيفة تسقط لكنها لا تصل إلى الأرض أبدًا. هذا هو المدار.",
        },
        {
          en: "For a circular orbit of radius r the speed must be v = √(G M / r). Slower than this and the orbit becomes an ellipse that dips closer to the central body; faster, a stretched ellipse; at √2 times this speed (the escape speed) the body leaves and never returns.",
          ar: "للمدار الدائري الذي نصف قطره r يجب أن تكون السرعة v = √(G M / r). إذا كانت أبطأ صار المدار قطعًا ناقصًا يقترب أكثر من الجسم المركزي، وإذا كانت أسرع صار قطعًا ناقصًا ممطوطًا، وعند √2 ضعف هذه السرعة (سرعة الإفلات) يغادر الجسم ولا يعود.",
        },
      ],
    },
    {
      id: "kepler",
      heading: { en: "Kepler’s three laws", ar: "قوانين كبلر الثلاثة" },
      body: [
        {
          en: "Before Newton, Johannes Kepler found three patterns in careful observations of the planets: (1) each planet moves on an ellipse with the Sun at one focus; (2) a line from the Sun to the planet sweeps equal areas in equal times, so the planet moves faster near the Sun; (3) the square of the period is proportional to the cube of the orbit’s size.",
          ar: "قبل نيوتن، اكتشف يوهانس كبلر ثلاثة أنماط في الأرصاد الدقيقة للكواكب: (1) يتحرك كل كوكب على قطع ناقص تقع الشمس في إحدى بؤرتيه؛ (2) الخط الواصل بين الشمس والكوكب يمسح مساحات متساوية في أزمنة متساوية، فيتحرك الكوكب أسرع قرب الشمس؛ (3) مربع الدورة يتناسب مع مكعب حجم المدار.",
        },
        {
          en: "For planets around the Sun, with the period T in years and the semi-major axis a in AU, the third law is simply T² = a³. Newton later showed that all three laws follow from his law of gravitation.",
          ar: "للكواكب حول الشمس، إذا قيست الدورة T بالسنوات ونصف المحور الأكبر a بالوحدات الفلكية، يصبح القانون الثالث ببساطة T² = a³. وقد بيّن نيوتن لاحقًا أن القوانين الثلاثة كلها تنتج من قانونه للجذب.",
        },
      ],
    },
    {
      id: "model",
      heading: { en: "What the model leaves out", ar: "ما يُغفله النموذج" },
      body: [
        {
          en: "The two-body model treats the central mass as fixed and much heavier, ignores all other bodies, air drag, tides and relativity. It is very accurate for planets around the Sun, but no model is the real system — always state its assumptions next to its results.",
          ar: "يعامل نموذج الجسمين الكتلة المركزية على أنها ثابتة وأثقل كثيرًا، ويُهمل كل الأجسام الأخرى ومقاومة الهواء والمدّ والنسبية. إنه دقيق جدًا للكواكب حول الشمس، لكن لا نموذج يطابق النظام الحقيقي — فاذكر افتراضاته دائمًا بجانب نتائجه.",
        },
      ],
    },
  ],
  vocabulary: ["gravitational-parameter", "circular-speed", "escape-speed", "eccentricity", "periapsis"],
  workedExample: {
    heading: { en: "Worked example: Earth’s orbital speed and Jupiter’s year", ar: "مثال محلول: سرعة الأرض المدارية وسنة المشتري" },
    body: [
      {
        en: "For the Sun, G M ≈ 1.327 × 10²⁰ m³/s². Earth’s orbit has r ≈ 1.496 × 10¹¹ m.",
        ar: "للشمس، G M ≈ 1.327 × 10²⁰ م³/ث². ونصف قطر مدار الأرض r ≈ 1.496 × 10¹¹ م.",
      },
      {
        en: "v = √(1.327 × 10²⁰ ÷ 1.496 × 10¹¹) = √(8.87 × 10⁸) ≈ 2.98 × 10⁴ m/s — about 30 km/s.",
        ar: "v = √(1.327 × 10²⁰ ÷ 1.496 × 10¹¹) = √(8.87 × 10⁸) ≈ 2.98 × 10⁴ م/ث — أي نحو 30 كم/ث.",
      },
      {
        en: "Jupiter has a ≈ 5.2 AU. By Kepler’s third law T = √(5.2³) = √140.6 ≈ 11.9 years — close to the observed 11.86 years.",
        ar: "للمشتري a ≈ 5.2 وحدة فلكية. وبقانون كبلر الثالث T = √(5.2³) = √140.6 ≈ 11.9 سنة — قريب من القيمة المرصودة 11.86 سنة.",
      },
    ],
  },
  explore: {
    kind: "tools",
    tools: ["orbit-investigator", "naap"],
    prompt: {
      en: "Open the Orbit Investigator. Start at the circular speed, then try 80% and 120% of it, and finally √2 times it. Describe the shape of each path and compare the period you measure with Kepler’s third law.",
      ar: "افتح «محقّق المدارات». ابدأ بسرعة المدار الدائري، ثم جرّب 80% و120% منها، وأخيرًا √2 ضعفها. صِف شكل كل مسار، وقارن الدورة التي تقيسها بقانون كبلر الثالث.",
    },
  },
  activity: {
    heading: { en: "Try it: test Kepler’s third law", ar: "نشاط: اختبر قانون كبلر الثالث" },
    intro: {
      en: "Use real values for four planets and check whether T² = a³ holds.",
      ar: "استخدم قيمًا حقيقية لأربعة كواكب وتحقّق من صحة T² = a³.",
    },
    steps: [
      { en: "Mercury: a = 0.387 AU, T = 0.241 yr. Calculate a³ and T².", ar: "عطارد: a = 0.387 وحدة فلكية، T = 0.241 سنة. احسب a³ وT²." },
      { en: "Mars: a = 1.524 AU, T = 1.881 yr. Do the same.", ar: "المريخ: a = 1.524 وحدة فلكية، T = 1.881 سنة. احسب الشيء نفسه." },
      { en: "Saturn: a = 9.58 AU, T = 29.4 yr. Do the same.", ar: "زحل: a = 9.58 وحدة فلكية، T = 29.4 سنة. احسب الشيء نفسه." },
      { en: "Neptune: a = 30.07 AU, T = 164.8 yr. Do the same.", ar: "نبتون: a = 30.07 وحدة فلكية، T = 164.8 سنة. احسب الشيء نفسه." },
      { en: "Compute T² ÷ a³ for each planet. What do you notice, and what might cause small differences?", ar: "احسب T² ÷ a³ لكل كوكب. ماذا تلاحظ، وما الذي قد يسبّب الفروق الصغيرة؟" },
    ],
  },
  observationFields: [
    { id: "mercury", label: { en: "Mercury — a³ and T²", ar: "عطارد — a³ وT²" } },
    { id: "mars", label: { en: "Mars — a³ and T²", ar: "المريخ — a³ وT²" } },
    { id: "saturn", label: { en: "Saturn — a³ and T²", ar: "زحل — a³ وT²" } },
    { id: "neptune", label: { en: "Neptune — a³ and T²", ar: "نبتون — a³ وT²" } },
    { id: "observed", label: { en: "The ratio T² ÷ a³ for each planet", ar: "النسبة T² ÷ a³ لكل كوكب" } },
    { id: "inferred", label: { en: "What I conclude, and possible sources of difference", ar: "ما أستنتجه، والأسباب المحتملة للفروق" } },
  ],
  misconceptions: [
    { en: "There is gravity in orbit. Astronauts float because they and their station are falling together, not because gravity is zero.", ar: "الجاذبية موجودة في المدار. يطفو روّاد الفضاء لأنهم ومحطتهم يسقطون معًا، لا لأن الجاذبية منعدمة." },
    { en: "An orbiting body does not need an engine pushing it forward; without drag, its motion continues on its own.", ar: "الجسم المداري لا يحتاج إلى محرّك يدفعه للأمام؛ فدون مقاومة تستمر حركته من تلقاء نفسها." },
    { en: "Heavier planets do not need a different speed for the same orbit; the orbital speed depends on the central mass, not the orbiting one.", ar: "الكواكب الأثقل لا تحتاج إلى سرعة مختلفة للمدار نفسه؛ فالسرعة المدارية تعتمد على الكتلة المركزية لا على كتلة الجسم الدائر." },
    { en: "Most planetary orbits are ellipses that are very close to circles; textbook drawings often exaggerate their stretch.", ar: "معظم مدارات الكواكب قطوع ناقصة قريبة جدًا من الدوائر؛ والرسوم في الكتب كثيرًا ما تبالغ في استطالتها." },
  ],
  quiz: [
    {
      id: "q1",
      prompt: { en: "If the distance between two bodies triples, the gravitational force becomes…", ar: "إذا تضاعفت المسافة بين جسمين ثلاث مرات، تصبح قوة الجذب…" },
      options: [
        { en: "3 times larger", ar: "أكبر 3 مرات" },
        { en: "1/3 as large", ar: "ثلث قيمتها" },
        { en: "1/9 as large", ar: "تُسع قيمتها" },
        { en: "Unchanged", ar: "دون تغيير" },
      ],
      correct: 2,
      explanation: {
        en: "Gravity follows an inverse-square law: 1/3² = 1/9.",
        ar: "تتبع الجاذبية قانون التربيع العكسي: 1/3² = 1/9.",
      },
    },
    {
      id: "q2",
      prompt: { en: "Why does the International Space Station stay in orbit?", ar: "لماذا تبقى محطة الفضاء الدولية في مدارها؟" },
      options: [
        { en: "There is no gravity at its height", ar: "لا جاذبية عند ارتفاعها" },
        { en: "Its engines push it all the time", ar: "محرّكاتها تدفعها طوال الوقت" },
        { en: "It falls towards Earth but moves sideways fast enough to keep missing it", ar: "تسقط نحو الأرض لكنها تتحرك جانبيًا بسرعة كافية فلا تصيبها" },
        { en: "The Moon pulls it upwards", ar: "القمر يجذبها إلى الأعلى" },
      ],
      correct: 2,
      explanation: {
        en: "Gravity at the station’s height is still about 90% of surface gravity. The station is in continuous free fall with a large sideways speed.",
        ar: "الجاذبية عند ارتفاع المحطة لا تزال نحو 90% من جاذبية سطح الأرض. المحطة في سقوط حر مستمر بسرعة جانبية كبيرة.",
      },
    },
    {
      id: "q3",
      prompt: { en: "A planet orbits at a = 4 AU around the Sun. What is its period?", ar: "كوكب يدور على بُعد a = 4 وحدات فلكية حول الشمس. ما دورته؟" },
      options: [
        { en: "4 years", ar: "4 سنوات" },
        { en: "8 years", ar: "8 سنوات" },
        { en: "16 years", ar: "16 سنة" },
        { en: "64 years", ar: "64 سنة" },
      ],
      correct: 1,
      explanation: {
        en: "T² = a³ = 64, so T = 8 years.",
        ar: "T² = a³ = 64، إذن T = 8 سنوات.",
      },
    },
    {
      id: "q4",
      prompt: { en: "Where in its elliptical orbit does a planet move fastest?", ar: "أين يتحرك الكوكب أسرع ما يمكن في مداره الإهليلجي؟" },
      options: [
        { en: "Closest to the Sun", ar: "عند أقرب نقطة إلى الشمس" },
        { en: "Farthest from the Sun", ar: "عند أبعد نقطة عن الشمس" },
        { en: "Its speed is the same everywhere", ar: "سرعته واحدة في كل مكان" },
        { en: "Halfway between", ar: "في منتصف المسافة" },
      ],
      correct: 0,
      explanation: {
        en: "Kepler’s second law: equal areas in equal times means faster motion near the Sun (periapsis) and slower motion far from it.",
        ar: "قانون كبلر الثاني: المساحات المتساوية في الأزمنة المتساوية تعني حركة أسرع قرب الشمس (الحضيض) وأبطأ بعيدًا عنها.",
      },
    },
    {
      id: "q5",
      prompt: { en: "Which effect does the simple two-body model ignore?", ar: "أيّ تأثير يُهمله نموذج الجسمين البسيط؟" },
      options: [
        { en: "The central body’s gravity", ar: "جاذبية الجسم المركزي" },
        { en: "The pull of other planets", ar: "جذب الكواكب الأخرى" },
        { en: "The orbiting body’s speed", ar: "سرعة الجسم الدائر" },
        { en: "The distance between the bodies", ar: "المسافة بين الجسمين" },
      ],
      correct: 1,
      explanation: {
        en: "The two-body model includes only the central mass and one orbiting body. Pulls from other planets, drag, tides and relativity are left out.",
        ar: "لا يتضمّن نموذج الجسمين إلا الكتلة المركزية وجسمًا واحدًا يدور حولها. ويُستبعد جذب الكواكب الأخرى والمقاومة والمدّ والنسبية.",
      },
    },
  ],
  further: [
    { label: { en: "Mission: Orbit Investigator", ar: "مهمة: محقّق المدارات" }, href: "/missions/orbit-investigator", external: false },
    { label: { en: "OpenStax College Physics 2e — Chapter 6 (gravitation)", ar: "OpenStax College Physics 2e — الفصل 6 (الجاذبية)" }, href: "https://openstax.org/books/college-physics-2e/pages/6-section-summary", external: true },
    { label: { en: "Next: light and the electromagnetic spectrum", ar: "التالي: الضوء والطيف الكهرومغناطيسي" }, href: "/learn/light-and-spectrum", external: false },
  ],
  references: ["S01", "S02"],
  reviewNote: {
    en: "Draft content, awaiting science review and Arabic-language review before public release. Planetary values are rounded.",
    ar: "محتوى مسودة، بانتظار المراجعة العلمية ومراجعة اللغة العربية قبل النشر العام. قيم الكواكب مقرّبة.",
  },
};
