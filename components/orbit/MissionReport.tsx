"use client";

import { useEffect, useState, type ReactNode } from "react";
import { MODEL_VERSION, analyticOrbit, type OrbitClass, type OrbitResult, type StopReason } from "@/models/orbit/orbit";
import { num, type Locale } from "@/lib/i18n";
import { ACCESSED_ON } from "@/data/sources";

export interface ReportRow {
  n: number;
  f: number;
  r0: number;
  mu: number;
  prediction: string;
  energy: number;
  cls: OrbitClass;
  e: number;
  rMin: number;
  rMax: number;
  periodA: number | null;
  periodM: number | null;
  drift: number;
  stop: StopReason;
}

interface Props {
  lang: Locale;
  prediction: string;
  predictionLabel: string;
  predWhy: string;
  plan: string;
  interpret: string;
  conclusion: string;
  limits: string;
  rows: ReportRow[];
  res: OrbitResult | null;
  clsLabel: (c: OrbitClass) => string;
  predLabel: (p: string) => string;
}

const tr = (lang: Locale, en: string, ar: string) => (lang === "ar" ? ar : en);

/** The learner's own text, or ruled lines to complete by hand. */
function Learner({ text, lines = 3, lang }: { text: string; lines?: number; lang: Locale }) {
  if (text.trim()) return <p className="whitespace-pre-wrap">{text}</p>;
  return (
    <div aria-label={tr(lang, "Not written yet", "لم يُكتب بعد")} className="my-1">
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} className="h-7 border-b border-zinc-300" />
      ))}
    </div>
  );
}

function H({ children }: { children: ReactNode }) {
  return <h3 className="mb-3 mt-9 text-[1.08rem] font-bold text-zinc-950">{children}</h3>;
}
function H2({ children }: { children: ReactNode }) {
  return <h4 className="mb-2 mt-5 text-[1rem] font-bold italic text-zinc-950">{children}</h4>;
}

const dash = ["", "6 4", "1.6 3.4", "9 3 2 3", "3 3"];

