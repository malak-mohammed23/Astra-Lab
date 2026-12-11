import type { L } from "@/lib/i18n";

export type SourceType =
  | "book"
  | "archive"
  | "dataset"
  | "tool"
  | "tutorial"
  | "policy"
  | "standard"
  | "docs";

export type ReviewStatus = "unreviewed" | "linkChecked" | "rightsChecked" | "scienceReviewed" | "approved";

export interface Source {
  id: string;
  title: string;
  creator: string;
  type: SourceType;
  url: string;
  date?: string;
  purpose: L;
  license: L;
  caution: L;
  topics: Topic[];
  usedIn: string[];
  review: ReviewStatus;
}

export type Topic = "sky" | "solar-system" | "gravity" | "light" | "stars" | "data" | "exoplanets" | "accessibility" | "web" | "rights";

/** Date the ASTRA LAB team last checked the source register (from the project workbook). */
export const ACCESSED_ON = "2026-12-09";

export const sourceTypeLabel: Record<SourceType, L> = {
  book: { en: "Book", ar: "كتاب" },
  archive: { en: "Archive", ar: "أرشيف" },
  dataset: { en: "Dataset", ar: "مجموعة بيانات" },
  tool: { en: "Interactive tool", ar: "أداة تفاعلية" },
  tutorial: { en: "Tutorial / education", ar: "دليل تعليمي" },
  policy: { en: "Rights policy", ar: "سياسة حقوق" },
  standard: { en: "Standard", ar: "معيار" },
  docs: { en: "Technical docs", ar: "توثيق تقني" },
};

export const topicLabel: Record<Topic, L> = {
  sky: { en: "Sky & coordinates", ar: "السماء والإحداثيات" },
  "solar-system": { en: "Solar System", ar: "المجموعة الشمسية" },
  gravity: { en: "Gravity & orbits", ar: "الجاذبية والمدارات" },
  light: { en: "Light & spectra", ar: "الضوء والأطياف" },
  stars: { en: "Stars", ar: "النجوم" },
  data: { en: "Data & time series", ar: "البيانات والسلاسل الزمنية" },
  exoplanets: { en: "Exoplanets", ar: "الكواكب الخارجية" },
  accessibility: { en: "Accessibility", ar: "إمكانية الوصول" },
  web: { en: "Web development", ar: "تطوير الويب" },
  rights: { en: "Licensing & rights", ar: "التراخيص والحقوق" },
};

export const reviewLabel: Record<ReviewStatus, L> = {
  unreviewed: { en: "Recorded — not yet reviewed", ar: "مسجَّل — لم يُراجَع بعد" },
  linkChecked: { en: "Link checked", ar: "تم فحص الرابط" },
  rightsChecked: { en: "Rights checked", ar: "تم فحص الحقوق" },
  scienceReviewed: { en: "Science reviewed", ar: "تمت المراجعة العلمية" },
  approved: { en: "Approved", ar: "معتمد" },
};

const linkOnly: L = {
  en: "Link to the official page; review the specific terms before reusing anything.",
  ar: "يُكتفى بالرابط إلى الصفحة الرسمية؛ راجع الشروط الخاصة قبل إعادة استخدام أي محتوى.",
};

