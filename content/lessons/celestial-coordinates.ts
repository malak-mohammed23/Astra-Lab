import type { Lesson } from "./observing-the-sky";

export const celestialCoordinates: Lesson = {
  id: "LP01-U03-L01",
  number: 3,
  slug: "celestial-coordinates",
  pathSlug: "astronomy-foundations",
  unit: "U03",
  title: {
    en: "Celestial Coordinates: Right Ascension and Declination",
    ar: "الإحداثيات السماوية: المطلع المستقيم والميل",
  },
  level: { en: "High-school beginner", ar: "مبتدئ — المرحلة الثانوية" },
  duration: { en: "30–40 minutes", ar: "30–40 دقيقة" },
  objectives: [
    { en: "Describe the celestial equator and the celestial poles on the celestial sphere.", ar: "وصف خط الاستواء السماوي والقطبين السماويين على الكرة السماوية." },
    { en: "Explain declination and right ascension, including their units.", ar: "شرح الميل والمطلع المستقيم ووحداتهما." },
    { en: "Convert right ascension between hours and degrees.", ar: "تحويل المطلع المستقيم بين الساعات والدرجات." },
    { en: "Explain why star catalogues use equatorial rather than horizon coordinates.", ar: "تفسير سبب استخدام فهارس النجوم للإحداثيات الاستوائية بدلًا من إحداثيات الأفق." },
  ],
  prerequisites: {
    en: "Lessons 1 and 2 (horizon coordinates; the celestial poles and daily motion).",
    ar: "الدرسان الأول والثاني (إحداثيات الأفق؛ القطبان السماويان والحركة اليومية).",
  },
  sections: [
    {
      id: "question",
      heading: { en: "Start with a question", ar: "ابدأ بسؤال" },
      body: [
        {
          en: "In Lesson 1, altitude and azimuth described where a star appears — but they change with your city and with every hour. How can a star catalogue give one address for a star that works for everyone, any night?",
          ar: "في الدرس الأول وصف الارتفاع الزاوي والسمت المكان الذي يظهر فيه النجم — لكنهما يتغيّران بتغيّر مدينتك ومع كل ساعة. فكيف يعطي فهرس النجوم عنوانًا واحدًا للنجم يصلح للجميع وفي أي ليلة؟",
        },
      ],
    },
    {
      id: "grid",
      heading: { en: "A grid fixed to the sky", ar: "شبكة مثبّتة على السماء" },
      body: [
        {
          en: "Astronomers project Earth’s grid of latitude and longitude onto the celestial sphere. Earth’s equator projects to the celestial equator; Earth’s poles project to the celestial poles you met in Lesson 2. This grid turns with the stars, so a star keeps the same coordinates as the sky rotates.",
          ar: "يُسقط الفلكيون شبكة خطوط العرض والطول الأرضية على الكرة السماوية. فيُسقَط خط استواء الأرض ليصبح خط الاستواء السماوي، ويُسقَط قطبا الأرض ليصبحا القطبين السماويين اللذين تعرّفت إليهما في الدرس الثاني. هذه الشبكة تدور مع النجوم، فيحتفظ النجم بإحداثياته نفسها مع دوران السماء.",
        },
      ],
    },
    {
      id: "declination",
      heading: { en: "Declination — like latitude", ar: "الميل — مثل خط العرض" },
      body: [
        {
          en: "Declination (Dec) is the angle of a star north (+) or south (−) of the celestial equator, from +90° at the north celestial pole to −90° at the south celestial pole. A star on the celestial equator has declination 0°.",
          ar: "الميل (Dec) هو زاوية النجم شمال خط الاستواء السماوي (+) أو جنوبه (−)، ويمتد من +90° عند القطب السماوي الشمالي إلى −90° عند القطب السماوي الجنوبي. النجم الواقع على خط الاستواء السماوي ميله 0°.",
        },
      ],
    },
    {
      id: "ra",
      heading: { en: "Right ascension — like longitude, in hours", ar: "المطلع المستقيم — مثل خط الطول، بالساعات" },
      body: [
        {
          en: "Right ascension (RA) measures a star’s position eastward along the celestial equator, starting from a reference point called the March equinox. It is written in hours, minutes and seconds, from 0h to 24h, because the sky turns once in about a day.",
          ar: "يقيس المطلع المستقيم (RA) موضع النجم شرقًا على امتداد خط الاستواء السماوي، بدءًا من نقطة مرجعية تُسمّى نقطة الاعتدال الربيعي (اعتدال مارس). ويُكتب بالساعات والدقائق والثواني من 0h إلى 24h، لأن السماء تدور دورة واحدة في نحو يوم.",
        },
        {
          en: "Because 24 hours cover 360°, one hour of right ascension equals 15°. These coordinates describe a direction on the sky, not a distance.",
          ar: "ولأن 24 ساعة تغطي 360°، فإن ساعة واحدة من المطلع المستقيم تساوي 15°. هذه الإحداثيات تصف اتجاهًا في السماء، لا مسافة.",
        },
      ],
    },
    {
      id: "why",
      heading: { en: "Two systems, two jobs", ar: "نظامان ووظيفتان" },
      body: [
        {
          en: "Horizon coordinates (altitude, azimuth) answer “where do I point right now, from here?” Equatorial coordinates (RA, Dec) answer “where is this star on the sky?” — the same for every observer. They change only very slowly over many years because Earth’s axis slowly wobbles (precession), so catalogues state the date of their coordinates.",
          ar: "إحداثيات الأفق (الارتفاع والسمت) تجيب عن سؤال: «إلى أين أوجّه نظري الآن، من هنا؟». أما الإحداثيات الاستوائية (المطلع المستقيم والميل) فتجيب عن سؤال: «أين يقع هذا النجم في السماء؟» — وهي واحدة لكل الراصدين. ولا تتغير إلا ببطء شديد عبر سنوات طويلة بسبب ترنّح محور الأرض البطيء (المبادرة)، لذلك تذكر الفهارس تاريخ إحداثياتها.",
        },
        {
          en: "Declination also tells you what you can see. From latitude φ north, a star can rise above your horizon only if its declination is greater than φ − 90°.",
          ar: "ويخبرك الميل أيضًا بما يمكنك رؤيته. من خط عرض φ شمالًا، لا يمكن لنجم أن يرتفع فوق أفقك إلا إذا كان ميله أكبر من φ − 90°.",
        },
      ],
    },
  ],
  vocabulary: ["celestial-sphere", "celestial-equator", "declination", "right-ascension", "celestial-pole"],
  workedExample: {
    heading: { en: "Worked example", ar: "مثال محلول" },
    body: [
      {
        en: "Sirius, the brightest star in the night sky, has RA ≈ 6h 45m and Dec ≈ −16.7° (approximate values).",
        ar: "الشِّعرى اليمانية (Sirius)، ألمع نجوم سماء الليل، مطلعها المستقيم ≈ 6h 45m وميلها ≈ −16.7° (قيم تقريبية).",
      },
      {
        en: "Convert its RA to degrees: 6h 45m = 6.75 h, and 6.75 × 15° = 101.25°.",
        ar: "حوّل مطلعها المستقيم إلى درجات: 6h 45m = 6.75 ساعة، و6.75 × 15° = 101.25°.",
      },
      {
        en: "Can it be seen from Ismailia (about 30.6° N)? The limit is 30.6° − 90° = −59.4°. Sirius’s declination −16.7° is greater than −59.4°, so yes — it rises above the horizon.",
        ar: "هل يمكن رؤيتها من الإسماعيلية (نحو 30.6° شمالًا)؟ الحدّ هو 30.6° − 90° = −59.4°. ميل الشعرى −16.7° أكبر من −59.4°، إذن نعم — إنها ترتفع فوق الأفق.",
      },
    ],
  },
  explore: {
    kind: "tools",
    tools: ["stellarium", "wwt"],
    prompt: {
      en: "In Stellarium, turn on the equatorial grid and click a few bright stars. Note their RA and Dec, then change the time: which coordinates change, and which stay the same?",
      ar: "في Stellarium، شغّل الشبكة الاستوائية وانقر على بعض النجوم اللامعة. سجّل مطلعها المستقيم وميلها، ثم غيّر الوقت: أيّ الإحداثيات تتغيّر، وأيّها يبقى ثابتًا؟",
    },
  },
  activity: {
    link: { label: { en: "Official Stellarium guide", ar: "دليل Stellarium الرسمي" }, href: "https://stellarium.org/guide/" },
    heading: { en: "Try it: two addresses for one star", ar: "نشاط: عنوانان لنجم واحد" },
    intro: {
      en: "Choose one bright star and record both of its addresses at two different times.",
      ar: "اختر نجمًا لامعًا واحدًا وسجّل عنوانيه كليهما في وقتين مختلفين.",
    },
    steps: [
      { en: "Set your city and time. Select a bright star.", ar: "اضبط مدينتك والوقت. اختر نجمًا لامعًا." },
      { en: "Record its altitude, azimuth, RA and Dec.", ar: "سجّل ارتفاعه وسمته ومطلعه المستقيم وميله." },
      { en: "Advance time by 3 hours and record all four again.", ar: "قدّم الزمن 3 ساعات وسجّل القيم الأربع مرة أخرى." },
      { en: "Change the city (keep the time) and record them once more.", ar: "غيّر المدينة (مع تثبيت الوقت) وسجّلها مرة أخرى." },
      { en: "Write which pair changed and which stayed the same — and why.", ar: "اكتب أيّ زوج تغيّر وأيّه بقي ثابتًا — ولماذا." },
    ],
  },
  observationFields: [
    { id: "star", label: { en: "Star", ar: "النجم" } },
    { id: "radec", label: { en: "RA / Dec", ar: "المطلع المستقيم / الميل" } },
    { id: "altaz1", label: { en: "Altitude / azimuth (time 1)", ar: "الارتفاع / السمت (الوقت 1)" } },
    { id: "altaz2", label: { en: "Altitude / azimuth (3 hours later)", ar: "الارتفاع / السمت (بعد 3 ساعات)" } },
    { id: "altaz3", label: { en: "Altitude / azimuth (other city)", ar: "الارتفاع / السمت (مدينة أخرى)" } },
    { id: "tool", label: { en: "Tool and version", ar: "الأداة والإصدار" } },
    { id: "observed", label: { en: "What changed and what stayed the same", ar: "ما الذي تغيّر وما الذي بقي ثابتًا" } },
    { id: "inferred", label: { en: "Why, in my own words", ar: "السبب، بكلماتي" } },
  ],
  misconceptions: [
    { en: "Right ascension is not a time of day; it is an angle written in hours (1h = 15°).", ar: "المطلع المستقيم ليس وقتًا من اليوم؛ إنه زاوية تُكتب بالساعات (1h = 15°)." },
    { en: "RA and Dec do not change from hour to hour — altitude and azimuth do.", ar: "المطلع المستقيم والميل لا يتغيّران من ساعة إلى ساعة — الارتفاع والسمت هما اللذان يتغيّران." },
    { en: "Celestial coordinates give a direction, not how far away a star is.", ar: "الإحداثيات السماوية تعطي اتجاهًا، لا بُعد النجم عنّا." },
    { en: "Declination is not the same as altitude, even though both are angles in degrees.", ar: "الميل ليس هو الارتفاع الزاوي، مع أن كليهما زاوية بالدرجات." },
  ],
  quiz: [
    {
      id: "q1",
      prompt: { en: "A star on the celestial equator has a declination of…", ar: "النجم الواقع على خط الاستواء السماوي ميله…" },
      options: [
        { en: "0°", ar: "0°" },
        { en: "+45°", ar: "+45°" },
        { en: "+90°", ar: "+90°" },
        { en: "It depends on the time", ar: "يعتمد على الوقت" },
      ],
      correct: 0,
      explanation: {
        en: "Declination is measured from the celestial equator, so stars on it have Dec = 0°. It does not depend on the time.",
        ar: "يُقاس الميل من خط الاستواء السماوي، فالنجوم الواقعة عليه ميلها 0°. ولا يعتمد على الوقت.",
      },
    },
    {
      id: "q2",
      prompt: { en: "How many degrees is 4h of right ascension?", ar: "كم درجة تساوي 4h من المطلع المستقيم؟" },
      options: [
        { en: "4°", ar: "4°" },
        { en: "24°", ar: "24°" },
        { en: "60°", ar: "60°" },
        { en: "240°", ar: "240°" },
      ],
      correct: 2,
      explanation: {
        en: "One hour of RA is 15°, so 4 × 15° = 60°.",
        ar: "الساعة الواحدة من المطلع المستقيم تساوي 15°، إذن 4 × 15° = 60°.",
      },
    },
    {
      id: "q3",
      prompt: { en: "Which coordinates of a star stay (almost) the same for every observer?", ar: "أيّ إحداثيات النجم تبقى (تقريبًا) واحدة لكل الراصدين؟" },
      options: [
        { en: "Altitude and azimuth", ar: "الارتفاع والسمت" },
        { en: "Right ascension and declination", ar: "المطلع المستقيم والميل" },
        { en: "Altitude and declination", ar: "الارتفاع والميل" },
        { en: "None of them", ar: "لا شيء منها" },
      ],
      correct: 1,
      explanation: {
        en: "RA and Dec are fixed to the sky, so all observers share them; altitude and azimuth depend on place and time.",
        ar: "المطلع المستقيم والميل مثبّتان على السماء فيشترك فيهما كل الراصدين؛ أما الارتفاع والسمت فيعتمدان على المكان والزمان.",
      },
    },
    {
      id: "q4",
      prompt: {
        en: "From latitude 30° N, can a star with declination −70° ever rise?",
        ar: "من خط عرض 30° شمالًا، هل يمكن أن يشرق نجم ميله −70°؟",
      },
      options: [
        { en: "Yes, every night", ar: "نعم، كل ليلة" },
        { en: "Only in summer", ar: "في الصيف فقط" },
        { en: "No — it stays below the horizon", ar: "لا — يبقى تحت الأفق" },
        { en: "Only at midnight", ar: "عند منتصف الليل فقط" },
      ],
      correct: 2,
      explanation: {
        en: "The limit is 30° − 90° = −60°. A declination of −70° is less than −60°, so the star never rises from that latitude.",
        ar: "الحدّ هو 30° − 90° = −60°. والميل −70° أقل من −60°، فلا يشرق النجم أبدًا من خط العرض هذا.",
      },
    },
    {
      id: "q5",
      prompt: { en: "Why do star catalogues state the date (epoch) of their coordinates?", ar: "لماذا تذكر فهارس النجوم تاريخ (حقبة) إحداثياتها؟" },
      options: [
        { en: "Because RA and Dec change every hour", ar: "لأن المطلع المستقيم والميل يتغيّران كل ساعة" },
        { en: "Because Earth’s axis slowly wobbles, shifting the grid over many years", ar: "لأن محور الأرض يترنّح ببطء فتنزاح الشبكة عبر سنوات طويلة" },
        { en: "Because stars move closer each year", ar: "لأن النجوم تقترب كل سنة" },
        { en: "It is only a tradition", ar: "إنها مجرد عادة" },
      ],
      correct: 1,
      explanation: {
        en: "Precession slowly moves the celestial poles and equinox, so equatorial coordinates drift slightly over decades. Stating the epoch keeps measurements comparable.",
        ar: "تحرّك المبادرة القطبين السماويين ونقطة الاعتدال ببطء، فتنزاح الإحداثيات الاستوائية قليلًا عبر العقود. وذكر الحقبة يجعل القياسات قابلة للمقارنة.",
      },
    },
  ],
  further: [
    { label: { en: "Stellarium user guide (official)", ar: "دليل مستخدم Stellarium (الرسمي)" }, href: "https://stellarium.org/guide/", external: true },
    { label: { en: "OpenStax Astronomy 2e — Observing the Sky", ar: "OpenStax Astronomy 2e — رصد السماء" }, href: "https://openstax.org/books/astronomy-2e/pages/preface", external: true },
    { label: { en: "Next: the scale of the Solar System", ar: "التالي: حجم المجموعة الشمسية" }, href: "/learn/solar-system-scale", external: false },
  ],
  references: ["S01", "S17", "S05"],
  reviewNote: {
    en: "Draft content, awaiting science review and Arabic-language review before public release. Star coordinates are rounded teaching values; check a current catalogue for precise work.",
    ar: "محتوى مسودة، بانتظار المراجعة العلمية ومراجعة اللغة العربية قبل النشر العام. إحداثيات النجوم قيم تعليمية مقرّبة؛ ارجع إلى فهرس حديث للعمل الدقيق.",
  },
};