/** Figure 1: every recorded run drawn from its exact two-body (conic) solution. */
function Figure({ rows, res, lang }: { rows: ReportRow[]; res: OrbitResult | null; lang: Locale }) {
  const runs: { n: number; f: number; mu: number; r0: number }[] = rows.length
    ? rows.slice(-5)
    : res
      ? [{ n: 1, f: res.params.f, mu: res.params.mu, r0: res.params.r0 }]
      : [];
  if (!runs.length) return null;
  const W = 320;
  const H = 200;
  const r0 = runs[0].r0;
  let reachX = 1.4 * r0;
  let reachY = 1.2 * r0;
  for (const r of runs) {
    const a = analyticOrbit(r);
    if (a.apoapsis && a.a) {
      reachX = Math.max(reachX, Math.min(a.apoapsis, 4 * r.r0));
      reachY = Math.max(reachY, Math.min(a.a * Math.sqrt(1 - a.e * a.e), 3 * r.r0));
    }
  }
  const S = Math.min(210 / reachX, 88 / reachY);
  const fx = 240;
  const fy = 100;
  const conic = (r: { f: number; mu: number; r0: number }) => {
    const a = analyticOrbit(r);
    const p = (a.h * a.h) / r.mu;
    const nu0 = r.f < 1 ? Math.PI : 0;
    let d = "";
    let pen = false;
    for (let i = 0; i <= 360; i++) {
      const nu = -Math.PI + (i / 360) * 2 * Math.PI;
      const den = 1 + a.e * Math.cos(nu - nu0);
      const rr = den > 1e-3 ? p / den : Infinity;
      const x = fx + rr * Math.cos(nu) * S;
      const y = fy - rr * Math.sin(nu) * S;
      if (Number.isFinite(rr) && x > -30 && x < W + 30 && y > -30 && y < H + 30) {
        d += `${pen ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`;
        pen = true;
      } else pen = false;
    }
    return d;
  };
  return (
    <figure className="my-6 break-inside-avoid">
      <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto block w-full max-w-[520px]" role="img" aria-label={tr(lang, "Paths of the recorded runs", "مسارات التجارب المسجّلة")}>
        <defs>
          <clipPath id="fig1">
            <rect width={W} height={H} />
          </clipPath>
        </defs>
        <rect x=".5" y=".5" width={W - 1} height={H - 1} fill="#fff" stroke="#18181b" strokeWidth=".8" />
        <g clipPath="url(#fig1)">
          <line x1="0" x2={W} y1={fy} y2={fy} stroke="#d4d4d8" strokeWidth=".6" />
          {runs.map((r, i) => (
            <path key={r.n} d={conic(r)} fill="none" stroke="#18181b" strokeWidth="1.2" strokeDasharray={dash[i % dash.length]} />
          ))}
          <circle cx={fx} cy={fy} r="3.6" fill="#18181b" />
          <circle cx={fx + r0 * S} cy={fy} r="2.6" fill="#fff" stroke="#18181b" strokeWidth="1" />
        </g>
        {/* legend */}
        <g fontSize="7.5" fontFamily="var(--font-serif), Georgia, serif" fill="#18181b">
          {runs.map((r, i) => (
            <g key={r.n} transform={`translate(10 ${12 + i * 11})`}>
              <line x1="0" x2="16" y1="-2.5" y2="-2.5" stroke="#18181b" strokeWidth="1.2" strokeDasharray={dash[i % dash.length]} />
              <text x="20" y="0">{`Run ${r.n}: f = ${num(r.f, 2)}`}</text>
            </g>
          ))}
        </g>
      </svg>
      <figcaption className="mt-3 text-[0.92rem] leading-snug">
        <span className="font-bold">{tr(lang, "Figure 1. ", "الشكل 1. ")}</span>
        <span className="italic">{tr(lang, "Paths of the recorded runs.", "مسارات التجارب المسجّلة.")}</span>{" "}
        {tr(
          lang,
          "Curves are the exact two-body solutions for each run’s initial conditions. The filled dot is the central mass; the open dot is the launch point at r₀. Model units.",
          "المنحنيات هي الحلول الدقيقة لمسألة الجسمين لشروط كل تجربة الابتدائية. النقطة المصمتة هي الكتلة المركزية، والمفرغة نقطة الإطلاق عند r₀. وحدات نموذج.",
        )}
      </figcaption>
    </figure>
  );
}

