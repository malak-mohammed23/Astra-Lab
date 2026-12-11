import type { Lesson } from "./observing-the-sky";

export const blackbodyRadiation: Lesson = {
  id: "LP02-U03-L01",
  number: 3,
  slug: "blackbody-radiation",
  pathSlug: "intro-astrophysics",
  unit: "U03",
  title: {
    en: "Blackbody Radiation: Reading a Star’s Temperature",
    ar: "إشعاع الجسم الأسود: قراءة درجة حرارة النجم",
  },
  level: { en: "High-school intermediate", ar: "متوسط — المرحلة الثانوية" },
  duration: { en: "35–45 minutes", ar: "35–45 دقيقة" },
  objectives: [
    { en: "Describe the shape of a blackbody (thermal) spectrum.", ar: "وصف شكل طيف الجسم الأسود (الطيف الحراري)." },
    { en: "Use Wien’s law to find a star’s temperature from its peak wavelength.", ar: "استخدام قانون فين لإيجاد درجة حرارة النجم من الطول الموجي لذروته." },
    { en: "Explain why hot stars look blue-white and cool stars look red.", ar: "تفسير سبب ظهور النجوم الساخنة بيضاء مزرقّة والباردة حمراء." },
    { en: "Explain how much more energy a hotter surface emits (Stefan–Boltzmann law).", ar: "تفسير مقدار الزيادة في الطاقة التي يُصدرها سطح أسخن (قانون ستيفان–بولتزمان)." },
  ],
  prerequisites: {
    en: "Lesson 2 of this path (wavelength and the spectrum).",
    ar: "الدرس الثاني من هذا المسار (الطول الموجي والطيف).",
  },
  sections: [
    {
      id: "question",
      heading: { en: "Start with a question", ar: "ابدأ بسؤال" },
      body: [
        {
          en: "Look closely at the night sky and you will see that stars have colours: Betelgeuse in Orion is orange-red, Rigel nearby is blue-white. A stove ring changes colour in the same way as it heats up. What does colour tell us about a star?",
          ar: "انظر بتمعّن إلى سماء الليل وسترى أن للنجوم ألوانًا: منكب الجوزاء في كوكبة الجبّار برتقالي محمرّ، ورِجل الجبّار القريب منه أبيض مزرقّ. ويتغيّر لون حلقة الموقد الكهربائي بالطريقة نفسها عندما تسخن. فماذا يخبرنا اللون عن النجم؟",
        },
      ],
    },
    {
      id: "blackbody",
      heading: { en: "What is a blackbody?", ar: "ما الجسم الأسود؟" },
      body: [
        {
          en: "Every object with a temperature emits electromagnetic radiation, called thermal radiation. A blackbody is an ideal object that absorbs all light falling on it and emits a spectrum that depends only on its temperature. Stars are not perfect blackbodies, but their spectra are close enough for this to be a very useful model.",
          ar: "كل جسم له درجة حرارة يُصدر إشعاعًا كهرومغناطيسيًا يُسمّى الإشعاع الحراري. الجسم الأسود جسم مثالي يمتص كل الضوء الساقط عليه، ويُصدر طيفًا لا يعتمد إلا على درجة حرارته. النجوم ليست أجسامًا سوداء مثالية، لكن أطيافها قريبة بما يكفي ليكون هذا نموذجًا مفيدًا جدًا.",
        },
        {
          en: "A blackbody spectrum is a smooth curve: it rises to a peak and then falls off. The object emits some light at all wavelengths, but most strongly near the peak.",
          ar: "طيف الجسم الأسود منحنى أملس: يرتفع حتى ذروة ثم ينخفض. يُصدر الجسم ضوءًا عند كل الأطوال الموجية، لكن بأقوى شدة قرب الذروة.",
        },
      ],
    },
    {
      id: "wien",
      heading: { en: "Wien’s law: hotter peaks bluer", ar: "قانون فين: الأسخن ذروته أزرق" },
      body: [
        {
          en: "As the temperature rises, the peak moves to shorter wavelengths. Wien’s law gives the position: λ_peak = b / T, with b ≈ 2.898 × 10⁻³ m·K and T in kelvin. A cool star (about 3,000 K) peaks in the infrared and looks red; the Sun (about 5,800 K) peaks in the visible; a hot star (above 10,000 K) peaks in the ultraviolet and looks blue-white.",
          ar: "مع ارتفاع درجة الحرارة تنتقل الذروة إلى أطوال موجية أقصر. ويعطي قانون فين موضعها: λ_peak = b / T، حيث b ≈ 2.898 × 10⁻³ م·كلفن وT بالكلفن. النجم البارد (نحو 3,000 كلفن) ذروته في الأشعة تحت الحمراء ويبدو أحمر، والشمس (نحو 5,800 كلفن) ذروتها في الضوء المرئي، والنجم الساخن (فوق 10,000 كلفن) ذروته في الأشعة فوق البنفسجية ويبدو أبيض مزرقًّا.",
        },
        {
          en: "Why are there no green stars? A star whose peak is in the green also emits plenty of red and blue light, and our eyes see that mix as white.",
          ar: "لماذا لا توجد نجوم خضراء؟ النجم الذي تقع ذروته في الأخضر يُصدر أيضًا الكثير من الضوء الأحمر والأزرق، وتراه أعيننا مزيجًا أبيض.",
        },
      ],
    },
    {
      id: "stefan",
      heading: { en: "Hotter means much brighter", ar: "الأسخن أشدّ إشعاعًا بكثير" },
      body: [
        {
          en: "A hotter surface also emits more energy at every wavelength. The Stefan–Boltzmann law says the power emitted per square metre is σT⁴, with σ ≈ 5.67 × 10⁻⁸ W/(m²·K⁴). Because of the fourth power, doubling the temperature multiplies the energy from each square metre by 2⁴ = 16.",
          ar: "السطح الأسخن يُصدر أيضًا طاقة أكبر عند كل طول موجي. ينص قانون ستيفان–بولتزمان على أن القدرة المنبعثة من كل متر مربع تساوي σT⁴، حيث σ ≈ 5.67 × 10⁻⁸ واط/(م²·كلفن⁴). وبسبب القوة الرابعة، تؤدي مضاعفة درجة الحرارة إلى ضرب الطاقة الصادرة من كل متر مربع في 2⁴ = 16.",
        },
      ],
    },
  ],
  vocabulary: ["blackbody", "peak-wavelength", "wavelength", "luminosity"],
  workedExample: {
    heading: { en: "Worked example: the Sun, Betelgeuse and Rigel", ar: "مثال محلول: الشمس ومنكب الجوزاء ورِجل الجبّار" },
    body: [
      {
        en: "The Sun: T ≈ 5,772 K, so λ_peak = 2.898 × 10⁻³ ÷ 5,772 ≈ 5.02 × 10⁻⁷ m ≈ 502 nm — in the visible (green-blue) range.",
        ar: "الشمس: T ≈ 5,772 كلفن، إذن λ_peak = 2.898 × 10⁻³ ÷ 5,772 ≈ 5.02 × 10⁻⁷ م ≈ 502 نانومتر — في المدى المرئي (الأخضر المزرق).",
      },
      {
        en: "Betelgeuse: T ≈ 3,600 K gives λ_peak ≈ 805 nm, in the near infrared — so the visible light we see is dominated by red.",
        ar: "منكب الجوزاء: T ≈ 3,600 كلفن يعطي λ_peak ≈ 805 نانومتر، في الأشعة تحت الحمراء القريبة — فيغلب الأحمر على الضوء المرئي الذي نراه.",
      },
      {
        en: "Rigel: T ≈ 12,000 K gives λ_peak ≈ 242 nm, in the ultraviolet. Each square metre of Rigel’s surface emits about (12,000 ÷ 5,772)⁴ ≈ 19 times as much power as a square metre of the Sun.",
        ar: "رِجل الجبّار: T ≈ 12,000 كلفن يعطي λ_peak ≈ 242 نانومتر، في الأشعة فوق البنفسجية. وكل متر مربع من سطحه يُصدر نحو (12,000 ÷ 5,772)⁴ ≈ 19 ضعف قدرة متر مربع من الشمس.",
      },
    ],
  },
  explore: {
    kind: "tools",
    tools: ["phet-blackbody"],
    prompt: {
      en: "In the PhET Blackbody Spectrum simulation, move the temperature slider from 3,000 K to 12,000 K. Watch where the peak goes and how the area under the curve changes. Then set it to the Sun’s temperature and read off the peak.",
      ar: "في محاكاة PhET لطيف الجسم الأسود، حرّك مؤشر درجة الحرارة من 3,000 إلى 12,000 كلفن. راقب أين تذهب الذروة وكيف تتغيّر المساحة تحت المنحنى. ثم اضبطه على درجة حرارة الشمس واقرأ موضع الذروة.",
    },
  },
  activity: {
    link: { label: { en: "PhET Blackbody Spectrum (official)", ar: "محاكاة PhET لطيف الجسم الأسود (الرسمية)" }, href: "https://phet.colorado.edu/en/simulations/blackbody-spectrum" },
    heading: { en: "Try it: measure Wien’s law yourself", ar: "نشاط: قِس قانون فين بنفسك" },
    intro: {
      en: "Use the simulation to collect data and test the law.",
      ar: "استخدم المحاكاة لجمع بيانات واختبار القانون.",
    },
    steps: [
      { en: "Set four temperatures: 3,000 K, 4,500 K, 6,000 K and 9,000 K.", ar: "اضبط أربع درجات حرارة: 3,000 و4,500 و6,000 و9,000 كلفن." },
      { en: "For each, read the peak wavelength from the graph.", ar: "اقرأ الطول الموجي للذروة من الرسم لكل منها." },
      { en: "Multiply each peak wavelength (in metres) by its temperature.", ar: "اضرب كل طول موجي للذروة (بالمتر) في درجة حرارته." },
      { en: "Compare your products with b = 2.898 × 10⁻³ m·K.", ar: "قارن نواتج الضرب بالثابت b = 2.898 × 10⁻³ م·كلفن." },
      { en: "Predict the colour of each star and explain your reasoning.", ar: "توقّع لون كل نجم وفسّر استدلالك." },
    ],
  },
  observationFields: [
    { id: "t3000", label: { en: "3,000 K — peak wavelength", ar: "3,000 كلفن — طول موجة الذروة" } },
    { id: "t4500", label: { en: "4,500 K — peak wavelength", ar: "4,500 كلفن — طول موجة الذروة" } },
    { id: "t6000", label: { en: "6,000 K — peak wavelength", ar: "6,000 كلفن — طول موجة الذروة" } },
    { id: "t9000", label: { en: "9,000 K — peak wavelength", ar: "9,000 كلفن — طول موجة الذروة" } },
    { id: "tool", label: { en: "Tool and version", ar: "الأداة والإصدار" } },
    { id: "observed", label: { en: "λ × T for each temperature", ar: "λ × T لكل درجة حرارة" } },
    { id: "inferred", label: { en: "Does Wien’s law hold? Predicted colours", ar: "هل يتحقّق قانون فين؟ الألوان المتوقّعة" } },
  ],
  misconceptions: [
    { en: "Red stars are not the hottest; on stars, red means cool and blue means hot — the opposite of taps and maps.", ar: "النجوم الحمراء ليست الأسخن؛ في النجوم الأحمر يعني باردًا والأزرق يعني ساخنًا — عكس الحنفيات والخرائط." },
    { en: "A star does not emit only one colour; it emits a whole spectrum, and its colour depends on where the peak is.", ar: "النجم لا يُصدر لونًا واحدًا؛ بل طيفًا كاملًا، ولونه يعتمد على موضع الذروة." },
    { en: "“Blackbody” does not mean the object looks black; a hot blackbody can glow brightly.", ar: "«الجسم الأسود» لا يعني أن الجسم يبدو أسود؛ فالجسم الأسود الساخن قد يتوهّج بشدة." },
    { en: "The Sun is not yellow in space; seen without the atmosphere, its light is white.", ar: "الشمس ليست صفراء في الفضاء؛ فضوؤها أبيض عند رؤيته دون الغلاف الجوي." },
  ],
  quiz: [
    {
      id: "q1",
      prompt: { en: "As a blackbody gets hotter, its peak wavelength…", ar: "كلما سخن الجسم الأسود، فإن طول موجة ذروته…" },
      options: [
        { en: "Gets longer", ar: "يطول" },
        { en: "Gets shorter", ar: "يقصر" },
        { en: "Stays the same", ar: "يبقى ثابتًا" },
        { en: "Disappears", ar: "يختفي" },
      ],
      correct: 1,
      explanation: {
        en: "Wien’s law, λ_peak = b / T: a larger T gives a smaller λ_peak.",
        ar: "قانون فين λ_peak = b / T: درجة الحرارة الأكبر تعطي طول موجة ذروة أصغر.",
      },
    },
    {
      id: "q2",
      prompt: { en: "Which star is hottest?", ar: "أيّ النجوم هو الأسخن؟" },
      options: [
        { en: "A red star", ar: "نجم أحمر" },
        { en: "An orange star", ar: "نجم برتقالي" },
        { en: "A yellow-white star", ar: "نجم أبيض مصفرّ" },
        { en: "A blue-white star", ar: "نجم أبيض مزرقّ" },
      ],
      correct: 3,
      explanation: {
        en: "Blue-white stars peak at the shortest wavelengths, so they are the hottest.",
        ar: "النجوم البيضاء المزرقّة تقع ذروتها عند أقصر الأطوال الموجية، فهي الأسخن.",
      },
    },
    {
      id: "q3",
      prompt: { en: "A star’s spectrum peaks at 290 nm. Its surface temperature is about…", ar: "يبلغ طيف نجم ذروته عند 290 نانومتر. درجة حرارة سطحه تقريبًا…" },
      options: [
        { en: "1,000 K", ar: "1,000 كلفن" },
        { en: "5,000 K", ar: "5,000 كلفن" },
        { en: "10,000 K", ar: "10,000 كلفن" },
        { en: "100,000 K", ar: "100,000 كلفن" },
      ],
      correct: 2,
      explanation: {
        en: "T = b / λ = 2.898 × 10⁻³ ÷ 2.90 × 10⁻⁷ ≈ 10,000 K.",
        ar: "T = b / λ = 2.898 × 10⁻³ ÷ 2.90 × 10⁻⁷ ≈ 10,000 كلفن.",
      },
    },
    {
      id: "q4",
      prompt: {
        en: "If a star’s surface temperature doubles, the power from each square metre becomes…",
        ar: "إذا تضاعفت درجة حرارة سطح نجم، تصبح القدرة الصادرة من كل متر مربع…",
      },
      options: [
        { en: "2 times larger", ar: "أكبر مرتين" },
        { en: "4 times larger", ar: "أكبر 4 مرات" },
        { en: "8 times larger", ar: "أكبر 8 مرات" },
        { en: "16 times larger", ar: "أكبر 16 مرة" },
      ],
      correct: 3,
      explanation: {
        en: "Stefan–Boltzmann: power per area ∝ T⁴, and 2⁴ = 16.",
        ar: "قانون ستيفان–بولتزمان: القدرة لكل وحدة مساحة ∝ T⁴، و2⁴ = 16.",
      },
    },
    {
      id: "q5",
      prompt: { en: "Why do we not see green stars?", ar: "لماذا لا نرى نجومًا خضراء؟" },
      options: [
        { en: "No star has a temperature that peaks in green", ar: "لأنه لا يوجد نجم درجة حرارته تجعل ذروته في الأخضر" },
        { en: "Green light cannot cross space", ar: "لأن الضوء الأخضر لا يعبر الفضاء" },
        { en: "A star peaking in green also emits lots of red and blue, so it looks white", ar: "لأن النجم الذي ذروته في الأخضر يُصدر أيضًا كثيرًا من الأحمر والأزرق فيبدو أبيض" },
        { en: "The atmosphere absorbs green light", ar: "لأن الغلاف الجوي يمتص الضوء الأخضر" },
      ],
      correct: 2,
      explanation: {
        en: "A blackbody spectrum is broad. Stars like the Sun peak near green, but the mix of all visible colours looks white to us.",
        ar: "طيف الجسم الأسود عريض. نجوم مثل الشمس ذروتها قرب الأخضر، لكن مزيج كل الألوان المرئية يبدو لنا أبيض.",
      },
    },
  ],
  further: [
    { label: { en: "PhET Blackbody Spectrum simulation", ar: "محاكاة PhET لطيف الجسم الأسود" }, href: "https://phet.colorado.edu/en/simulations/blackbody-spectrum", external: true },
    { label: { en: "OpenStax Astronomy 2e — Radiation and Spectra", ar: "OpenStax Astronomy 2e — الإشعاع والأطياف" }, href: "https://openstax.org/books/astronomy-2e/pages/preface", external: true },
    { label: { en: "Next: luminosity and brightness", ar: "التالي: اللمعان الذاتي والسطوع الظاهري" }, href: "/learn/luminosity-and-brightness", external: false },
  ],
  references: ["S01", "S07", "S08"],
  reviewNote: {
    en: "Draft content, awaiting science review and Arabic-language review before public release. Stellar temperatures are approximate published values.",
    ar: "محتوى مسودة، بانتظار المراجعة العلمية ومراجعة اللغة العربية قبل النشر العام. درجات حرارة النجوم قيم منشورة تقريبية.",
  },
};
