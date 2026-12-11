import type { Lesson } from "./observing-the-sky";

export const lightAndSpectrum: Lesson = {
  id: "LP02-U02-L01",
  number: 2,
  slug: "light-and-spectrum",
  pathSlug: "intro-astrophysics",
  unit: "U02",
  title: {
    en: "Light and the Electromagnetic Spectrum",
    ar: "الضوء والطيف الكهرومغناطيسي",
  },
  level: { en: "High-school intermediate", ar: "متوسط — المرحلة الثانوية" },
  duration: { en: "35–45 minutes", ar: "35–45 دقيقة" },
  objectives: [
    { en: "Relate wavelength, frequency and the speed of light with c = λf.", ar: "ربط الطول الموجي والتردد وسرعة الضوء بالعلاقة c = λf." },
    { en: "Order the bands of the electromagnetic spectrum by wavelength and energy.", ar: "ترتيب نطاقات الطيف الكهرومغناطيسي حسب الطول الموجي والطاقة." },
    { en: "Calculate the energy of a photon with E = hf.", ar: "حساب طاقة الفوتون بالعلاقة E = hf." },
    { en: "Explain why some telescopes must work in space.", ar: "تفسير سبب حاجة بعض التلسكوبات إلى العمل في الفضاء." },
  ],
  prerequisites: {
    en: "Lesson 1 of this path; scientific notation.",
    ar: "الدرس الأول من هذا المسار؛ الترميز العلمي.",
  },
  sections: [
    {
      id: "question",
      heading: { en: "Start with a question", ar: "ابدأ بسؤال" },
      body: [
        {
          en: "We cannot visit the stars, take samples or put a thermometer on them. Almost everything we know about them comes from one thing that travels to us across space. What is it — and how much information can it carry?",
          ar: "لا نستطيع زيارة النجوم ولا أخذ عيّنات منها ولا وضع مقياس حرارة عليها. فمعظم ما نعرفه عنها يأتي من شيء واحد يقطع الفضاء إلينا. فما هو — وكم من المعلومات يمكن أن يحمل؟",
        },
      ],
    },
    {
      id: "waves",
      heading: { en: "Light as a wave", ar: "الضوء موجةً" },
      body: [
        {
          en: "Light is an electromagnetic wave. Its wavelength λ is the distance between two crests; its frequency f is how many crests pass each second. In a vacuum all light travels at the same speed, c ≈ 3.00 × 10⁸ m/s, so c = λ f: a shorter wavelength always means a higher frequency.",
          ar: "الضوء موجة كهرومغناطيسية. طولها الموجي λ هو المسافة بين قمّتين متتاليتين، وترددها f هو عدد القمم التي تمر كل ثانية. وفي الفراغ ينتقل كل الضوء بالسرعة نفسها c ≈ 3.00 × 10⁸ م/ث، لذلك c = λ f: الطول الموجي الأقصر يعني دائمًا ترددًا أعلى.",
        },
      ],
    },
    {
      id: "spectrum",
      heading: { en: "The electromagnetic spectrum", ar: "الطيف الكهرومغناطيسي" },
      body: [
        {
          en: "Visible light, from about 400 nm (violet) to 700 nm (red), is only a tiny part of the full spectrum. From longest to shortest wavelength: radio, microwave, infrared, visible, ultraviolet, X-rays and gamma rays. All are the same kind of wave; only the wavelength differs.",
          ar: "الضوء المرئي، من نحو 400 نانومتر (البنفسجي) إلى 700 نانومتر (الأحمر)، جزء صغير جدًا من الطيف الكامل. ومن الأطول طولًا موجيًا إلى الأقصر: الراديو، والموجات الدقيقة (الميكروويف)، والأشعة تحت الحمراء، والمرئي، والأشعة فوق البنفسجية، والأشعة السينية، وأشعة غاما. كلها النوع نفسه من الموجات، ولا يختلف إلا الطول الموجي.",
        },
        {
          en: "Each band shows different things: radio reveals cold gas, infrared sees through dust to newborn stars, visible light shows the surfaces of stars like the Sun, and X-rays show gas at millions of degrees.",
          ar: "يكشف كل نطاق أشياء مختلفة: الراديو يكشف الغاز البارد، والأشعة تحت الحمراء ترى عبر الغبار نجومًا حديثة الولادة، والضوء المرئي يُظهر أسطح نجوم مثل الشمس، والأشعة السينية تُظهر غازًا حرارته ملايين الدرجات.",
        },
      ],
    },
    {
      id: "photons",
      heading: { en: "Light as photons", ar: "الضوء فوتوناتٍ" },
      body: [
        {
          en: "Light also arrives in packets of energy called photons. A photon’s energy is E = h f, where Planck’s constant h ≈ 6.626 × 10⁻³⁴ J·s. Higher frequency means more energetic photons: one X-ray photon carries roughly a thousand times the energy of a visible one.",
          ar: "يصل الضوء أيضًا في حزم من الطاقة تُسمّى الفوتونات. طاقة الفوتون E = h f، حيث ثابت بلانك h ≈ 6.626 × 10⁻³⁴ جول·ث. التردد الأعلى يعني فوتونات أعلى طاقة: فوتون الأشعة السينية يحمل نحو ألف ضعف طاقة فوتون مرئي.",
        },
      ],
    },
    {
      id: "atmosphere",
      heading: { en: "Why some telescopes go to space", ar: "لماذا تذهب بعض التلسكوبات إلى الفضاء" },
      body: [
        {
          en: "Earth’s atmosphere lets visible light and most radio waves through, but it absorbs most ultraviolet, X-rays and gamma rays, and much of the infrared. That protects life, but it means astronomers must put those telescopes above the atmosphere — on satellites such as Chandra (X-rays) or JWST (infrared).",
          ar: "يسمح الغلاف الجوي للأرض بمرور الضوء المرئي ومعظم موجات الراديو، لكنه يمتص معظم الأشعة فوق البنفسجية والسينية وأشعة غاما وجزءًا كبيرًا من الأشعة تحت الحمراء. وهذا يحمي الحياة، لكنه يعني أن على الفلكيين وضع تلك التلسكوبات فوق الغلاف الجوي — على أقمار صناعية مثل «تشاندرا» (الأشعة السينية) و«جيمس ويب» (الأشعة تحت الحمراء).",
        },
      ],
    },
  ],
  vocabulary: ["wavelength", "frequency", "photon", "electromagnetic-spectrum"],
  workedExample: {
    heading: { en: "Worked example: green light", ar: "مثال محلول: الضوء الأخضر" },
    body: [
      {
        en: "Green light has λ = 500 nm = 5.00 × 10⁻⁷ m.",
        ar: "للضوء الأخضر λ = 500 نانومتر = 5.00 × 10⁻⁷ م.",
      },
      {
        en: "Frequency: f = c / λ = (3.00 × 10⁸) ÷ (5.00 × 10⁻⁷) = 6.00 × 10¹⁴ Hz.",
        ar: "التردد: f = c / λ = (3.00 × 10⁸) ÷ (5.00 × 10⁻⁷) = 6.00 × 10¹⁴ هرتز.",
      },
      {
        en: "Photon energy: E = h f = (6.626 × 10⁻³⁴) × (6.00 × 10¹⁴) ≈ 3.98 × 10⁻¹⁹ J — tiny, which is why we notice light only when enormous numbers of photons arrive.",
        ar: "طاقة الفوتون: E = h f = (6.626 × 10⁻³⁴) × (6.00 × 10¹⁴) ≈ 3.98 × 10⁻¹⁹ جول — قيمة ضئيلة، ولهذا لا نلاحظ الضوء إلا عندما تصل أعداد هائلة من الفوتونات.",
      },
    ],
  },
  explore: {
    kind: "tools",
    tools: ["wwt", "phet-blackbody"],
    prompt: {
      en: "In WorldWide Telescope, look at the same region of the sky (for example the centre of the Milky Way) in visible light and then in infrared or X-ray imagery. List what appears in one band but not in the other.",
      ar: "في WorldWide Telescope، انظر إلى المنطقة نفسها من السماء (مثل مركز درب التبانة) بالضوء المرئي، ثم بصور الأشعة تحت الحمراء أو السينية. اكتب ما يظهر في نطاق ولا يظهر في الآخر.",
    },
  },
  activity: {
    link: { label: { en: "WorldWide Telescope (official)", ar: "WorldWide Telescope (الرسمي)" }, href: "https://www.worldwidetelescope.org/About/WebClient" },
    heading: { en: "Try it: one sky, many kinds of light", ar: "نشاط: سماء واحدة وأنواع كثيرة من الضوء" },
    intro: {
      en: "Compare three bands and calculate the photon energy for each.",
      ar: "قارن ثلاثة نطاقات واحسب طاقة الفوتون لكل منها.",
    },
    steps: [
      { en: "Choose one object (the Orion Nebula or the Milky Way centre).", ar: "اختر جرمًا واحدًا (سديم الجبّار أو مركز درب التبانة)." },
      { en: "View it in visible light and in one other band; describe the difference.", ar: "انظر إليه بالضوء المرئي وبنطاق آخر؛ وصِف الفرق." },
      { en: "Calculate f and E for infrared light of λ = 10 µm.", ar: "احسب f وE لأشعة تحت حمراء طولها الموجي λ = 10 ميكرومتر." },
      { en: "Calculate f and E for an X-ray of λ = 1 nm.", ar: "احسب f وE لأشعة سينية طولها الموجي λ = 1 نانومتر." },
      { en: "How many times more energetic is the X-ray photon? Which telescope would you need for each band?", ar: "كم مرة تزيد طاقة فوتون الأشعة السينية؟ وأيّ تلسكوب تحتاج إليه لكل نطاق؟" },
    ],
  },
  observationFields: [
    { id: "object", label: { en: "Object", ar: "الجرم" } },
    { id: "bands", label: { en: "Bands compared", ar: "النطاقات التي قارنتها" } },
    { id: "ir", label: { en: "Infrared (10 µm): f and E", ar: "تحت الحمراء (10 ميكرومتر): f وE" } },
    { id: "xray", label: { en: "X-ray (1 nm): f and E", ar: "السينية (1 نانومتر): f وE" } },
    { id: "observed", label: { en: "What appears in one band but not the other", ar: "ما يظهر في نطاق ولا يظهر في الآخر" } },
    { id: "inferred", label: { en: "Ratio of photon energies, and where each telescope must be", ar: "نسبة طاقتي الفوتونين، وأين يجب أن يوجد كل تلسكوب" } },
  ],
  misconceptions: [
    { en: "Radio waves are light too — electromagnetic waves — not sound.", ar: "موجات الراديو ضوء أيضًا — موجات كهرومغناطيسية — وليست صوتًا." },
    { en: "All light travels at the same speed in a vacuum; blue light is not faster than red.", ar: "ينتقل كل الضوء بالسرعة نفسها في الفراغ؛ فالضوء الأزرق ليس أسرع من الأحمر." },
    { en: "Most of the electromagnetic spectrum is invisible to us; visible light is a very narrow band.", ar: "معظم الطيف الكهرومغناطيسي غير مرئي لنا؛ فالضوء المرئي نطاق ضيق جدًا." },
    { en: "Colours in many space images are chosen to show invisible bands; they are not what the eye would see.", ar: "الألوان في كثير من صور الفضاء مختارة لإظهار نطاقات غير مرئية؛ وليست ما ستراه العين." },
  ],
  quiz: [
    {
      id: "q1",
      prompt: { en: "If the wavelength of light gets shorter, its frequency…", ar: "إذا قصر الطول الموجي للضوء، فإن تردده…" },
      options: [
        { en: "Increases", ar: "يزداد" },
        { en: "Decreases", ar: "يقل" },
        { en: "Stays the same", ar: "يبقى ثابتًا" },
        { en: "Becomes zero", ar: "يصبح صفرًا" },
      ],
      correct: 0,
      explanation: {
        en: "c = λf with c fixed, so a shorter λ means a higher f.",
        ar: "c = λf وc ثابتة، فالطول الموجي الأقصر يعني ترددًا أعلى.",
      },
    },
    {
      id: "q2",
      prompt: { en: "Which band has the most energetic photons?", ar: "أيّ النطاقات له الفوتونات الأعلى طاقة؟" },
      options: [
        { en: "Radio", ar: "الراديو" },
        { en: "Infrared", ar: "تحت الحمراء" },
        { en: "Visible", ar: "المرئي" },
        { en: "Gamma rays", ar: "أشعة غاما" },
      ],
      correct: 3,
      explanation: {
        en: "Gamma rays have the shortest wavelength and highest frequency, so E = hf is largest.",
        ar: "لأشعة غاما أقصر طول موجي وأعلى تردد، فتكون E = hf أكبر ما يمكن.",
      },
    },
    {
      id: "q3",
      prompt: { en: "Why are X-ray telescopes put on satellites?", ar: "لماذا توضع تلسكوبات الأشعة السينية على أقمار صناعية؟" },
      options: [
        { en: "To get closer to the stars", ar: "لتقترب من النجوم" },
        { en: "Earth’s atmosphere absorbs X-rays", ar: "لأن الغلاف الجوي يمتص الأشعة السينية" },
        { en: "X-rays only exist in space at night", ar: "لأن الأشعة السينية لا توجد إلا في الفضاء ليلًا" },
        { en: "Because of light pollution", ar: "بسبب التلوث الضوئي" },
      ],
      correct: 1,
      explanation: {
        en: "The atmosphere blocks X-rays, so they never reach the ground. Getting a few hundred kilometres closer to stars makes no real difference.",
        ar: "يحجب الغلاف الجوي الأشعة السينية فلا تصل إلى سطح الأرض. أما الاقتراب بضع مئات من الكيلومترات من النجوم فلا يُحدث فرقًا يُذكر.",
      },
    },
    {
      id: "q4",
      prompt: { en: "Light of frequency 1.5 × 10¹⁴ Hz has a wavelength of…", ar: "ضوء تردده 1.5 × 10¹⁴ هرتز طوله الموجي…" },
      options: [
        { en: "200 nm", ar: "200 نانومتر" },
        { en: "500 nm", ar: "500 نانومتر" },
        { en: "2 µm (infrared)", ar: "2 ميكرومتر (تحت الحمراء)" },
        { en: "2 m (radio)", ar: "2 متر (راديو)" },
      ],
      correct: 2,
      explanation: {
        en: "λ = c / f = 3.00 × 10⁸ ÷ 1.5 × 10¹⁴ = 2 × 10⁻⁶ m = 2 µm, which is infrared.",
        ar: "λ = c / f = 3.00 × 10⁸ ÷ 1.5 × 10¹⁴ = 2 × 10⁻⁶ م = 2 ميكرومتر، وهي أشعة تحت حمراء.",
      },
    },
    {
      id: "q5",
      prompt: { en: "Why are infrared telescopes good for studying newborn stars?", ar: "لماذا تفيد تلسكوبات الأشعة تحت الحمراء في دراسة النجوم حديثة الولادة؟" },
      options: [
        { en: "Infrared passes through the dust that hides them", ar: "لأن الأشعة تحت الحمراء تنفذ عبر الغبار الذي يخفيها" },
        { en: "Newborn stars give off only radio waves", ar: "لأن النجوم الحديثة لا تُصدر إلا موجات راديو" },
        { en: "Infrared is faster than visible light", ar: "لأن الأشعة تحت الحمراء أسرع من الضوء المرئي" },
        { en: "Infrared photons have the most energy", ar: "لأن فوتونات تحت الحمراء هي الأعلى طاقة" },
      ],
      correct: 0,
      explanation: {
        en: "Stars form inside dusty clouds. Visible light is blocked by the dust, but longer infrared wavelengths get through.",
        ar: "تتكوّن النجوم داخل سحب مليئة بالغبار. يحجب الغبار الضوء المرئي، لكن الأطوال الموجية الأطول للأشعة تحت الحمراء تنفذ عبره.",
      },
    },
  ],
  further: [
    { label: { en: "OpenStax Astronomy 2e — Radiation and Spectra", ar: "OpenStax Astronomy 2e — الإشعاع والأطياف" }, href: "https://openstax.org/books/astronomy-2e/pages/preface", external: true },
    { label: { en: "NASA Learning Resources", ar: "موارد ناسا التعليمية" }, href: "https://www.nasa.gov/learning-resources/", external: true },
    { label: { en: "Next: blackbody radiation", ar: "التالي: إشعاع الجسم الأسود" }, href: "/learn/blackbody-radiation", external: false },
  ],
  references: ["S01", "S10"],
  reviewNote: {
    en: "Draft content, awaiting science review and Arabic-language review before public release. Constants are rounded to three significant figures.",
    ar: "محتوى مسودة، بانتظار المراجعة العلمية ومراجعة اللغة العربية قبل النشر العام. الثوابت مقرّبة إلى ثلاثة أرقام معنوية.",
  },
};
