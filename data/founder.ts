import type { L } from "@/lib/i18n";

/**
 * Founder profile — from "Malak Mohamed — Achievements & Experience Record"
 * (compiled 10 December 2026). Status labels are kept exactly as cautious as
 * the record; private context (finances, family, grades) is intentionally omitted.
 */

export interface Entry {
  title: L;
  status: L;
  when: string;
  text: L;
}

export const founder = {
  name: { en: "Malak Mohamed", ar: "ملك محمد" },
  role: {
    en: "Founder of ASTRA LAB · STEM student, Ismailia, Egypt",
    ar: "مؤسِّسة ASTRA LAB · طالبة STEM، الإسماعيلية، مصر",
  },
  github: "https://github.com/malak-mohammed23",
  bio: [
    {
      en: "Malak is a Grade 11 student at STEM Ismailia School in Egypt (expected graduation 2028). She is heading toward engineering — especially aerospace engineering and the physical systems behind aircraft and spacecraft — with a strong interest in astronomy, avionics, control systems, mechanical design, renewable energy and applied research.",
      ar: "ملك طالبة في الصف الحادي عشر بمدرسة STEM الإسماعيلية في مصر (التخرّج المتوقّع 2028). تتجه نحو الهندسة — وخاصة هندسة الطيران والفضاء والأنظمة الفيزيائية وراء الطائرات والمركبات الفضائية — مع اهتمام كبير بعلم الفلك وأنظمة الطيران الإلكترونية وأنظمة التحكم والتصميم الميكانيكي والطاقة المتجددة والبحث التطبيقي.",
    },
    {
      en: "She learns by building: starting from questions about how hardware works, then moving through Arduino, sensors, astronomy and engineering projects — testing, failing, debugging and redesigning. ASTRA LAB grew from the same habit: she founded her school’s astronomy club to share what she was learning, and this platform is the next step.",
      ar: "تتعلّم بالبناء: تبدأ بأسئلة عن طريقة عمل الأجهزة، ثم تنتقل إلى Arduino والحساسات والفلك والمشروعات الهندسية — تختبر وتخطئ وتصحّح وتعيد التصميم. ومن العادة نفسها وُلدت ASTRA LAB: أسّست نادي الفلك في مدرستها لتشارك ما تتعلّمه، وهذه المنصة هي الخطوة التالية.",
    },
  ] as L[],
  focus: [
    { en: "Aerospace engineering", ar: "هندسة الطيران والفضاء" },
    { en: "Astronomy", ar: "علم الفلك" },
    { en: "Avionics & control systems", ar: "أنظمة الطيران الإلكترونية والتحكم" },
    { en: "Renewable energy", ar: "الطاقة المتجددة" },
    { en: "Embedded systems", ar: "الأنظمة المدمجة" },
    { en: "Applied research", ar: "البحث التطبيقي" },
  ] as L[],
};

