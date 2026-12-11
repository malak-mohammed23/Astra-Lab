import type { L } from "@/lib/i18n";

export interface Term {
  /** Stable ID — independent of display strings (blueprint §4.12). */
  id: string;
  term: L;
  definition: L;
  context: string; // path / mission IDs
  note?: L;
  review: "draft";
}

export const glossary: Term[] = [
  {
    id: "astronomy",
    term: { en: "Astronomy", ar: "علم الفلك" },
    definition: {
      en: "The scientific study of celestial objects, space and the physical universe.",
      ar: "الدراسة العلمية للأجرام السماوية والفضاء والكون المادي.",
    },
    context: "All",
    review: "draft",
  },
  {
    id: "astrophysics",
    term: { en: "Astrophysics", ar: "الفيزياء الفلكية" },
    definition: {
      en: "The use of physics to explain the properties and behaviour of astronomical objects.",
      ar: "استخدام الفيزياء لتفسير خصائص الأجرام الفلكية وسلوكها.",
    },
    context: "LP02",
    review: "draft",
  },
  {
    id: "horizon",
    term: { en: "Horizon", ar: "الأفق" },
    definition: {
      en: "The boundary where the sky appears to meet the ground or sea around an observer.",
      ar: "الحدّ الذي تبدو عنده السماء ملتقيةً بالأرض أو البحر حول الراصد.",
    },
    context: "LP01",
    review: "draft",
  },
  {
    id: "zenith",
    term: { en: "Zenith", ar: "سمت الرأس" },
    definition: {
      en: "The point directly overhead an observer (altitude 90°).",
      ar: "النقطة الواقعة مباشرة فوق الراصد (ارتفاع زاوي 90°).",
    },
    context: "LP01",
    note: {
      en: "Do not confuse with azimuth — similar Arabic roots, different meanings.",
      ar: "لا تخلط بين «سمت الرأس» و«السمت» (Azimuth)؛ الجذر متشابه والمعنى مختلف.",
    },
    review: "draft",
  },
  {
    id: "nadir",
    term: { en: "Nadir", ar: "النظير" },
    definition: {
      en: "The point directly below an observer, opposite the zenith.",
      ar: "النقطة الواقعة مباشرة أسفل الراصد، مقابل سمت الرأس.",
    },
    context: "LP01",
    review: "draft",
  },
  {
    id: "cardinal-directions",
    term: { en: "Cardinal directions", ar: "الاتجاهات الأصلية" },
    definition: {
      en: "North, East, South and West — directions on the observer’s local horizon.",
      ar: "الشمال والشرق والجنوب والغرب — اتجاهات على الأفق المحلي للراصد.",
    },
    context: "LP01",
    review: "draft",
  },
  {
    id: "altitude",
    term: { en: "Altitude", ar: "الارتفاع الزاوي" },
    definition: {
      en: "The angle of an object above (positive) or below (negative) the observer’s local horizon.",
      ar: "زاوية الجرم فوق الأفق المحلي للراصد (موجبة) أو تحته (سالبة).",
    },
    context: "LP01",
    note: {
      en: "An angle, not a height in kilometres.",
      ar: "زاوية، وليست ارتفاعًا بالكيلومترات.",
    },
    review: "draft",
  },
  {
    id: "azimuth",
    term: { en: "Azimuth", ar: "السمت" },
    definition: {
      en: "The direction of an object along the horizon, measured from a stated reference direction (in ASTRA LAB: clockwise from North).",
      ar: "اتجاه الجرم على امتداد الأفق، مقيسًا من اتجاه مرجعي مذكور (في ASTRA LAB: مع عقارب الساعة بدءًا من الشمال).",
    },
    context: "LP01",
    review: "draft",
  },
  {
    id: "celestial-sphere",
    term: { en: "Celestial sphere", ar: "الكرة السماوية" },
    definition: {
      en: "An imaginary sphere used as a model to describe the apparent positions of objects in the sky.",
      ar: "كرة تخيّلية تُستخدم نموذجًا لوصف المواضع الظاهرية للأجرام في السماء.",
    },
    context: "LP01",
    review: "draft",
  },
  {
    id: "right-ascension",
    term: { en: "Right ascension", ar: "المطلع المستقيم" },
    definition: {
      en: "An equatorial coordinate describing an object’s east–west position on the celestial sphere.",
      ar: "إحداثي استوائي يصف موضع الجرم شرقًا–غربًا على الكرة السماوية.",
    },
    context: "LP01",
    review: "draft",
  },
  {
    id: "declination",
    term: { en: "Declination", ar: "الميل" },
    definition: {
      en: "An equatorial coordinate analogous to latitude on the celestial sphere.",
      ar: "إحداثي استوائي يناظر خط العرض على الكرة السماوية.",
    },
    context: "LP01",
    review: "draft",
  },
  {
    id: "gravitational-parameter",
    term: { en: "Gravitational parameter (μ)", ar: "المعامل الجذبي (μ)" },
    definition: {
      en: "The product GM of the gravitational constant and the central mass; it sets the strength of gravity in an orbit model.",
      ar: "حاصل ضرب ثابت الجذب العام في الكتلة المركزية GM؛ يحدّد شدة الجاذبية في نموذج المدار.",
    },
    context: "M001",
    review: "draft",
  },
  {
    id: "circular-speed",
    term: { en: "Circular speed", ar: "السرعة الدائرية" },
    definition: {
      en: "The sideways speed √(μ/r) that keeps a body on a circular orbit at distance r.",
      ar: "السرعة الجانبية √(μ/r) التي تُبقي الجسم على مدار دائري عند المسافة r.",
    },
    context: "M001",
    review: "draft",
  },
  {
    id: "escape-speed",
    term: { en: "Escape speed", ar: "سرعة الإفلات" },
    definition: {
      en: "The speed √(2μ/r) at which the specific orbital energy is exactly zero; at or above it the ideal orbit is not bound.",
      ar: "السرعة √(2μ/r) التي تكون عندها الطاقة المدارية النوعية صفرًا تمامًا؛ عندها أو فوقها لا يكون المدار المثالي مقيّدًا.",
    },
    context: "M001",
    review: "draft",
  },
  {
    id: "specific-orbital-energy",
    term: { en: "Specific orbital energy", ar: "الطاقة المدارية النوعية" },
    definition: {
      en: "Orbital mechanical energy per unit mass, ε = v²/2 − μ/r. Negative: bound; zero: parabolic boundary; positive: unbound.",
      ar: "الطاقة الميكانيكية المدارية لكل وحدة كتلة، ε = v²/2 − μ/r. سالبة: مدار مقيّد؛ صفر: حدّ قطع مكافئ؛ موجبة: مدار غير مقيّد.",
    },
    context: "M001",
    review: "draft",
  },
  {
    id: "angular-momentum",
    term: { en: "Specific angular momentum", ar: "الزخم الزاوي النوعي" },
    definition: {
      en: "Angular momentum per unit mass, h = r × v. It stays constant under a central force such as gravity.",
      ar: "الزخم الزاوي لكل وحدة كتلة، h = r × v. يبقى ثابتًا تحت تأثير قوة مركزية مثل الجاذبية.",
    },
    context: "M001",
    review: "draft",
  },
  {
    id: "eccentricity",
    term: { en: "Eccentricity", ar: "الاختلاف المركزي" },
    definition: {
      en: "A number describing how stretched an orbit is: 0 for a circle, between 0 and 1 for an ellipse, 1 for a parabola, above 1 for a hyperbola.",
      ar: "عدد يصف مدى استطالة المدار: 0 للدائرة، بين 0 و1 للقطع الناقص، 1 للقطع المكافئ، وأكبر من 1 للقطع الزائد.",
    },
    context: "M001",
    review: "draft",
  },
  {
    id: "periapsis",
    term: { en: "Periapsis / apoapsis", ar: "الحضيض / الأوج" },
    definition: {
      en: "The closest (periapsis) and farthest (apoapsis) points of an orbit from the central mass.",
      ar: "أقرب نقطة (الحضيض) وأبعد نقطة (الأوج) في المدار عن الكتلة المركزية.",
    },
    context: "M001",
    review: "draft",
  },
  {
    id: "luminosity",
    term: { en: "Luminosity", ar: "اللمعان الذاتي" },
    definition: {
      en: "The total energy emitted by a star per unit time.",
      ar: "إجمالي الطاقة التي يُطلقها النجم في وحدة الزمن.",
    },
    context: "LP02",
    review: "draft",
  },
  {
    id: "apparent-brightness",
    term: { en: "Apparent brightness", ar: "السطوع الظاهري" },
    definition: {
      en: "How bright an object appears to an observer; depends on luminosity and distance.",
      ar: "مدى سطوع الجرم كما يبدو للراصد؛ يعتمد على اللمعان الذاتي والمسافة.",
    },
    context: "LP02",
    review: "draft",
  },
  {
    id: "light-curve",
    term: { en: "Light curve", ar: "منحنى الضوء" },
    definition: {
      en: "A graph showing how an object’s measured brightness or flux changes over time.",
      ar: "رسم بياني يُظهر كيف يتغيّر السطوع أو التدفّق المقيس لجرم عبر الزمن.",
    },
    context: "LP03",
    review: "draft",
  },
  {
    id: "transit",
    term: { en: "Transit", ar: "عبور" },
    definition: {
      en: "An event in which one object passes in front of another from the observer’s viewpoint, causing a measurable dip in received light.",
      ar: "حدث يمرّ فيه جرم أمام آخر من وجهة نظر الراصد، فيسبّب انخفاضًا قابلًا للقياس في الضوء المستقبَل.",
    },
    context: "LP03, M003",
    review: "draft",
  },
  {
    id: "photometry",
    term: { en: "Photometry", ar: "القياس الضوئي" },
    definition: {
      en: "Measurement of the brightness of an astronomical object.",
      ar: "قياس سطوع جرم فلكي.",
    },
    context: "LP03",
    review: "draft",
  },
  {
    id: "quality-flag",
    term: { en: "Quality flag", ar: "علامة جودة البيانات" },
    definition: {
      en: "A data indicator that marks measurements affected by known issues or conditions.",
      ar: "مؤشّر في البيانات يميّز القياسات المتأثرة بمشكلات أو ظروف معروفة.",
    },
    context: "M003",
    review: "draft",
  },
  {
    id: "provenance",
    term: { en: "Provenance", ar: "مصدر البيانات وسجلّها" },
    definition: {
      en: "Recorded information about where data came from and how it was selected or processed.",
      ar: "معلومات موثّقة عن مصدر البيانات وكيف اختيرت أو عولجت.",
    },
    context: "All data missions",
    review: "draft",
  },
  {
    id: "celestial-pole",
    term: { en: "Celestial pole", ar: "القطب السماوي" },
    definition: {
      en: "One of the two points on the sky directly above Earth’s North and South Poles, around which the sky appears to turn.",
      ar: "إحدى نقطتين في السماء تقعان مباشرة فوق قطبي الأرض الشمالي والجنوبي، وتبدو السماء دائرة حولهما.",
    },
    context: "LP01",
    review: "draft",
  },
  {
    id: "sidereal-day",
    term: { en: "Sidereal day", ar: "اليوم النجمي" },
    definition: {
      en: "The time Earth takes to rotate once relative to the distant stars: about 23 hours 56 minutes.",
      ar: "الزمن الذي تستغرقه الأرض لتدور دورة واحدة بالنسبة إلى النجوم البعيدة: نحو 23 ساعة و56 دقيقة.",
    },
    context: "LP01",
    review: "draft",
  },
  {
    id: "circumpolar",
    term: { en: "Circumpolar star", ar: "نجم حول قطبي" },
    definition: {
      en: "A star close enough to the celestial pole that, from a given latitude, it never sets below the horizon.",
      ar: "نجم قريب من القطب السماوي بما يكفي لئلّا يغيب تحت الأفق أبدًا من خط عرض معيّن.",
    },
    context: "LP01",
    review: "draft",
  },
  {
    id: "celestial-equator",
    term: { en: "Celestial equator", ar: "خط الاستواء السماوي" },
    definition: {
      en: "The projection of Earth’s equator onto the celestial sphere; the line of zero declination.",
      ar: "إسقاط خط استواء الأرض على الكرة السماوية؛ وهو الخط الذي ميله صفر.",
    },
    context: "LP01",
    review: "draft",
  },
  {
    id: "astronomical-unit",
    term: { en: "Astronomical unit (AU)", ar: "الوحدة الفلكية (AU)" },
    definition: {
      en: "A unit of distance of about 149.6 million km, close to the average Earth–Sun distance.",
      ar: "وحدة مسافة تساوي نحو 149.6 مليون كيلومتر، وهي قريبة من متوسط المسافة بين الأرض والشمس.",
    },
    context: "LP01",
    review: "draft",
  },
  {
    id: "dwarf-planet",
    term: { en: "Dwarf planet", ar: "كوكب قزم" },
    definition: {
      en: "A round body orbiting the Sun that has not cleared its orbital neighbourhood, such as Pluto or Ceres.",
      ar: "جرم كروي يدور حول الشمس ولم يُخلِ جوار مداره، مثل بلوتو وسيريس.",
    },
    context: "LP01",
    review: "draft",
  },
  {
    id: "asteroid",
    term: { en: "Asteroid", ar: "كويكب" },
    definition: {
      en: "A small rocky or metallic body orbiting the Sun; many are in the main belt between Mars and Jupiter.",
      ar: "جرم صغير صخري أو معدني يدور حول الشمس؛ يقع كثير منها في الحزام الرئيسي بين المريخ والمشتري.",
    },
    context: "LP01",
    review: "draft",
  },
  {
    id: "comet",
    term: { en: "Comet", ar: "مذنّب" },
    definition: {
      en: "An icy body orbiting the Sun that can develop a glowing coma and tails when it comes close to the Sun.",
      ar: "جرم جليدي يدور حول الشمس، وقد تتكوّن له هالة متوهّجة وذيول عند اقترابه منها.",
    },
    context: "LP01",
    review: "draft",
  },
  {
    id: "light-year",
    term: { en: "Light-year", ar: "السنة الضوئية" },
    definition: {
      en: "The distance light travels in one year, about 9.46 trillion km. It is a unit of distance, not time.",
      ar: "المسافة التي يقطعها الضوء في سنة واحدة، نحو 9.46 تريليون كيلومتر. وهي وحدة مسافة لا زمن.",
    },
    context: "LP01",
    review: "draft",
  },
  {
    id: "nebula",
    term: { en: "Nebula", ar: "سديم" },
    definition: {
      en: "A cloud of gas and dust in space; many nebulae are regions where stars form.",
      ar: "سحابة من الغاز والغبار في الفضاء؛ وكثير من السدم مناطق تتكوّن فيها النجوم.",
    },
    context: "LP01",
    review: "draft",
  },
  {
    id: "galaxy",
    term: { en: "Galaxy", ar: "مجرّة" },
    definition: {
      en: "A huge gravitationally bound system of stars, gas, dust and dark matter, such as the Milky Way.",
      ar: "نظام هائل من النجوم والغاز والغبار والمادة المظلمة تربطه الجاذبية، مثل درب التبانة.",
    },
    context: "LP01",
    review: "draft",
  },
  {
    id: "wavelength",
    term: { en: "Wavelength (λ)", ar: "الطول الموجي (λ)" },
    definition: {
      en: "The distance between two neighbouring crests of a wave. For light, it determines the colour or band.",
      ar: "المسافة بين قمّتين متجاورتين في الموجة. وفي الضوء يحدّد اللون أو النطاق.",
    },
    context: "LP02",
    review: "draft",
  },
  {
    id: "frequency",
    term: { en: "Frequency (f)", ar: "التردد (f)" },
    definition: {
      en: "The number of wave crests passing a point each second, measured in hertz (Hz). For light, c = λf.",
      ar: "عدد قمم الموجة التي تمر بنقطة كل ثانية، ويُقاس بالهرتز (Hz). وفي الضوء c = λf.",
    },
    context: "LP02",
    review: "draft",
  },
  {
    id: "photon",
    term: { en: "Photon", ar: "الفوتون" },
    definition: {
      en: "A packet of electromagnetic energy. Its energy is E = hf, so higher-frequency light has more energetic photons.",
      ar: "حزمة من الطاقة الكهرومغناطيسية. طاقتها E = hf، فالضوء الأعلى ترددًا فوتوناته أعلى طاقة.",
    },
    context: "LP02",
    review: "draft",
  },
  {
    id: "electromagnetic-spectrum",
    term: { en: "Electromagnetic spectrum", ar: "الطيف الكهرومغناطيسي" },
    definition: {
      en: "The full range of light: radio, microwave, infrared, visible, ultraviolet, X-rays and gamma rays.",
      ar: "المدى الكامل للضوء: الراديو، والموجات الدقيقة، وتحت الحمراء، والمرئي، وفوق البنفسجية، والسينية، وأشعة غاما.",
    },
    context: "LP02",
    review: "draft",
  },
  {
    id: "blackbody",
    term: { en: "Blackbody", ar: "الجسم الأسود" },
    definition: {
      en: "An ideal object that absorbs all light and emits a thermal spectrum that depends only on its temperature.",
      ar: "جسم مثالي يمتص كل الضوء، ويُصدر طيفًا حراريًا لا يعتمد إلا على درجة حرارته.",
    },
    context: "LP02",
    review: "draft",
  },
  {
    id: "peak-wavelength",
    term: { en: "Peak wavelength (Wien’s law)", ar: "طول موجة الذروة (قانون فين)" },
    definition: {
      en: "The wavelength at which a blackbody emits most strongly: λ_peak = b / T, with b ≈ 2.898 × 10⁻³ m·K.",
      ar: "الطول الموجي الذي يُصدر عنده الجسم الأسود بأقوى شدة: λ_peak = b / T، حيث b ≈ 2.898 × 10⁻³ م·كلفن.",
    },
    context: "LP02",
    review: "draft",
  },
  {
    id: "inverse-square-law",
    term: { en: "Inverse-square law", ar: "قانون التربيع العكسي" },
    definition: {
      en: "A quantity that falls off as 1/d²: doubling the distance makes it four times smaller. Gravity and brightness both follow it.",
      ar: "كمية تتناقص بنسبة 1/d²: مضاعفة المسافة تجعلها أصغر بأربع مرات. وتتبعه الجاذبية والسطوع كلاهما.",
    },
    context: "LP02",
    review: "draft",
  },
  {
    id: "magnitude",
    term: { en: "Magnitude", ar: "القدر" },
    definition: {
      en: "A scale of brightness on which smaller numbers mean brighter; a difference of 5 magnitudes is a factor of 100.",
      ar: "مقياس للسطوع تعني فيه الأرقام الأصغر سطوعًا أكبر؛ والفرق بمقدار 5 أقدار يعادل عامل 100.",
    },
    context: "LP02",
    review: "draft",
  },
  {
    id: "hr-diagram",
    term: { en: "H–R diagram", ar: "مخطط H–R" },
    definition: {
      en: "The Hertzsprung–Russell diagram: stars plotted by luminosity against surface temperature, with hot stars on the left.",
      ar: "مخطط هرتزشبرونغ–راسل: تُرسم فيه النجوم حسب لمعانها الذاتي مقابل درجة حرارة سطحها، والنجوم الساخنة على اليسار.",
    },
    context: "LP02, M002",
    review: "draft",
  },
  {
    id: "main-sequence",
    term: { en: "Main sequence", ar: "النسق الرئيسي" },
    definition: {
      en: "The band on the H–R diagram where stars fuse hydrogen in their cores; about 90% of stars, including the Sun, lie on it.",
      ar: "الشريط على مخطط H–R الذي تقع فيه النجوم التي تدمج الهيدروجين في لبّها؛ ويقع عليه نحو 90% من النجوم، ومنها الشمس.",
    },
    context: "LP02, M002",
    review: "draft",
  },
  {
    id: "white-dwarf",
    term: { en: "White dwarf", ar: "القزم الأبيض" },
    definition: {
      en: "The hot, dim, Earth-sized remnant left when a Sun-like star has used up its nuclear fuel.",
      ar: "بقايا ساخنة خافتة بحجم الأرض تقريبًا، يخلّفها نجم يشبه الشمس بعد أن يستنفد وقوده النووي.",
    },
    context: "LP02, M002",
    review: "draft",
  },
  {
    id: "spectral-type",
    term: { en: "Spectral type", ar: "النوع الطيفي" },
    definition: {
      en: "A classification of stars by their spectra, in order of decreasing temperature: O, B, A, F, G, K, M. The Sun is type G.",
      ar: "تصنيف للنجوم حسب أطيافها، بترتيب تنازلي لدرجة الحرارة: O وB وA وF وG وK وM. والشمس من النوع G.",
    },
    context: "LP02, M002",
    review: "draft",
  },
];
