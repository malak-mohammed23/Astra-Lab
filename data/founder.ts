import type { L } from "@/lib/i18n";

/**
 * Founder profile — from "Malak Mohamed — Achievements & Experience Record"
 * (compiled 10 December 2026). At the founder’s request the page shows only her
 * profile, the astronomy club she founded and her ASTRA projects.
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
  /** Add the LinkedIn profile URL here to show a LinkedIn button on the founder page. */
  linkedin: "https://www.linkedin.com/in/malakmohammed16/" as string | undefined,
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
];

export const languages: { lang: L; level: L }[] = [
  { lang: { en: "Arabic", ar: "العربية" }, level: { en: "Native", ar: "اللغة الأم" } },
  { lang: { en: "English", ar: "الإنجليزية" }, level: { en: "B2 (British Council placement)", ar: "B2 (اختبار تحديد المستوى، المجلس الثقافي البريطاني)" } },
  { lang: { en: "German", ar: "الألمانية" }, level: { en: "Learning", ar: "قيد التعلّم" } },
];