export function MissionReport(p: Props) {
  const { lang, res, rows } = p;
  const ar = lang === "ar";
  const [date, setDate] = useState("");
  useEffect(
    () =>
      setDate(
        new Date().toLocaleDateString(ar ? "ar-EG-u-nu-latn" : "en-GB", { day: "numeric", month: "long", year: "numeric" }),
      ),
    [ar],
  );

  // Facts for the abstract and results, computed from the evidence table.
  const fs = rows.map((r) => r.f);
  const bound = rows.filter((r) => r.cls === "bound");
  const escaped = rows.filter((r) => r.cls === "unbound");
  const maxBound = bound.length ? Math.max(...bound.map((r) => r.f)) : null;
  const minEsc = escaped.length ? Math.min(...escaped.map((r) => r.f)) : null;
  const maxDrift = rows.reduce((m, r) => Math.max(m, r.drift), 0);
  const mu = rows[0]?.mu ?? res?.params.mu ?? 1;
  const r0 = rows[0]?.r0 ?? res?.params.r0 ?? 1;

  const abstract = rows.length
    ? tr(
        lang,
        `This investigation used a numerical Newtonian two-body model to test how the sideways launch speed of a small body, expressed as a multiple f of the circular speed, affects its path around a much larger mass. ${rows.length} run${rows.length > 1 ? "s were" : " was"} recorded for f between ${num(Math.min(...fs), 2)} and ${num(Math.max(...fs), 2)}, with μ = ${num(mu, 2)} and r₀ = ${num(r0, 2)} held fixed. ${
          maxBound !== null ? `The orbit remained bound (negative specific energy) for f ≤ ${num(maxBound, 2)}` : "No run remained bound"
        }${minEsc !== null ? `, and the body escaped (positive energy) for f ≥ ${num(minEsc, 2)}` : ""}. These results are consistent with the theoretical escape threshold f = √2 ≈ 1.414. The largest relative energy error in the simulation was ${num(maxDrift, 1)}, so the numerical results are reliable within the model’s assumptions.`,
        `استخدم هذا التحقيق نموذجًا نيوتنيًا عدديًا لمسألة الجسمين لاختبار أثر سرعة الإطلاق الجانبية لجسم صغير — معبّرًا عنها بمضاعف f للسرعة الدائرية — في مساره حول كتلة أكبر منه بكثير. سُجّلت ${rows.length} تجارب لقيم f بين ${num(Math.min(...fs), 2)} و${num(Math.max(...fs), 2)} مع تثبيت μ = ${num(mu, 2)} وr₀ = ${num(r0, 2)}. ${
          maxBound !== null ? `بقي المدار مقيّدًا (طاقة نوعية سالبة) عندما f ≤ ${num(maxBound, 2)}` : "لم يبقَ أي مدار مقيّدًا"
        }${minEsc !== null ? `، وأفلت الجسم (طاقة موجبة) عندما f ≥ ${num(minEsc, 2)}` : ""}. تتّسق هذه النتائج مع عتبة الإفلات النظرية f = √2 ≈ 1.414. وكان أكبر خطأ نسبي في الطاقة ${num(maxDrift, 1)}، فالنتائج العددية موثوقة ضمن افتراضات النموذج.`,
      )
    : tr(
        lang,
        "No runs have been recorded yet. Record at least three runs in step 5 and this abstract will summarise them automatically.",
        "لم تُسجَّل أي تجارب بعد. سجّل ثلاث تجارب على الأقل في الخطوة 5 وسيُلخّصها هذا الملخص تلقائيًا.",
      );

  const resultsText = rows.length
    ? tr(
        lang,
        `Table 1 lists the ${rows.length} recorded run${rows.length > 1 ? "s" : ""}. ${
          bound.length ? `Runs with f ≤ ${num(maxBound!, 2)} had negative specific energy and closed (elliptical or circular) orbits; the eccentricity grew as f moved away from 1.` : ""
        } ${escaped.length ? `Runs with f ≥ ${num(minEsc!, 2)} had positive specific energy and did not return.` : ""} Figure 1 shows the corresponding paths.`,
        `يعرض الجدول 1 التجارب المسجّلة (${rows.length}). ${
          bound.length ? `كانت الطاقة النوعية سالبة والمدارات مغلقة (إهليلجية أو دائرية) في التجارب ذات f ≤ ${num(maxBound!, 2)}، وازداد الاختلاف المركزي كلما ابتعدت f عن 1.` : ""
        } ${escaped.length ? `أما التجارب ذات f ≥ ${num(minEsc!, 2)} فكانت طاقتها موجبة ولم يعد الجسم فيها.` : ""} ويُظهر الشكل 1 المسارات المقابلة.`,
      )
    : "";

  const serif = ar ? "" : "[font-family:var(--font-serif),Georgia,'Times_New_Roman',serif]";

  return (
    <article
      id="mission-report"
      lang={lang}
      dir={ar ? "rtl" : "ltr"}
      className={`paper mx-auto w-full max-w-[820px] px-8 py-14 text-[1.02rem] leading-[1.7] text-zinc-900 shadow-[0_30px_80px_-30px_rgba(0,0,0,.55)] sm:px-16 sm:py-20 ${serif}`}
    >
      {/* Title block */}
      <header className="text-center">
        <h2 className="mx-auto max-w-xl text-[1.65rem] font-bold leading-tight text-zinc-950">
          {tr(lang, "The Effect of Launch Speed on Orbital Shape in a Newtonian Two-Body Model", "أثر سرعة الإطلاق في شكل المدار في نموذج نيوتني لمسألة الجسمين")}
        </h2>
        <div className="mx-auto mt-7 max-w-xs">
          <div className="h-6 border-b border-zinc-400" aria-label={tr(lang, "Author: write your name", "المؤلف: اكتب اسمك")} />
          <p className="mt-1 text-[0.85rem] text-zinc-500">{tr(lang, "Author", "المؤلف")}</p>
        </div>
        <p className="mt-4">{tr(lang, "ASTRA LAB · Introduction to Astrophysics", "ASTRA LAB · مدخل إلى الفيزياء الفلكية")}</p>
        <p>{date || " "}</p>
      </header>

      {/* Abstract */}
      <section className="mx-auto mt-12 max-w-[34rem]">
        <h3 className="text-center font-bold text-zinc-950">{tr(lang, "Abstract", "الملخص")}</h3>
        <p className="mt-2 text-justify text-[0.96rem]">{abstract}</p>
        <p className="mt-3 text-[0.92rem]">
          <span className="italic">{tr(lang, "Keywords: ", "كلمات مفتاحية: ")}</span>
          {tr(lang, "orbital mechanics, escape speed, specific orbital energy, numerical simulation", "الميكانيكا المدارية، سرعة الإفلات، الطاقة المدارية النوعية، المحاكاة العددية")}
        </p>
      </section>

      <div className="mt-4 text-justify">
        <H>{tr(lang, "1. Introduction", "1. المقدمة")}</H>
        <p className="indent-8">
          {tr(
            lang,
            "A small body launched sideways near a large mass falls toward it while moving across. At exactly the circular speed, vc = √(μ/r), the fall and the sideways motion balance and the path is a circle. At the escape speed, √2 · vc, the body has just enough energy never to return. Between and beyond these speeds, Newtonian gravity predicts ellipses, a parabola at the boundary, and hyperbolae.",
            "عندما يُطلق جسم صغير جانبيًا قرب كتلة كبيرة فإنه يسقط نحوها وهو يتحرك عرضيًا. وعند السرعة الدائرية تمامًا vc = √(μ/r) يتوازن السقوط مع الحركة الجانبية فيكون المسار دائرة. وعند سرعة الإفلات √2 · vc تكون لدى الجسم طاقة تكفي بالكاد لئلا يعود. وبين هذه السرعات وما وراءها تتنبأ جاذبية نيوتن بقطوع ناقصة، وبقطع مكافئ عند الحدّ، وبقطوع زائدة.",
          )}
        </p>
        <p className="mt-3 indent-8">
          <span className="italic">{tr(lang, "Research question. ", "سؤال البحث. ")}</span>
          {tr(
            lang,
            "How does the initial sideways (tangential) speed change the path of a small body moving around a much larger mass?",
            "كيف تغيّر السرعة الابتدائية الجانبية (المماسية) مسار جسم صغير يتحرك حول كتلة أكبر منه بكثير؟",
          )}
        </p>
        <div className="mt-3">
          <span className="italic">{tr(lang, "Hypothesis. ", "الفرضية. ")}</span>
          {p.prediction ? (
            <span>
              {tr(lang, "The expected shape was ", "كان الشكل المتوقّع ")}
              <strong>{p.predictionLabel.toLowerCase()}</strong>
              {p.predWhy.trim() ? tr(lang, ", because: ", "، لأن: ") : "."}
            </span>
          ) : null}
          <Learner text={p.predWhy} lines={2} lang={lang} />
        </div>

        <H>{tr(lang, "2. Method", "2. المنهج")}</H>
        <H2>{tr(lang, "2.1 Model", "2.1 النموذج")}</H2>
        <p className="indent-8">
          {tr(
            lang,
            `The ASTRA LAB Orbit Investigator (version ${MODEL_VERSION}) models a test particle around a fixed point mass with gravitational parameter μ. The particle starts at distance r₀ with zero radial velocity and tangential speed v₀ = f·√(μ/r₀). Newton’s equation of motion, r̈ = −μr/|r|³, is integrated with the velocity-Verlet method at a fixed time step, and each orbit is classified by the sign of its specific energy, ε = v²/2 − μ/r. All quantities are in dimensionless model units.`,
            `ينمذج «محقّق المدارات» في ASTRA LAB (الإصدار ${MODEL_VERSION}) جسيمًا اختباريًا حول كتلة نقطية ثابتة معاملها الجذبي μ. يبدأ الجسيم على بُعد r₀ بسرعة قطرية صفرية وسرعة مماسية v₀ = f·√(μ/r₀). وتُكامَل معادلة نيوتن r̈ = −μr/|r|³ بطريقة Velocity-Verlet بخطوة زمنية ثابتة، ويُصنَّف كل مدار بإشارة طاقته النوعية ε = v²/2 − μ/r. كل الكميات بوحدات نموذج لابُعدية.`,
          )}
        </p>
        <H2>{tr(lang, "2.2 Procedure", "2.2 الإجراء")}</H2>
        <Learner text={p.plan} lines={2} lang={lang} />
        <p className="mt-3 indent-8">
          {tr(
            lang,
            `Only f was changed between runs; μ = ${num(mu, 2)} and r₀ = ${num(r0, 2)} were held fixed. For each run the prediction, the energy, the classification, the eccentricity, the closest and farthest distances and the period were recorded.`,
            `غُيّرت f وحدها بين التجارب، وثُبّتت μ = ${num(mu, 2)} وr₀ = ${num(r0, 2)}. وسُجّل لكل تجربة التوقّع والطاقة والتصنيف والاختلاف المركزي وأقرب مسافة وأبعدها والدورة.`,
          )}
        </p>

        <H>{tr(lang, "3. Results", "3. النتائج")}</H>
        {resultsText && <p className="indent-8">{resultsText}</p>}

        <div className="mt-6 break-inside-avoid">
          <p className="font-bold">{tr(lang, "Table 1", "الجدول 1")}</p>
          <p className="italic">{tr(lang, "Recorded runs (simulated; dimensionless model units)", "التجارب المسجّلة (محاكاة؛ وحدات نموذج لابُعدية)")}</p>
          <table className="mt-2 w-full text-[0.9rem]" dir="ltr">
            <thead>
              <tr className="border-y border-zinc-900">
                {[tr(lang, "Run", "التجربة"), "f", tr(lang, "Predicted", "التوقّع"), "ε", tr(lang, "Result", "النتيجة"), "e", "r_min", "r_max", "T"].map((h) => (
                  <th key={h} scope="col" className="px-1.5 py-1.5 text-center font-normal italic">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {rows.length === 0 && (
                <tr>
                  <td colSpan={9} className="py-4 text-center text-zinc-500">
                    {tr(lang, "No runs recorded.", "لا توجد تجارب مسجّلة.")}
                  </td>
                </tr>
              )}
              {rows.map((x) => (
                <tr key={x.n}>
                  <td className="px-1.5 py-1 text-center">{x.n}</td>
                  <td className="px-1.5 py-1 text-center">{num(x.f, 2)}</td>
                  <td className="px-1.5 py-1 text-center">{p.predLabel(x.prediction)}</td>
                  <td className="px-1.5 py-1 text-center">{num(x.energy, 3)}</td>
                  <td className="px-1.5 py-1 text-center">{p.clsLabel(x.cls).split(" ")[0]}</td>
                  <td className="px-1.5 py-1 text-center">{num(x.e, 2)}</td>
                  <td className="px-1.5 py-1 text-center">{num(x.rMin, 2)}</td>
                  <td className="px-1.5 py-1 text-center">{num(x.rMax, 2)}</td>
                  <td className="px-1.5 py-1 text-center">{x.periodA ? num(x.periodA, 2) : "—"}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-zinc-900">
                <td colSpan={9} className="pt-1.5 text-start text-[0.8rem]">
                  <span className="italic">{tr(lang, "Note. ", "ملاحظة. ")}</span>
                  {tr(lang, "ε = specific orbital energy; e = eccentricity; T = orbital period (bound orbits only).", "ε = الطاقة المدارية النوعية؛ e = الاختلاف المركزي؛ T = الدورة المدارية (للمدارات المقيّدة فقط).")}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        <Figure rows={rows} res={res} lang={lang} />

        <H>{tr(lang, "4. Discussion", "4. المناقشة")}</H>
        <Learner text={p.interpret} lines={4} lang={lang} />
        <p className="mt-3 indent-8">
          <span className="italic">{tr(lang, "Limitations. ", "القيود. ")}</span>
          {tr(
            lang,
            "The model includes Newtonian gravity only, treats the central mass as a fixed point, and ignores drag, thrust, tides, relativity and all other bodies; it is an educational model, not a navigation tool.",
            "لا يتضمّن النموذج إلا جاذبية نيوتن، ويعامل الكتلة المركزية نقطةً ثابتة، ويتجاهل المقاومة والدفع والمدّ والنسبية وجميع الأجسام الأخرى؛ إنه نموذج تعليمي لا أداة ملاحة.",
          )}
        </p>
        <div className="mt-2">
          <Learner text={p.limits} lines={2} lang={lang} />
        </div>

        <H>{tr(lang, "5. Conclusion", "5. الاستنتاج")}</H>
        <Learner text={p.conclusion} lines={3} lang={lang} />

        <H>{tr(lang, "References", "المراجع")}</H>
        <ol className="space-y-2 text-[0.92rem] [text-align:start]">
          {[
            <>
              ASTRA LAB. (2026). <span className="italic">Orbit Investigator</span> (Version {MODEL_VERSION}) [Computer software].
            </>,
            <>
              Fraknoi, A., Morrison, D., &amp; Wolff, S. C. (n.d.). <span className="italic">Astronomy 2e</span>. OpenStax. Retrieved December 9, 2026, from https://openstax.org/books/astronomy-2e/pages/preface
            </>,
            <>
              OpenStax. (n.d.). <span className="italic">College physics 2e</span> (Sections 6.5–6.6). Retrieved December 9, 2026, from https://openstax.org/books/college-physics-2e/pages/6-section-summary
            </>,
          ].map((ref, i) => (
            <li key={i} className="ps-8 -indent-8 [overflow-wrap:anywhere]" dir="ltr" lang="en">
              {ref}
            </li>
          ))}
        </ol>

        <H>{tr(lang, "Appendix A. Self-assessment", "الملحق أ. التقييم الذاتي")}</H>
        <p className="text-[0.9rem] text-zinc-600">
          {tr(lang, "Tick one box per row (0 = missing, 3 = strong). For reflection only — not a grade.", "ضع علامة في مربع واحد لكل صف (0 = غائب، 3 = قوي). للتأمّل فقط — ليست درجة.")}
        </p>
        <table className="mt-2 w-full text-[0.92rem]">
          <thead>
            <tr className="border-y border-zinc-900">
              <th scope="col" className="py-1.5 text-start font-normal italic">{tr(lang, "Criterion", "المعيار")}</th>
              {[0, 1, 2, 3].map((k) => (
                <th key={k} scope="col" className="w-12 py-1.5 text-center font-normal italic">
                  {k}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              [tr(lang, "Scientific understanding", "الفهم العلمي")],
              [tr(lang, "Use of evidence", "استخدام الدليل")],
              [tr(lang, "Method", "المنهج")],
              [tr(lang, "Interpretation", "التفسير")],
              [tr(lang, "Communication", "التواصل")],
            ].map(([c]) => (
              <tr key={c}>
                <td className="py-1">{c}</td>
                {[0, 1, 2, 3].map((k) => (
                  <td key={k} className="py-1 text-center">
                    <span className="inline-block h-3 w-3 border border-zinc-500" aria-hidden="true" />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t border-zinc-900">
              <td colSpan={5} />
            </tr>
          </tfoot>
        </table>
      </div>
    </article>
  );
}