export const sources: Source[] = [
  {
    id: "S01",
    title: "Astronomy 2e",
    creator: "Andrew Fraknoi, David Morrison, Sidney C. Wolff — OpenStax / Rice University",
    type: "book",
    url: "https://openstax.org/books/astronomy-2e/pages/preface",
    purpose: {
      en: "Core reference across all three paths — especially Ch. 2–5, 17–23 and 25–30.",
      ar: "المرجع الأساسي للمسارات الثلاثة — خاصة الفصول 2–5 و17–23 و25–30.",
    },
    license: {
      en: "CC BY-NC-SA 4.0 — attribution, non-commercial and share-alike apply to adapted material.",
      ar: "CC BY-NC-SA 4.0 — تنطبق شروط النسب وعدم الاستخدام التجاري والمشاركة بالمثل على أي مادة مقتبسة.",
    },
    caution: {
      en: "Used as a reference. ASTRA LAB writes original explanations and links to chapters; no copied text or figures.",
      ar: "يُستخدم مرجعًا. تكتب ASTRA LAB شروحًا أصلية وتحيل إلى الفصول؛ دون نسخ نصوص أو أشكال.",
    },
    topics: ["sky", "solar-system", "gravity", "light", "stars", "exoplanets"],
    usedIn: ["LP01", "LP02", "LP03", "LP01-U01-L01"],
    review: "unreviewed",
  },
  {
    id: "S02",
    title: "College Physics 2e — §6.5–6.6",
    creator: "OpenStax",
    type: "book",
    url: "https://openstax.org/books/college-physics-2e/pages/6-section-summary",
    purpose: {
      en: "Mathematical reference for Newton’s law of gravitation, satellites and Kepler’s laws.",
      ar: "مرجع رياضي لقانون الجذب العام لنيوتن والأقمار الصناعية وقوانين كبلر.",
    },
    license: {
      en: "Check the current license on the book’s title page before adapting.",
      ar: "تحقّق من الترخيص الحالي في صفحة عنوان الكتاب قبل الاقتباس.",
    },
    caution: {
      en: "Supports M001; always state the model’s assumptions.",
      ar: "يدعم المهمة M001؛ يجب دائمًا ذكر افتراضات النموذج.",
    },
    topics: ["gravity"],
    usedIn: ["M001", "LP02-U01"],
    review: "unreviewed",
  },
  {
    id: "S03",
    title: "Foundations of Astrophysics",
    creator: "Barbara Ryden & Bradley M. Peterson — Cambridge University Press",
    type: "book",
    date: "2020",
    url: "https://www.cambridge.org/highereducation/books/foundations-of-astrophysics/EC157954F91AF2EE427CEB2C12465F42",
    purpose: {
      en: "Optional university-level extension: motion, matter and light, exoplanets, stars.",
      ar: "امتداد اختياري بمستوى جامعي: الحركة، المادة والضوء، الكواكب الخارجية، النجوم.",
    },
    license: {
      en: "Commercial copyrighted textbook — do not reproduce.",
      ar: "كتاب تجاري محمي بحقوق النشر — لا يجوز إعادة إنتاجه.",
    },
    caution: {
      en: "Advanced optional reference; not required for learners.",
      ar: "مرجع متقدّم اختياري؛ غير مطلوب من المتعلّمين.",
    },
    topics: ["gravity", "light", "stars", "exoplanets"],
    usedIn: [],
    review: "unreviewed",
  },
  {
    id: "S04",
    title: "An Introduction to Modern Astrophysics, 2nd ed.",
    creator: "Bradley W. Carroll & Dale A. Ostlie — Cambridge University Press",
    type: "book",
    date: "2017 reissue",
    url: "https://www.cambridge.org/highereducation/books/an-introduction-to-modern-astrophysics/140DDF8A480C3841DCCD76D66984D858",
    purpose: {
      en: "Comprehensive advanced reference for reviewers: celestial mechanics, radiation, stars, galaxies.",
      ar: "مرجع متقدّم شامل للمراجعين: الميكانيكا السماوية، الإشعاع، النجوم، المجرّات.",
    },
    license: {
      en: "Copyrighted — no reproduction of text, figures or scans.",
      ar: "محمي بحقوق النشر — لا يجوز نسخ النصوص أو الأشكال أو الصفحات الممسوحة.",
    },
    caution: {
      en: "Calculus-based; not a prerequisite for high-school learners.",
      ar: "يعتمد على التفاضل والتكامل؛ ليس متطلبًا لطلاب المرحلة الثانوية.",
    },
    topics: ["gravity", "light", "stars"],
    usedIn: [],
    review: "unreviewed",
  },
  {
    id: "S05",
    title: "NAAP Astronomy Labs",
    creator: "Nebraska Astronomy Applet Project — University of Nebraska–Lincoln",
    type: "tool",
    url: "https://astro.unl.edu/naap/",
    purpose: {
      en: "Model of a guided lab structure (background + simulator + student guide); selected labs for LP01.",
      ar: "نموذج لبنية المختبر الموجَّه (خلفية + محاكٍ + دليل للطالب)؛ مختبرات مختارة للمسار الأول.",
    },
    license: linkOnly,
    caution: {
      en: "Some modules may rely on legacy technology — test each module in current browsers.",
      ar: "قد تعتمد بعض الوحدات على تقنيات قديمة — اختبر كل وحدة في المتصفحات الحالية.",
    },
    topics: ["sky", "gravity"],
    usedIn: ["LP01-U02", "LP01-U03"],
    review: "unreviewed",
  },
  {
    id: "S06",
    title: "NAAP Student Guides",
    creator: "NAAP — University of Nebraska–Lincoln",
    type: "tutorial",
    url: "https://astro.unl.edu/nativeapps/NAAP_resources/",
    purpose: {
      en: "Examples of student-guide structure and investigation prompts.",
      ar: "أمثلة على بنية أدلة الطلاب وأسئلة التحقيق.",
    },
    license: {
      en: "Do not copy or repackage documents without checking rights.",
      ar: "لا تنسخ الوثائق ولا تُعِد تجميعها دون التحقّق من الحقوق.",
    },
    caution: {
      en: "Design inspiration only — not content to reproduce.",
      ar: "مصدر إلهام للتصميم فقط — وليس محتوى لإعادة إنتاجه.",
    },
    topics: ["sky"],
    usedIn: [],
    review: "unreviewed",
  },
  {
    id: "S07",
    title: "PhET Blackbody Spectrum",
    creator: "PhET Interactive Simulations — University of Colorado Boulder",
    type: "tool",
    url: "https://phet.colorado.edu/en/simulations/blackbody-spectrum",
    purpose: {
      en: "LP02 blackbody activity: curve shape and peak shift with temperature.",
      ar: "نشاط الجسم الأسود في المسار الثاني: شكل المنحنى وانزياح الذروة مع درجة الحرارة.",
    },
    license: {
      en: "CC BY-NC 4.0 for regular HTML sims; commercial use needs a separate license.",
      ar: "CC BY-NC 4.0 لمحاكيات HTML العادية؛ الاستخدام التجاري يتطلب ترخيصًا منفصلًا.",
    },
    caution: {
      en: "Link out; do not embed or redistribute until permissions and use type are checked.",
      ar: "يُكتفى بالرابط؛ لا تضمّنها ولا تُعِد توزيعها قبل التحقّق من الأذونات ونوع الاستخدام.",
    },
    topics: ["light", "stars"],
    usedIn: ["LP02-U03"],
    review: "unreviewed",
  },
  {
    id: "S08",
    title: "PhET licensing",
    creator: "University of Colorado Boulder",
    type: "policy",
    url: "https://phet.colorado.edu/en/licensing/",
    purpose: { en: "Rights gate for any PhET use.", ar: "بوابة التحقّق من الحقوق لأي استخدام لمحاكيات PhET." },
    license: {
      en: "CC BY-NC 4.0; ad-supported or monetized use may count as commercial.",
      ar: "CC BY-NC 4.0؛ قد يُعدّ الاستخدام المدعوم بالإعلانات أو المدرّ للدخل استخدامًا تجاريًا.",
    },
    caution: {
      en: "Review before adding ads, subscriptions, fundraising or redistribution.",
      ar: "راجعها قبل إضافة إعلانات أو اشتراكات أو جمع تبرعات أو إعادة توزيع.",
    },
    topics: ["rights"],
    usedIn: ["LP02-U03"],
    review: "unreviewed",
  },
  {
    id: "S09",
    title: "NASA Eyes",
    creator: "NASA",
    type: "tool",
    url: "https://science.nasa.gov/eyes/",
    purpose: { en: "Solar System and mission visualization.", ar: "تصوّر المجموعة الشمسية والمهام الفضائية." },
    license: {
      en: "Follow NASA’s media guidelines and each item’s third-party credits.",
      ar: "اتّبع إرشادات ناسا للوسائط وحقوق الأطراف الثالثة لكل عنصر.",
    },
    caution: {
      en: "Link to the official interactive; no NASA affiliation or endorsement is implied.",
      ar: "يُكتفى بالرابط إلى الأداة الرسمية؛ لا يُقصد أي انتساب إلى ناسا أو تأييد منها.",
    },
    topics: ["solar-system"],
    usedIn: ["LP01-U04"],
    review: "unreviewed",
  },
  {
    id: "S10",
    title: "NASA Learning Resources",
    creator: "NASA",
    type: "tutorial",
    url: "https://www.nasa.gov/learning-resources/",
    purpose: { en: "Supplementary lessons and student activities.", ar: "دروس وأنشطة طلابية إضافية." },
    license: {
      en: "Follow NASA media guidelines and third-party rights notes.",
      ar: "اتّبع إرشادات ناسا للوسائط وملاحظات حقوق الأطراف الثالثة.",
    },
    caution: {
      en: "Quality and level vary — curate specific pages.",
      ar: "يختلف المستوى والجودة — اختر صفحات محددة بعناية.",
    },
    topics: ["solar-system", "stars", "light"],
    usedIn: ["LP01-U05", "LP02-U02"],
    review: "unreviewed",
  },
  {
    id: "S11",
    title: "Las Cumbres Observatory — Educational Resources",
    creator: "Las Cumbres Observatory",
    type: "tutorial",
    url: "https://lco.global/education/resources/",
    purpose: {
      en: "Activities, print materials and interactive resources at high-school level.",
      ar: "أنشطة ومواد مطبوعة وموارد تفاعلية بمستوى المرحلة الثانوية.",
    },
    license: linkOnly,
    caution: { en: "Curate each resource individually.", ar: "اختر كل مورد على حدة." },
    topics: ["data", "stars"],
    usedIn: ["LP03-U01"],
    review: "unreviewed",
  },
  {
    id: "S12",
    title: "Star in a Box",
    creator: "Las Cumbres Observatory",
    type: "tool",
    url: "https://lco.global/education/activities/star-in-a-box/",
    purpose: { en: "Stellar evolution and the H–R diagram (LP02, M002).", ar: "تطوّر النجوم ومخطط H–R (المسار الثاني، M002)." },
    license: linkOnly,
    caution: {
      en: "Use as a linked tool; models are teaching representations.",
      ar: "تُستخدم أداةً عبر الرابط؛ النماذج تمثيلات تعليمية.",
    },
    topics: ["stars"],
    usedIn: ["LP02-U05", "M002"],
    review: "unreviewed",
  },
  {
    id: "S13",
    title: "WorldWide Telescope Web Client",
    creator: "WorldWide Telescope / NumFOCUS",
    type: "tool",
    url: "https://www.worldwidetelescope.org/About/WebClient",
    purpose: { en: "Optional advanced sky visualization and guided tours.", ar: "تصوّر متقدّم اختياري للسماء وجولات موجّهة." },
    license: {
      en: "Core software is open source; individual data layers may carry separate terms.",
      ar: "البرنامج الأساسي مفتوح المصدر؛ قد تخضع طبقات البيانات لشروط منفصلة.",
    },
    caution: { en: "Link to the official client; embedding deferred.", ar: "يُكتفى بالرابط إلى العميل الرسمي؛ التضمين مؤجَّل." },
    topics: ["sky"],
    usedIn: [],
    review: "unreviewed",
  },
  {
    id: "S14",
    title: "WorldWide Telescope Documentation",
    creator: "WorldWide Telescope",
    type: "docs",
    url: "https://docs.worldwidetelescope.org/",
    purpose: { en: "Possible future integration and tour authoring.", ar: "تكامل مستقبلي محتمل وتأليف جولات." },
    license: {
      en: "Check each dataset or layer’s attribution and license.",
      ar: "تحقّق من نسب وترخيص كل مجموعة بيانات أو طبقة.",
    },
    caution: { en: "Advanced integration deferred.", ar: "التكامل المتقدّم مؤجَّل." },
    topics: ["sky", "web"],
    usedIn: [],
    review: "unreviewed",
  },
  {
    id: "S15",
    title: "Galaxy Zoo — Education",
    creator: "Zooniverse / Galaxy Zoo",
    type: "tool",
    url: "https://www.zooniverse.org/projects/zookeeper/galaxy-zoo/about/education",
    purpose: {
      en: "Optional citizen-science galaxy classification.",
      ar: "تصنيف اختياري للمجرّات ضمن العلوم التشاركية.",
    },
    license: {
      en: "Follow the project’s and the platform’s terms.",
      ar: "اتّبع شروط المشروع والمنصة.",
    },
    caution: {
      en: "May need an account on the provider; ASTRA LAB does not own any classification data.",
      ar: "قد يتطلب حسابًا لدى الجهة المزوّدة؛ لا تملك ASTRA LAB أي بيانات تصنيف.",
    },
    topics: ["stars"],
    usedIn: [],
    review: "unreviewed",
  },
  {
    id: "S16",
    title: "AAVSO for Educators",
    creator: "American Association of Variable Star Observers",
    type: "tutorial",
    url: "https://aavso.org/for-educators/",
    purpose: { en: "Variable-star light curves for LP03.", ar: "منحنيات ضوء النجوم المتغيّرة للمسار الثالث." },
    license: {
      en: "Check data and use terms for each product.",
      ar: "تحقّق من شروط البيانات والاستخدام لكل منتج.",
    },
    caution: { en: "Choose a specific lesson or dataset.", ar: "اختر درسًا أو مجموعة بيانات بعينها." },
    topics: ["data", "stars"],
    usedIn: ["LP03-U02"],
    review: "unreviewed",
  },
  {
    id: "S17",
    title: "Stellarium User Guide 26.3",
    creator: "Georg Zotti & Alexander Wolf (editors)",
    type: "docs",
    date: "2026",
    url: "https://stellarium.org/guide/",
    purpose: {
      en: "Sky exploration and observing skills in LP01.",
      ar: "استكشاف السماء ومهارات الرصد في المسار الأول.",
    },
    license: {
      en: "The guide states GNU Free Documentation License 1.3 or later.",
      ar: "يذكر الدليل رخصة GNU للوثائق الحرة، الإصدار 1.3 أو أحدث.",
    },
    caution: {
      en: "A planetarium view is a model; confirm the azimuth convention the software uses.",
      ar: "عرض القبة السماوية نموذج؛ تأكّد من اصطلاح السمت الذي يستخدمه البرنامج.",
    },
    topics: ["sky"],
    usedIn: ["LP01-U01-L01", "LP01-U02", "LP01-U03"],
    review: "unreviewed",
  },
  {
    id: "S18",
    title: "TESS on MAST",
    creator: "Space Telescope Science Institute — MAST",
    type: "archive",
    url: "https://archive.stsci.edu/missions-and-data/tess",
    purpose: {
      en: "Authoritative archive for TESS products used in M003.",
      ar: "الأرشيف المعتمد لمنتجات TESS المستخدمة في المهمة M003.",
    },
    license: {
      en: "Cite the exact product and obey archive terms; preserve metadata.",
      ar: "استشهد بالمنتج المحدد والتزم بشروط الأرشيف؛ واحتفظ بالبيانات الوصفية.",
    },
    caution: {
      en: "The target and product must be selected and audited before the mission is published.",
      ar: "يجب اختيار الهدف والمنتج وتدقيقهما قبل نشر المهمة.",
    },
    topics: ["data", "exoplanets"],
    usedIn: ["M003", "LP03-U03", "LP03-U04"],
    review: "unreviewed",
  },
  {
    id: "S19",
    title: "NASA TESS — Lightkurve introduction",
    creator: "NASA TESS Science Support Center / HEASARC",
    type: "tutorial",
    url: "https://heasarc.gsfc.nasa.gov/docs/tess/TESS-Intro.html",
    purpose: {
      en: "Workflow for retrieving and inspecting TESS time series.",
      ar: "سير عمل لاسترجاع السلاسل الزمنية من TESS وفحصها.",
    },
    license: { en: "Credit the authors and source.", ar: "انسب العمل إلى مؤلفيه ومصدره." },
    caution: {
      en: "Assumes basic Python; ASTRA LAB adapts it with quality-flag caveats.",
      ar: "يفترض معرفة أساسية بلغة Python؛ تكيّفه ASTRA LAB مع تنبيهات حول علامات الجودة.",
    },
    topics: ["data", "exoplanets"],
    usedIn: ["M003", "LP03-U03"],
    review: "unreviewed",
  },
  {
    id: "S20",
    title: "Lightkurve documentation",
    creator: "Lightkurve contributors",
    type: "docs",
    url: "https://lightkurve.github.io/lightkurve/",
    purpose: { en: "Offline curation and analysis of TESS light curves.", ar: "تنظيم منحنيات ضوء TESS وتحليلها دون اتصال." },
    license: { en: "Check the software license; cite package and version.", ar: "تحقّق من ترخيص البرنامج؛ واذكر الحزمة وإصدارها." },
    caution: { en: "Used during curation; learners need no code at first.", ar: "يُستخدم أثناء التنظيم؛ لا يحتاج المتعلّمون إلى كتابة شيفرة في البداية." },
    topics: ["data", "exoplanets"],
    usedIn: ["LP03-U02", "LP03-U05"],
    review: "unreviewed",
  },
  {
    id: "S21",
    title: "NASA images and media usage guidelines",
    creator: "NASA",
    type: "policy",
    url: "https://www.nasa.gov/nasa-brand-center/images-and-media/",
    purpose: { en: "Rights gate for any NASA media.", ar: "بوابة التحقّق من الحقوق لأي وسائط من ناسا." },
    license: {
      en: "Generally usable for factual educational purposes; logos and third-party items are restricted.",
      ar: "قابلة للاستخدام عمومًا لأغراض تعليمية واقعية؛ الشعارات وعناصر الأطراف الثالثة مقيّدة.",
    },
    caution: {
      en: "Check each item’s credit; never imply NASA endorsement.",
      ar: "تحقّق من نسب كل عنصر؛ ولا تُوحِ أبدًا بتأييد ناسا.",
    },
    topics: ["rights"],
    usedIn: [],
    review: "unreviewed",
  },
  {
    id: "S22",
    title: "Web Content Accessibility Guidelines (WCAG) 2.2",
    creator: "W3C",
    type: "standard",
    url: "https://www.w3.org/TR/wcag/",
    purpose: { en: "Accessibility target (Level AA) for design and QA.", ar: "هدف إمكانية الوصول (المستوى AA) للتصميم وضمان الجودة." },
    license: { en: "Standard may be cited.", ar: "يمكن الاستشهاد بالمعيار." },
    caution: {
      en: "A development target — not a certification claim.",
      ar: "هدف للتطوير — وليس ادّعاءً بالحصول على اعتماد.",
    },
    topics: ["accessibility"],
    usedIn: ["site"],
    review: "unreviewed",
  },
  {
    id: "S23",
    title: "MDN — HTML: a good basis for accessibility",
    creator: "MDN Web Docs",
    type: "docs",
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility/HTML",
    purpose: { en: "Semantic HTML, labels, keyboard, text alternatives.", ar: "HTML دلالي، تسميات، لوحة مفاتيح، بدائل نصية." },
    license: { en: "Follow MDN terms.", ar: "اتّبع شروط MDN." },
    caution: { en: "Practical guide; not a substitute for testing.", ar: "دليل عملي؛ لا يغني عن الاختبار." },
    topics: ["accessibility", "web"],
    usedIn: ["site"],
    review: "unreviewed",
  },
  {
    id: "S24",
    title: "Next.js App Router documentation",
    creator: "Vercel / Next.js",
    type: "docs",
    url: "https://nextjs.org/docs/app/getting-started",
    purpose: { en: "Frontend architecture, routing and layouts.", ar: "بنية الواجهة والتوجيه والتخطيطات." },
    license: { en: "Open-source framework (MIT).", ar: "إطار عمل مفتوح المصدر (MIT)." },
    caution: { en: "Pin tested versions.", ar: "ثبّت الإصدارات المختبرة." },
    topics: ["web"],
    usedIn: ["site"],
    review: "unreviewed",
  },
  {
    id: "S25",
    title: "Next.js internationalization guide",
    creator: "Vercel / Next.js",
    type: "docs",
    url: "https://nextjs.org/docs/app/guides/internationalization",
    purpose: { en: "/en and /ar routing and dictionaries.", ar: "توجيه ‎/en و‎/ar والقواميس." },
    license: { en: "Open-source documentation.", ar: "توثيق مفتوح المصدر." },
    caution: {
      en: "Arabic RTL is implemented as a first-class layout, not a cosmetic flip.",
      ar: "يُنفَّذ اتجاه العربية من اليمين إلى اليسار تخطيطًا أصيلًا، لا مجرد قلب شكلي.",
    },
    topics: ["web"],
    usedIn: ["site"],
    review: "unreviewed",
  },
  {
    id: "S26",
    title: "Next.js Learn",
    creator: "Vercel / Next.js",
    type: "tutorial",
    url: "https://nextjs.org/learn",
    purpose: { en: "Optional developer learning path.", ar: "مسار تعلّم اختياري للمطوّرين." },
    license: { en: "Open documentation.", ar: "توثيق مفتوح." },
    caution: { en: "For the development team.", ar: "لفريق التطوير." },
    topics: ["web"],
    usedIn: [],
    review: "unreviewed",
  },
  {
    id: "S28",
    title: "NASA Astrophysics — Education & Outreach",
    creator: "NASA Astrophysics Science Division",
    type: "tutorial",
    url: "https://www.nasa.gov/stem-content/astrophysics-science-division-education-and-outreach/",
    purpose: {
      en: "Extra astrophysics material for grades 9–12 and beyond.",
      ar: "مواد إضافية في الفيزياء الفلكية للصفوف 9–12 وما بعدها.",
    },
    license: {
      en: "Review individual media and material permissions.",
      ar: "راجع أذونات كل وسيط ومادة على حدة.",
    },
    caution: { en: "Curate selected resources, not a generic link list.", ar: "اختر موارد محددة، لا قائمة روابط عامة." },
    topics: ["stars", "light"],
    usedIn: [],
    review: "unreviewed",
  },
  {
    id: "S29",
    title: "Next.js support policy",
    creator: "Vercel / Next.js",
    type: "docs",
    url: "https://nextjs.org/support-policy",
    purpose: {
      en: "Confirm the release line is supported before deployment.",
      ar: "التأكّد من أن الإصدار مدعوم قبل النشر.",
    },
    license: { en: "Documentation; framework is MIT-licensed.", ar: "توثيق؛ الإطار مرخّص بموجب MIT." },
    caution: { en: "Re-check before every public deploy.", ar: "أعد التحقّق قبل كل نشر علني." },
    topics: ["web"],
    usedIn: ["site"],
    review: "unreviewed",
  },
];

export const sourceById = (id: string) => sources.find((s) => s.id === id);