export const projects: Entry[] = [
  {
    title: { en: "SAVOX — sustainable vertical-axis wind turbine", ar: "SAVOX — توربين رياح رأسي المحور مستدام" },
    status: { en: "Built, tested and iterated · Smart Innovation Competition finalist", ar: "بُني واختُبر وطُوّر · متأهّلة لنهائي مسابقة الابتكار الذكي" },
    when: "2026",
    text: {
      en: "A compact modified Savonius turbine with blades partly made from recycled plastic and a DC generator. As the team’s Electrical Systems & Hardware Integration Lead, Malak handled generator integration, circuits, load testing, voltage/current measurement and uncertainty analysis, and proposed voltage-regulation and MPPT improvements. A proof-of-concept prototype.",
      ar: "توربين سافونيوس معدّل ومدمج، بشفرات مصنوعة جزئيًا من بلاستيك معاد تدويره ومولّد تيار مستمر. بصفتها مسؤولة الأنظمة الكهربائية ودمج العتاد في الفريق، تولّت ملك دمج المولّد والدوائر واختبارات الحِمل وقياس الجهد والتيار وتحليل عدم اليقين، واقترحت تحسينات لتنظيم الجهد وتتبّع نقطة القدرة القصوى. نموذج أوّلي لإثبات الفكرة.",
    },
  },
  {
    title: { en: "Smart active packaging for zucchini freshness", ar: "تغليف نشط ذكي للحفاظ على طزاجة الكوسة" },
    status: { en: "Grade 11 capstone · prototype with preliminary testing", ar: "مشروع التخرّج للصف الحادي عشر · نموذج أولي واختبارات تمهيدية" },
    when: "2026–2027",
    text: {
      en: "A team prototype combining a natural biopolymer coating, a hibiscus-based pH freshness indicator and an ESP32 sensor system (temperature, humidity, gas and colour). Preliminary observations only; the team documents its sensor limits openly.",
      ar: "نموذج أولي جماعي يجمع طلاءً حيويًا طبيعيًا، ومؤشّر طزاجة يعتمد على الكركديه ودرجة الحموضة، ونظام حساسات ESP32 (حرارة ورطوبة وغاز ولون). ملاحظات تمهيدية فقط، ويوثّق الفريق حدود الحساسات بوضوح.",
    },
  },
  {
    title: { en: "The Right Moment — predicting customer churn", ar: "اللحظة المناسبة — التنبؤ بتسرّب العملاء" },
    status: { en: "Completed GCI World 2026 final project", ar: "المشروع النهائي لبرنامج GCI World 2026 — مكتمل" },
    when: "Nov 2026",
    text: {
      en: "An individual analysis of 100,000 telecom customer records: exploratory analysis, hypothesis testing and a LightGBM churn-risk model (ROC-AUC 0.70 vs 0.64 for logistic regression), leading to three targeted retention strategies and a designed A/B pilot. An analytical proof of concept.",
      ar: "تحليل فردي لـ100,000 سجل عملاء في شركة اتصالات: تحليل استكشافي واختبار فرضيات ونموذج LightGBM لمخاطر التسرّب (ROC-AUC ‏0.70 مقابل 0.64 للانحدار اللوجستي)، انتهى بثلاث استراتيجيات استبقاء موجّهة وتصميم تجربة A/B. إثبات مفهوم تحليلي.",
    },
  },
  {
    title: { en: "Flood and surface change in Guayas, Ecuador (NISAR data)", ar: "الفيضانات وتغيّر السطح في غوياس بالإكوادور (بيانات NISAR)" },
    status: { en: "NASA Space Apps Challenge · team project, methodology", ar: "تحدّي NASA Space Apps · مشروع فريق، المنهجية" },
    when: "2026",
    text: {
      en: "Defined the study area and compared a baseline period with a later observation window across four sub-basins using NISAR satellite data, supporting the team’s web project.",
      ar: "حدّدت منطقة الدراسة وقارنت فترة أساس بنافذة رصد لاحقة عبر أربعة أحواض فرعية باستخدام بيانات القمر الصناعي NISAR، دعمًا لمشروع الفريق على الويب.",
    },
  },
  {
    title: { en: "ASTRA LAB — this platform", ar: "ASTRA LAB — هذه المنصة" },
    status: { en: "Ongoing", ar: "مستمر" },
    when: "2026",
    text: {
      en: "A bilingual astronomy platform that connects lessons, educational physics models and guided missions. Built openly, with every source cited and every model’s limits shown.",
      ar: "منصة فلك ثنائية اللغة تربط الدروس بالنماذج الفيزيائية التعليمية والمهام الموجّهة. تُبنى بشفافية، مع ذكر كل مصدر وإظهار حدود كل نموذج.",
    },
  },
  {
    title: { en: "ASTRA HAVEN — space-settlement concept", ar: "ASTRA HAVEN — تصوّر لمستوطنة فضائية" },
    status: { en: "Ongoing design and research", ar: "تصميم وبحث مستمران" },
    when: "2026",
    text: {
      en: "An early-stage settlement design exploring artificial gravity and Coriolis effects, with engineering subsystems still in development.",
      ar: "تصميم مستوطنة في مرحلة مبكرة يستكشف الجاذبية الاصطناعية وتأثيرات كوريوليس، وما زالت أنظمتها الهندسية الفرعية قيد التطوير.",
    },
  },
  {
    title: { en: "Microplastics, drought and soil texture in wheat roots", ar: "اللدائن الدقيقة والجفاف وقوام التربة وجذور القمح" },
    status: { en: "Research design (planned experiment)", ar: "تصميم بحث (تجربة مخطّطة)" },
    when: "2026",
    text: {
      en: "A factorial experiment design testing how microplastic exposure, water availability and soil type interact to affect wheat root development, with analysis planned as a three-way ANOVA.",
      ar: "تصميم تجربة عاملية يختبر كيف يتفاعل التعرّض للدائن الدقيقة وتوافر الماء ونوع التربة في نمو جذور القمح، مع تحليل مخطّط بتحليل التباين الثلاثي.",
    },
  },
  {
    title: { en: "Robotics and Arduino builds", ar: "مشروعات الروبوتات وArduino" },
    status: { en: "Hands-on projects and workshop", ar: "مشروعات عملية وورشة عمل" },
    when: "2025–2026",
    text: {
      en: "An obstacle-avoiding robot, an RC car, a smart traffic light for emergency vehicles, and the electrical circuit for a medical-robotics team prototype (Fusion 360 and module integration).",
      ar: "روبوت يتفادى العوائق، وسيارة تحكّم عن بُعد، وإشارة مرور ذكية لمركبات الطوارئ، والدائرة الكهربائية لنموذج فريق في الروبوتات الطبية (Fusion 360 ودمج الوحدات).",
    },
  },
];

