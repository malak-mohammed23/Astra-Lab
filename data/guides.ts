import type { L } from "@/lib/i18n";

export interface Guide {
  id: string;
  title: L;
  summary: L;
  points: L[];
  example: L;
}

export const guides: Guide[] = [
  {
    id: "reading-graphs",
    title: { en: "Reading a scientific graph", ar: "قراءة رسم بياني علمي" },
    summary: {
      en: "Before you interpret a graph, find out exactly what it shows.",
      ar: "قبل أن تفسّر رسمًا بيانيًا، اعرف بدقّة ماذا يعرض.",
    },
    points: [
      { en: "Read the title, then each axis label and its unit.", ar: "اقرأ العنوان، ثم عنوان كل محور ووحدته." },
      {
        en: "Check the scale: linear or logarithmic? Does an axis run in an unusual direction?",
        ar: "تحقّق من المقياس: خطي أم لوغاريتمي؟ هل يسير أحد المحاور في اتجاه غير معتاد؟",
      },
      {
        en: "Separate the overall trend from scatter (noise) and from gaps (missing data).",
        ar: "افصل الاتجاه العام عن التشتّت (الضوضاء) وعن الفجوات (البيانات المفقودة).",
      },
      { en: "Describe what you see before saying why it happens.", ar: "صِف ما تراه قبل أن تقول لماذا يحدث." },
    ],
    example: {
      en: "On an H–R diagram the temperature axis usually increases to the LEFT. Misreading that one detail reverses every conclusion.",
      ar: "في مخطط H–R تزداد درجة الحرارة عادةً نحو اليسار. إساءة قراءة هذا التفصيل وحده تقلب كل الاستنتاجات.",
    },
  },
  {
    id: "units",
    title: { en: "Units and scientific notation", ar: "الوحدات والترميز العلمي" },
    summary: {
      en: "A number without a unit is not a measurement.",
      ar: "العدد بلا وحدة ليس قياسًا.",
    },
    points: [
      { en: "Always write the unit next to every value.", ar: "اكتب الوحدة دائمًا بجانب كل قيمة." },
      {
        en: "Scientific notation: 1.5 × 10⁸ km means 150,000,000 km.",
        ar: "الترميز العلمي: ‎1.5 × 10⁸ km‎ تعني 150,000,000 كيلومتر.",
      },
      {
        en: "Model units (as in Orbit Investigator) are not kilometres or seconds — say so.",
        ar: "وحدات النموذج (كما في محقّق المدارات) ليست كيلومترات ولا ثوانيَ — صرّح بذلك.",
      },
      { en: "Angles: degrees (°) describe directions, not distances.", ar: "الزوايا: الدرجات (°) تصف اتجاهات، لا مسافات." },
    ],
    example: {
      en: "“Altitude 35°” is an angle above the horizon — not 35 km.",
      ar: "«ارتفاع زاوي 35°» زاوية فوق الأفق — وليس 35 كيلومترًا.",
    },
  },
  {
    id: "model-vs-observation",
    title: { en: "Model vs observation", ar: "النموذج مقابل الرصد" },
    summary: {
      en: "Know whether you are looking at the universe or at a calculation about it.",
      ar: "اعرف هل تنظر إلى الكون أم إلى حساب عنه.",
    },
    points: [
      {
        en: "Observed data: measured by an instrument — e.g. a TESS light curve.",
        ar: "البيانات الرصدية: قاسها جهاز — مثل منحنى ضوء من TESS.",
      },
      {
        en: "Simulated output: computed from equations and assumptions — e.g. Orbit Investigator.",
        ar: "مخرجات المحاكاة: محسوبة من معادلات وافتراضات — مثل محقّق المدارات.",
      },
      {
        en: "Synthetic data: invented for practice. It must always be labelled.",
        ar: "البيانات الاصطناعية: مُنشأة للتدريب. يجب وسمها دائمًا.",
      },
      {
        en: "A model is only as good as its assumptions — list them.",
        ar: "جودة النموذج لا تتجاوز جودة افتراضاته — اذكرها.",
      },
    ],
    example: {
      en: "Every chart in ASTRA LAB carries a visible label: Observed, Simulated or Synthetic.",
      ar: "يحمل كل رسم بياني في ASTRA LAB وسمًا ظاهرًا: رصدي، أو محاكاة، أو اصطناعي.",
    },
  },
  {
    id: "uncertainty",
    title: { en: "Uncertainty and data quality", ar: "عدم اليقين وجودة البيانات" },
    summary: {
      en: "Every measurement and every numerical model has limits. Report them.",
      ar: "لكل قياس ولكل نموذج عددي حدود. أبلغ عنها.",
    },
    points: [
      { en: "Measurements scatter; one point is rarely proof.", ar: "تتشتّت القياسات؛ نقطة واحدة نادرًا ما تكون دليلًا." },
      {
        en: "Quality flags mark data affected by known problems — never delete them silently.",
        ar: "علامات الجودة تميّز البيانات المتأثرة بمشكلات معروفة — لا تحذفها أبدًا دون توثيق.",
      },
      {
        en: "Numerical models have errors too: Orbit Investigator reports its energy drift.",
        ar: "للنماذج العددية أخطاؤها أيضًا: يُبلغ محقّق المدارات عن انحراف الطاقة لديه.",
      },
      {
        en: "Ask: what else could produce this result?",
        ar: "اسأل: ما الذي يمكن أن ينتج هذه النتيجة أيضًا؟",
      },
    ],
    example: {
      en: "A dip in a light curve could be a transit — or a starspot, an eclipsing binary or an instrument effect.",
      ar: "قد يكون انخفاض منحنى الضوء عبورًا — أو بقعة نجمية، أو نجمًا ثنائيًا كاسفًا، أو أثرًا من الجهاز.",
    },
  },
  {
    id: "scientific-report",
    title: { en: "Writing a short scientific report", ar: "كتابة تقرير علمي قصير" },
    summary: {
      en: "Claim, evidence, reasoning — and the limits.",
      ar: "ادّعاء، ودليل، وتعليل — والقيود.",
    },
    points: [
      { en: "Question: what did you investigate?", ar: "السؤال: ماذا بحثت؟" },
      { en: "Method: what did you change, and what did you keep fixed?", ar: "المنهج: ماذا غيّرت، وماذا ثبّت؟" },
      {
        en: "Evidence: values with units, from your evidence table.",
        ar: "الدليل: قيم مع وحداتها، من جدول الأدلة لديك.",
      },
      {
        en: "Conclusion and limitations: what the evidence supports — and what it does not.",
        ar: "الاستنتاج والقيود: ما يدعمه الدليل — وما لا يدعمه.",
      },
    ],
    example: {
      en: "“In the model, runs with f < 1.41 stayed bound (ε < 0) and runs with f > 1.41 escaped (ε > 0).”",
      ar: "«في النموذج، بقيت التجارب ذات f < 1.41 مقيّدة (ε < 0)، وأفلتت التجارب ذات f > 1.41 (ε > 0).»",
    },
  },
  {
    id: "citing",
    title: { en: "Citing sources and figures", ar: "توثيق المصادر والأشكال" },
    summary: {
      en: "Say where every fact, figure and dataset came from.",
      ar: "اذكر مصدر كل حقيقة وكل شكل وكل مجموعة بيانات.",
    },
    points: [
      { en: "Author or organization, title, date or version, URL, date accessed.", ar: "المؤلف أو الجهة، العنوان، التاريخ أو الإصدار، الرابط، تاريخ الاطلاع." },
      {
        en: "Images on official sites can still belong to third parties — check the credit line.",
        ar: "قد تعود الصور على المواقع الرسمية لأطراف ثالثة — تحقّق من سطر النسب.",
      },
      {
        en: "Open licenses have conditions (e.g. CC BY-NC-SA). Follow them.",
        ar: "للتراخيص المفتوحة شروط (مثل CC BY-NC-SA). التزم بها.",
      },
      {
        en: "Write explanations in your own words; link to the original.",
        ar: "اكتب الشروح بكلماتك، وضع رابطًا للأصل.",
      },
    ],
    example: {
      en: "Fraknoi, Morrison & Wolff, Astronomy 2e, OpenStax, Ch. 2. CC BY-NC-SA 4.0. Accessed 2026-12-09.",
      ar: "Fraknoi وMorrison وWolff، ‏Astronomy 2e، ‏OpenStax، الفصل 2. ‏CC BY-NC-SA 4.0. تاريخ الاطلاع 2026-12-09.",
    },
  },
];
