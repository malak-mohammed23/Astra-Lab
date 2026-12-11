import type { Lesson } from "./observing-the-sky";

export const earthsRotation: Lesson = {
  id: "LP01-U02-L01",
  number: 2,
  slug: "earths-rotation",
  pathSlug: "astronomy-foundations",
  unit: "U02",
  title: {
    en: "Earth’s Rotation and the Daily Motion of the Sky",
    ar: "دوران الأرض والحركة اليومية للسماء",
  },
  level: { en: "High-school beginner", ar: "مبتدئ — المرحلة الثانوية" },
  duration: { en: "25–35 minutes", ar: "25–35 دقيقة" },
  objectives: [
    { en: "Explain why stars rise in the east and set in the west.", ar: "تفسير سبب شروق النجوم من الشرق وغروبها في الغرب." },
    { en: "Estimate how far the sky turns in a given number of hours.", ar: "تقدير مقدار دوران السماء في عدد معيّن من الساعات." },
    { en: "Locate the celestial pole and relate its altitude to your latitude.", ar: "تحديد موضع القطب السماوي وربط ارتفاعه الزاوي بخط عرضك." },
    { en: "Decide whether a star is circumpolar from a given place.", ar: "الحكم على ما إذا كان نجم ما «حول قطبي» لا يغيب من مكان معيّن." },
  ],
  prerequisites: {
    en: "Lesson 1 (horizon, altitude and azimuth).",
    ar: "الدرس الأول (الأفق والارتفاع الزاوي والسمت).",
  },
  sections: [
    {
      id: "question",
      heading: { en: "Start with a question", ar: "ابدأ بسؤال" },
      body: [
        {
          en: "If you watch the sky for two hours, the stars slowly move: some climb from the eastern horizon, others sink in the west, and a few near the north never set at all. Are the stars really moving across the sky — or are we?",
          ar: "إذا راقبت السماء ساعتين، فستلاحظ أن النجوم تتحرك ببطء: بعضها يصعد من الأفق الشرقي، وبعضها يهبط نحو الغرب، وقليل منها قرب الشمال لا يغيب أبدًا. فهل النجوم هي التي تتحرك عبر السماء حقًّا — أم نحن؟",
        },
      ],
    },
    {
      id: "rotation",
      heading: { en: "Earth turns, the sky appears to turn", ar: "الأرض تدور، فتبدو السماء دائرة" },
      body: [
        {
          en: "Earth spins on its axis from west to east. Standing on its surface, we are carried eastward, so the whole sky appears to turn the opposite way: objects rise in the east, cross the sky and set in the west. This is apparent motion — it comes from our own rotation, not from the stars moving.",
          ar: "تدور الأرض حول محورها من الغرب إلى الشرق. ونحن واقفون على سطحها نُحمل نحو الشرق، فتبدو السماء كلها دائرة في الاتجاه المعاكس: تشرق الأجرام من الشرق، وتعبر السماء، وتغرب في الغرب. هذه حركة ظاهرية — سببها دوراننا نحن، لا حركة النجوم.",
        },
        {
          en: "Relative to the distant stars, Earth completes one turn in about 23 hours 56 minutes (a sidereal day). Because 360° ÷ 24 h = 15°, the sky turns by about 15° every hour.",
          ar: "بالنسبة إلى النجوم البعيدة، تُكمل الأرض دورة واحدة في نحو 23 ساعة و56 دقيقة (اليوم النجمي). ولأن 360° ÷ 24 ساعة = 15°، فإن السماء تدور نحو 15° كل ساعة.",
        },
      ],
    },
    {
      id: "pole",
      heading: { en: "The celestial poles", ar: "القطبان السماويان" },
      body: [
        {
          en: "Imagine Earth’s axis extended into space. It points to two spots on the sky, the north and south celestial poles. The whole sky appears to turn around them. In the northern hemisphere, the north celestial pole lies very close to the star Polaris, which is why Polaris hardly moves during the night.",
          ar: "تخيّل محور الأرض ممتدًا في الفضاء. إنه يشير إلى نقطتين في السماء هما القطب السماوي الشمالي والقطب السماوي الجنوبي، وتبدو السماء كلها دائرة حولهما. في نصف الكرة الشمالي يقع القطب السماوي الشمالي قريبًا جدًا من نجم القطبي (Polaris)، ولهذا لا يكاد يتحرك أثناء الليل.",
        },
        {
          en: "A simple, useful rule: the altitude of the celestial pole above your horizon equals your latitude. At the equator (0°) the pole sits on the horizon; at the North Pole (90°) it is straight overhead.",
          ar: "قاعدة بسيطة ومفيدة: الارتفاع الزاوي للقطب السماوي فوق أفقك يساوي خط عرضك. عند خط الاستواء (0°) يقع القطب على الأفق، وعند القطب الشمالي (90°) يكون فوق الرأس مباشرة.",
        },
      ],
    },
    {
      id: "circumpolar",
      heading: { en: "Stars that never set", ar: "نجوم لا تغيب" },
      body: [
        {
          en: "Stars close to the celestial pole trace small circles that stay above the horizon all night, every night. They are called circumpolar. From latitude φ in the northern hemisphere, every star within φ degrees of the north celestial pole is circumpolar.",
          ar: "النجوم القريبة من القطب السماوي ترسم دوائر صغيرة تبقى فوق الأفق طوال الليل وكل ليلة، وتُسمّى النجوم حول القطبية (circumpolar). من خط عرض φ في نصف الكرة الشمالي، يكون كل نجم يقع على بُعد أقل من φ درجة من القطب السماوي الشمالي نجمًا حول قطبي لا يغيب.",
        },
        {
          en: "Long-exposure photographs show this beautifully: the stars draw arcs (star trails) centred on the celestial pole. The trails are a record of Earth’s rotation, not of the stars travelling.",
          ar: "تُظهر الصور ذات التعريض الطويل ذلك بوضوح: ترسم النجوم أقواسًا (مسارات النجوم) مركزها القطب السماوي. هذه المسارات سجلّ لدوران الأرض، لا لانتقال النجوم.",
        },
      ],
    },
  ],
  vocabulary: ["celestial-sphere", "celestial-pole", "sidereal-day", "circumpolar", "altitude"],
  workedExample: {
    heading: { en: "Worked example", ar: "مثال محلول" },
    body: [
      {
        en: "Ismailia is at about 30.6° N. The north celestial pole is therefore about 30.6° above the northern horizon — Polaris sits at roughly that altitude all night.",
        ar: "تقع الإسماعيلية عند خط عرض 30.6° شمالًا تقريبًا. لذلك يكون القطب السماوي الشمالي على ارتفاع 30.6° تقريبًا فوق الأفق الشمالي — ويبقى نجم القطبي عند هذا الارتفاع تقريبًا طوال الليل.",
      },
      {
        en: "A star is 25° from the north celestial pole. Since 25° < 30.6°, it is circumpolar from Ismailia: it never sets.",
        ar: "نجم يبعد 25° عن القطب السماوي الشمالي. ولأن 25° أقل من 30.6°، فهو نجم حول قطبي من الإسماعيلية: لا يغيب أبدًا.",
      },
      {
        en: "A star is rising due east at 8 p.m. After 3 hours it has turned about 3 × 15° = 45° along its daily path around the pole.",
        ar: "نجم يشرق من الشرق تمامًا في الساعة 8 مساءً. بعد 3 ساعات يكون قد دار نحو 3 × 15° = 45° على مساره اليومي حول القطب.",
      },
    ],
  },
  explore: {
    kind: "tools",
    tools: ["stellarium", "naap"],
    prompt: {
      en: "In Stellarium, face north, speed up time and watch the stars circle the pole. Then face east and watch stars rise. Which stars never touch the horizon?",
      ar: "في Stellarium، اتجه نحو الشمال، وسرّع الزمن، وراقب النجوم وهي تدور حول القطب. ثم اتجه نحو الشرق وراقب النجوم وهي تشرق. أيّ النجوم لا تلمس الأفق أبدًا؟",
    },
  },
  activity: {
    link: { label: { en: "Official Stellarium guide", ar: "دليل Stellarium الرسمي" }, href: "https://stellarium.org/guide/" },
    heading: { en: "Try it: measure the turning sky", ar: "نشاط: قِس دوران السماء" },
    intro: {
      en: "Use Stellarium (or the real sky on a clear night). Record what you observe first, then what you conclude.",
      ar: "استخدم Stellarium (أو السماء الحقيقية في ليلة صافية). سجّل ما تلاحظه أولًا، ثم ما تستنتجه.",
    },
    steps: [
      { en: "Set your city and today’s date. Find Polaris and note its altitude.", ar: "اضبط مدينتك وتاريخ اليوم. حدّد نجم القطبي وسجّل ارتفاعه الزاوي." },
      { en: "Compare that altitude with your city’s latitude.", ar: "قارن هذا الارتفاع بخط عرض مدينتك." },
      { en: "Pick a bright star in the east. Record its azimuth and altitude, then advance time by 2 hours and record them again.", ar: "اختر نجمًا لامعًا في الشرق. سجّل سمته وارتفاعه، ثم قدّم الزمن ساعتين وسجّلهما مرة أخرى." },
      { en: "Find one star near Polaris that stays above the horizon all night.", ar: "ابحث عن نجم قرب القطبي يبقى فوق الأفق طوال الليل." },
      { en: "Write one sentence explaining what causes the motion you saw.", ar: "اكتب جملة واحدة تفسّر سبب الحركة التي رأيتها." },
    ],
  },
  observationFields: [
    { id: "datetime", label: { en: "Date and start time", ar: "التاريخ ووقت البداية" } },
    { id: "location", label: { en: "City and latitude", ar: "المدينة وخط العرض" } },
    { id: "polaris", label: { en: "Altitude of Polaris", ar: "ارتفاع نجم القطبي" } },
    { id: "star", label: { en: "Star you followed", ar: "النجم الذي تتبّعته" } },
    { id: "first", label: { en: "Azimuth / altitude at start", ar: "السمت / الارتفاع في البداية" } },
    { id: "second", label: { en: "Azimuth / altitude after 2 hours", ar: "السمت / الارتفاع بعد ساعتين" } },
    { id: "observed", label: { en: "What I observed directly", ar: "ما لاحظته مباشرة" } },
    { id: "inferred", label: { en: "What I infer from the observation", ar: "ما أستنتجه من الملاحظة" } },
  ],
  misconceptions: [
    { en: "The stars do not race across the sky each night; Earth’s rotation makes them appear to.", ar: "النجوم لا تجري عبر السماء كل ليلة؛ دوران الأرض هو ما يجعلها تبدو كذلك." },
    { en: "Polaris is not the brightest star in the sky — it is useful because it lies near the pole.", ar: "نجم القطبي ليس ألمع نجم في السماء — أهميته أنه قريب من القطب." },
    { en: "Not every place sees the same circumpolar stars: it depends on latitude.", ar: "لا ترى كل الأماكن النجوم حول القطبية نفسها: ذلك يعتمد على خط العرض." },
    { en: "The Sun’s daily motion is also apparent; it is caused by the same rotation.", ar: "حركة الشمس اليومية ظاهرية أيضًا؛ وسببها الدوران نفسه." },
  ],
  quiz: [
    {
      id: "q1",
      prompt: { en: "Why do stars appear to rise in the east?", ar: "لماذا تبدو النجوم وكأنها تشرق من الشرق؟" },
      options: [
        { en: "The stars orbit Earth from east to west", ar: "لأن النجوم تدور حول الأرض من الشرق إلى الغرب" },
        { en: "Earth rotates from west to east", ar: "لأن الأرض تدور من الغرب إلى الشرق" },
        { en: "The wind in the upper atmosphere carries them", ar: "لأن الرياح في طبقات الجو العليا تحملها" },
        { en: "Earth orbits the Sun", ar: "لأن الأرض تدور حول الشمس" },
      ],
      correct: 1,
      explanation: {
        en: "Earth spins west to east, so the sky appears to turn east to west. The daily motion comes from rotation, not from Earth’s yearly orbit.",
        ar: "تدور الأرض من الغرب إلى الشرق، فتبدو السماء دائرة من الشرق إلى الغرب. الحركة اليومية سببها الدوران، لا مدار الأرض السنوي حول الشمس.",
      },
    },
    {
      id: "q2",
      prompt: { en: "About how far does the sky turn in 4 hours?", ar: "كم تدور السماء تقريبًا في 4 ساعات؟" },
      options: [
        { en: "15°", ar: "15°" },
        { en: "30°", ar: "30°" },
        { en: "60°", ar: "60°" },
        { en: "90°", ar: "90°" },
      ],
      correct: 2,
      explanation: {
        en: "The sky turns about 15° per hour, so 4 × 15° = 60°.",
        ar: "تدور السماء نحو 15° كل ساعة، إذن 4 × 15° = 60°.",
      },
    },
    {
      id: "q3",
      prompt: {
        en: "From a city at latitude 30° N, what is the altitude of the north celestial pole?",
        ar: "من مدينة عند خط عرض 30° شمالًا، ما الارتفاع الزاوي للقطب السماوي الشمالي؟",
      },
      options: [
        { en: "0°", ar: "0°" },
        { en: "30°", ar: "30°" },
        { en: "60°", ar: "60°" },
        { en: "90°", ar: "90°" },
      ],
      correct: 1,
      explanation: {
        en: "The altitude of the celestial pole equals the observer’s latitude: 30°.",
        ar: "الارتفاع الزاوي للقطب السماوي يساوي خط عرض الراصد: 30°.",
      },
    },
    {
      id: "q4",
      prompt: {
        en: "From latitude 30° N, a star 40° from the north celestial pole is…",
        ar: "من خط عرض 30° شمالًا، نجم يبعد 40° عن القطب السماوي الشمالي هو…",
      },
      options: [
        { en: "Circumpolar — it never sets", ar: "نجم حول قطبي — لا يغيب أبدًا" },
        { en: "A star that rises and sets", ar: "نجم يشرق ويغرب" },
        { en: "Never visible", ar: "غير مرئي أبدًا" },
        { en: "Always at the zenith", ar: "دائمًا عند سمت الرأس" },
      ],
      correct: 1,
      explanation: {
        en: "Only stars within 30° of the pole are circumpolar from latitude 30°. At 40° away, the star dips below the horizon for part of each day, so it rises and sets.",
        ar: "من خط عرض 30° لا تكون حول قطبية إلا النجوم التي تبعد أقل من 30° عن القطب. هذا النجم يبعد 40°، فينخفض تحت الأفق جزءًا من كل يوم؛ أي أنه يشرق ويغرب.",
      },
    },
    {
      id: "q5",
      prompt: { en: "What do star-trail photographs record?", ar: "ماذا تسجّل صور مسارات النجوم؟" },
      options: [
        { en: "The stars travelling through space", ar: "انتقال النجوم عبر الفضاء" },
        { en: "Earth’s rotation during the exposure", ar: "دوران الأرض أثناء مدة التصوير" },
        { en: "Meteors crossing the sky", ar: "شهبًا تعبر السماء" },
        { en: "Clouds moving in the wind", ar: "سحبًا تحرّكها الرياح" },
      ],
      correct: 1,
      explanation: {
        en: "The camera turns with Earth, so each star draws an arc around the celestial pole. The arcs measure our rotation, not the stars’ own motion.",
        ar: "تدور الكاميرا مع الأرض، فيرسم كل نجم قوسًا حول القطب السماوي. هذه الأقواس تقيس دوراننا، لا حركة النجوم الذاتية.",
      },
    },
  ],
  further: [
    { label: { en: "Stellarium user guide (official)", ar: "دليل مستخدم Stellarium (الرسمي)" }, href: "https://stellarium.org/guide/", external: true },
    { label: { en: "NAAP Astronomy Labs — rotating sky", ar: "مختبرات NAAP — السماء الدوّارة" }, href: "https://astro.unl.edu/naap/", external: true },
    { label: { en: "Next: celestial coordinates", ar: "التالي: الإحداثيات السماوية" }, href: "/learn/celestial-coordinates", external: false },
  ],
  references: ["S01", "S17", "S05"],
  reviewNote: {
    en: "Draft content, awaiting science review and Arabic-language review before public release. The duration is an estimate to be confirmed in a learner pilot.",
    ar: "محتوى مسودة، بانتظار المراجعة العلمية ومراجعة اللغة العربية قبل النشر العام. المدة تقديرية وتُؤكَّد في تجربة مع المتعلّمين.",
  },
};