export const recognition: Entry[] = [
  {
    title: { en: "Smart Innovation Competition (SIC) — SAVOX", ar: "مسابقة الابتكار الذكي (SIC) — SAVOX" },
    status: { en: "Finalist", ar: "متأهّلة للنهائي" },
    when: "2026",
    text: { en: "With a three-student team.", ar: "ضمن فريق من ثلاثة طلاب." },
  },
  {
    title: { en: "International Youth Math Challenge (IYMC)", ar: "التحدّي الدولي للرياضيات للشباب (IYMC)" },
    status: { en: "Pre-Final qualifier", ar: "متأهّلة للمرحلة قبل النهائية" },
    when: "2026",
    text: { en: "Algebra, number theory, geometry, combinatorics and proof writing.", ar: "الجبر ونظرية الأعداد والهندسة والتوافقيات وكتابة البراهين." },
  },
  {
    title: { en: "Purple Comet Math Meet", ar: "مسابقة Purple Comet للرياضيات" },
    status: { en: "Finalist", ar: "متأهّلة للنهائي" },
    when: "",
    text: { en: "Team problem-solving under time pressure.", ar: "حلّ مسائل جماعي تحت ضغط الوقت." },
  },
  {
    title: { en: "NASA Space Apps Challenge", ar: "تحدّي NASA Space Apps" },
    status: { en: "Participant · project contributor", ar: "مشاركة · مساهِمة في مشروع" },
    when: "2026",
    text: { en: "Methodology for the Guayas flood-analysis project.", ar: "منهجية مشروع تحليل فيضانات غوياس." },
  },
];

export const leadership: Entry[] = [
  {
    title: { en: "STEM Astronomy Club, STEM Ismailia", ar: "نادي الفلك، مدرسة STEM الإسماعيلية" },
    status: { en: "Founder and Head", ar: "المؤسِّسة والرئيسة" },
    when: "2026–",
    text: {
      en: "Started the club from a personal interest in astronomy; runs topic selection, research-based talks, discussions and Q&A, including teaching older students.",
      ar: "أسّست النادي انطلاقًا من شغفها بالفلك؛ تدير اختيار الموضوعات والعروض المبنية على البحث والنقاشات والأسئلة، بما في ذلك تدريس طلاب أكبر سنًّا.",
    },
  },
  {
    title: { en: "STRATOS — Avionics & Control Systems Committee", ar: "STRATOS — لجنة أنظمة الطيران الإلكترونية والتحكم" },
    status: { en: "Head of Committee", ar: "رئيسة اللجنة" },
    when: "Jul 2026–",
    text: {
      en: "Leads technical direction, project planning and mentoring; explains core avionics and control concepts to around 16 students.",
      ar: "تقود التوجّه التقني وتخطيط المشروعات والإرشاد؛ وتشرح مفاهيم أنظمة الطيران الإلكترونية والتحكم لنحو 16 طالبًا وطالبة.",
    },
  },
  {
    title: { en: "STRATOS Astro Club", ar: "نادي STRATOS للفلك" },
    status: { en: "Vice Head", ar: "نائبة الرئيس" },
    when: "2026",
    text: { en: "Helps lead an astronomy-focused student community.", ar: "تشارك في قيادة مجتمع طلابي يركّز على الفلك." },
  },
  {
    title: { en: "TEDx", ar: "TEDx" },
    status: { en: "Ambassador", ar: "سفيرة" },
    when: "2026",
    text: { en: "Promotes educational initiatives and student engagement.", ar: "تروّج للمبادرات التعليمية ومشاركة الطلاب." },
  },
  {
    title: { en: "STEM Capstone Organizing Committee", ar: "اللجنة المنظِّمة لمعرض مشروعات التخرّج STEM" },
    status: { en: "Committee member", ar: "عضوة اللجنة" },
    when: "2026",
    text: { en: "Event logistics and project presentations.", ar: "تنظيم الفعالية وعروض المشروعات." },
  },
  {
    title: { en: "Basmet Shabab youth initiative", ar: "مبادرة بسمة شباب" },
    status: { en: "Former HR Head, Ismailia", ar: "رئيسة الموارد البشرية سابقًا، الإسماعيلية" },
    when: "",
    text: {
      en: "Recruitment and volunteer coordination for a team of about 55 members.",
      ar: "الاستقطاب وتنسيق المتطوّعين لفريق يضم نحو 55 عضوًا.",
    },
  },
];

export const programs: Entry[] = [
  {
    title: { en: "GCI World 2026 — Matsuo-Iwasawa Lab, The University of Tokyo", ar: "GCI World 2026 — مختبر ماتسو-إيواساوا، جامعة طوكيو" },
    status: { en: "Final assignment completed", ar: "أكملت المشروع النهائي" },
    when: "Nov 2026",
    text: { en: "Data-science programme; final project “The Right Moment”.", ar: "برنامج في علم البيانات؛ المشروع النهائي «اللحظة المناسبة»." },
  },
  {
    title: { en: "Girls Who Code — Pathways", ar: "Girls Who Code — برنامج Pathways" },
    status: { en: "Accepted", ar: "مقبولة" },
    when: "Fall 2026",
    text: { en: "Programming and computational thinking.", ar: "البرمجة والتفكير الحاسوبي." },
  },
  {
    title: { en: "Young Researchers Initiative (YRI)", ar: "مبادرة الباحثين الشباب (YRI)" },
    status: { en: "Accepted", ar: "مقبولة" },
    when: "2026",
    text: { en: "Research skills and scientific writing.", ar: "مهارات البحث والكتابة العلمية." },
  },
  {
    title: { en: "New York Academy of Sciences — Junior Academy Innovation Challenge", ar: "أكاديمية نيويورك للعلوم — تحدّي الابتكار للأكاديمية الصغرى" },
    status: { en: "Participant", ar: "مشاركة" },
    when: "Fall 2026",
    text: { en: "International team challenge: “Climatizing Infrastructure: Green Retrofit”.", ar: "تحدٍّ دولي جماعي: «تكييف البنية التحتية مع المناخ: التحديث الأخضر»." },
  },
  {
    title: { en: "Leaf Autumn Cohort", ar: "دفعة Leaf الخريفية" },
    status: { en: "Cohort participant", ar: "مشاركة في الدفعة" },
    when: "Autumn 2026",
    text: { en: "A five-week programme.", ar: "برنامج مدته خمسة أسابيع." },
  },
  {
    title: { en: "EGYSTEM Arduino course · CS50x (Harvard) · Start It Right Bootcamp", ar: "دورة EGYSTEM لـArduino · CS50x (هارفارد) · معسكر Start It Right" },
    status: { en: "Courses and training", ar: "دورات وتدريب" },
    when: "",
    text: {
      en: "Electronics, sensors and C++; introductory computer science; and a career-planning bootcamp that sharpened her direction toward aerospace engineering.",
      ar: "الإلكترونيات والحساسات وC++؛ ومقدّمة في علوم الحاسوب؛ ومعسكر للتخطيط المهني رسّخ توجّهها نحو هندسة الطيران والفضاء.",
    },
  },
];

export const volunteering: Entry[] = [
  {
    title: { en: "Sonaa Al Hayah (Life Makers)", ar: "صنّاع الحياة" },
    status: { en: "Volunteer", ar: "متطوّعة" },
    when: "",
    text: { en: "Community-service volunteering.", ar: "تطوّع في خدمة المجتمع." },
  },
  {
    title: { en: "FXB Climate Advocate", ar: "مناصِرة المناخ — FXB" },
    status: { en: "Climate advocate", ar: "مناصِرة للمناخ" },
    when: "2026",
    text: { en: "Environmental awareness and youth engagement.", ar: "التوعية البيئية ومشاركة الشباب." },
  },
];

export const skills: { area: L; items: L }[] = [
  {
    area: { en: "Engineering", ar: "الهندسة" },
    items: { en: "Mechanical design, prototyping, rotor iteration, system integration, troubleshooting", ar: "التصميم الميكانيكي، النمذجة الأولية، تطوير الدوّار، دمج الأنظمة، تشخيص الأعطال" },
  },
  {
    area: { en: "Electronics", ar: "الإلكترونيات" },
    items: { en: "Arduino, ESP32, C++, sensors, wiring, DC generators, voltage/current measurement", ar: "Arduino وESP32 وC++ والحساسات والتوصيلات ومولّدات التيار المستمر وقياس الجهد والتيار" },
  },
  {
    area: { en: "Research", ar: "البحث" },
    items: { en: "Literature search, research questions, experimental design, scientific writing", ar: "البحث في المراجع، صياغة الأسئلة البحثية، تصميم التجارب، الكتابة العلمية" },
  },
  {
    area: { en: "Data & tools", ar: "البيانات والأدوات" },
    items: { en: "Python, LightGBM, jamovi, Tinkercad, Fusion 360", ar: "Python وLightGBM وjamovi وTinkercad وFusion 360" },
  },
  {
    area: { en: "Astronomy & space", ar: "الفلك والفضاء" },
    items: { en: "Stellarium, sky observation, satellite-data methodology, avionics and control", ar: "Stellarium، رصد السماء، منهجية بيانات الأقمار الصناعية، أنظمة الطيران الإلكترونية والتحكم" },
  },
  {
    area: { en: "Leadership", ar: "القيادة" },
    items: { en: "Peer teaching, mentoring, team coordination, events, outreach", ar: "تعليم الأقران، الإرشاد، تنسيق الفرق، تنظيم الفعاليات، التواصل المجتمعي" },
  },
];

export const languages: { lang: L; level: L }[] = [
  { lang: { en: "Arabic", ar: "العربية" }, level: { en: "Native", ar: "اللغة الأم" } },
  { lang: { en: "English", ar: "الإنجليزية" }, level: { en: "B2 (British Council placement)", ar: "B2 (اختبار تحديد المستوى، المجلس الثقافي البريطاني)" } },
  { lang: { en: "German", ar: "الألمانية" }, level: { en: "Learning", ar: "قيد التعلّم" } },
];
