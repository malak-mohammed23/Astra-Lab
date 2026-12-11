"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import {
  LIMITS,
  MODEL_VERSION,
  analyticOrbit,
  circularPeriod,
  simulateOrbit,
  suggestedDuration,
  suggestedTimestep,
  validateParams,
  type OrbitClass,
  type OrbitParams,
  type OrbitResult,
  type StopReason,
} from "@/models/orbit/orbit";
import { num, type Locale } from "@/lib/i18n";
import { LineChart, TrajectoryPlot } from "./charts";
import { MissionReport } from "./MissionReport";
import { printElement } from "@/lib/print";
import {
  IconCheck,
  IconDownload,
  IconPlay,
  IconPlus,
  IconPrint,
  IconReset,
  IconSimulated,
  IconSkip,
  IconTable,
  IconTrash,
  IconWarning,
} from "../icons";

type Prediction = "" | "circle" | "ellipse" | "escape" | "unsure";

interface EvidenceRow {
  n: number;
  f: number;
  r0: number;
  mu: number;
  prediction: Prediction;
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

const SQRT2 = Math.SQRT2;
const DRIFT_OK = 1e-3;

function tr(lang: Locale, en: string, ar: string) {
  return lang === "ar" ? ar : en;
}

const clsText = (c: OrbitClass, lang: Locale) =>
  ({
    bound: tr(lang, "Bound (ε < 0) — ellipse or circle", "مقيّد (ε < 0) — قطع ناقص أو دائرة"),
    parabolic: tr(lang, "Parabolic boundary (ε ≈ 0)", "حدّ القطع المكافئ (ε ≈ 0)"),
    unbound: tr(lang, "Unbound (ε > 0) — hyperbola, escapes", "غير مقيّد (ε > 0) — قطع زائد، يفلت"),
  })[c];
/** Small orbit-shape glyphs drawn as SVG (closed ellipse, parabola, hyperbola). */
function ClassGlyph({ c, size = 18 }: { c: OrbitClass; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      <circle cx="9" cy="12" r="1.8" fill="currentColor" stroke="none" />
      {c === "bound" && <ellipse cx="12" cy="12" rx="9" ry="6" />}
      {c === "parabolic" && <path d="M21 4C12 4 5.5 7.5 5.5 12S12 20 21 20" />}
      {c === "unbound" && <path d="M21 2.5C14 6 6 9 6 12s8 6 15 9.5" />}
    </svg>
  );
}

const stopText = (s: StopReason, lang: Locale) =>
  ({
    "time-limit": tr(lang, "Reached the run duration", "اكتملت مدة التشغيل"),
    collision: tr(lang, "Stopped: came too close to the central mass", "توقّف: اقترب كثيرًا من الكتلة المركزية"),
    "left-region": tr(lang, "Stopped: left the plotted region (25 × r₀)", "توقّف: غادر منطقة الرسم (25 × r₀)"),
    "step-limit": tr(lang, "Stopped: runtime cap reached", "توقّف: بلغ الحدّ الأقصى للخطوات"),
  })[s];

const predText = (p: Prediction, lang: Locale) =>
  ({
    "": "—",
    circle: tr(lang, "Circle", "دائرة"),
    ellipse: tr(lang, "Ellipse", "قطع ناقص"),
    escape: tr(lang, "Escapes", "يفلت"),
    unsure: tr(lang, "Not sure", "غير متأكد"),
  })[p];

function NumberControl({
  label,
  hint,
  value,
  min,
  max,
  step,
  onChange,
  id,
}: {
  label: string;
  hint: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  id: string;
}) {
  const [text, setText] = useState(String(value));
  const [err, setErr] = useState(false);
  useEffect(() => {
    setText(String(value));
    setErr(false);
  }, [value]);
  return (
    <div>
      <div className="flex items-end justify-between gap-3">
        <label htmlFor={`${id}-r`} className="text-sm font-semibold">
          {label}
        </label>
        <input
          aria-label={`${label} (number)`}
          aria-invalid={err}
          aria-describedby={`${id}-h`}
          inputMode="decimal"
          className={`w-24 rounded-[var(--radius)] border bg-bg-2 px-2 py-1 text-end font-mono text-sm ltr ${err ? "border-danger" : "border-line-strong"}`}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            const v = Number(e.target.value);
            const ok = e.target.value.trim() !== "" && Number.isFinite(v) && v >= min && v <= max;
            setErr(!ok);
            if (ok) onChange(v);
          }}
        />
      </div>
      <input
        id={`${id}-r`}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-describedby={`${id}-h`}
      />
      <p id={`${id}-h`} className={`flex items-center gap-1.5 text-xs ${err ? "text-danger" : "text-faint"}`}>
        {err && <IconWarning size={14} />}
        {err ? <span className="ltr">{`${min} – ${max}`}</span> : hint}
      </p>
    </div>
  );
}

function Stage({ n, title, children, id }: { n: number; title: string; children: React.ReactNode; id: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="relative scroll-mt-24 border-t border-line pb-4 pt-8">
      <h2 id={`${id}-h`} className="flex items-baseline gap-4 font-display text-[1.7rem]">
        <span className="font-mono text-xs tracking-widest text-accent ltr">{String(n).padStart(2, "0")}</span>
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

export function OrbitInvestigator({ lang }: { lang: Locale }) {
  const uid = useId();
  const ar = lang === "ar";

  const [f, setF] = useState(1);
  const [r0, setR0] = useState(1);
  const [mu, setMu] = useState(1);
  const [showConic, setShowConic] = useState(true);
  const [prediction, setPrediction] = useState<Prediction>("");
  const [predWhy, setPredWhy] = useState("");
  const [plan, setPlan] = useState("");
  const [interpret, setInterpret] = useState("");
  const [conclusion, setConclusion] = useState("");
  const [limits, setLimits] = useState("");
  const [rows, setRows] = useState<EvidenceRow[]>([]);
  const [res, setRes] = useState<OrbitResult | null>(null);
  const [upto, setUpto] = useState(0);
  const [running, setRunning] = useState(false);
  const raf = useRef<number | null>(null);
  const runCount = useRef(0);

  const params: OrbitParams = useMemo(() => {
    const p0 = { mu, r0, f };
    return { ...p0, dt: suggestedTimestep(p0), tMax: suggestedDuration(p0) };
  }, [mu, r0, f]);
  const issues = validateParams(params);
  const preview = useMemo(() => analyticOrbit({ mu, r0, f }), [mu, r0, f]);

  const stopAnim = () => {
    if (raf.current !== null) cancelAnimationFrame(raf.current);
    raf.current = null;
  };

  const run = useCallback(() => {
    if (validateParams(params).length) return;
    stopAnim();
    const out = simulateOrbit(params);
    runCount.current += 1;
    setRes(out);
    const total = out.samples.length;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setUpto(total);
      setRunning(false);
      return;
    }
    setRunning(true);
    const start = performance.now();
    const dur = 3200;
    const tick = (now: number) => {
      const k = Math.min(1, (now - start) / dur);
      setUpto(Math.max(2, Math.round(k * total)));
      if (k < 1) raf.current = requestAnimationFrame(tick);
      else {
        raf.current = null;
        setRunning(false);
      }
    };
    raf.current = requestAnimationFrame(tick);
  }, [params]);

  useEffect(() => () => stopAnim(), []);

  const skip = () => {
    stopAnim();
    setRunning(false);
    if (res) setUpto(res.samples.length);
  };

  const record = () => {
    if (!res) return;
    const a = res.analytic;
    const d = res.diagnostics;
    setRows((r) => [
      ...r,
      {
        n: (r.at(-1)?.n ?? 0) + 1,
        f: res.params.f,
        r0: res.params.r0,
        mu: res.params.mu,
        prediction,
        energy: a.energy,
        cls: a.classification,
        e: a.e,
        rMin: d.rMin,
        rMax: d.rMax,
        periodA: a.period,
        periodM: d.measuredPeriod,
        drift: d.maxRelEnergyDrift,
        stop: d.stopReason,
      },
    ].slice(-30));
  };

  const csv = () => {
    const head = ["run", "f", "r0", "mu", "prediction", "energy", "class", "e", "r_min", "r_max", "T_analytic", "T_measured", "max_rel_energy_drift", "stop_reason"];
    const lines = rows.map((x) =>
      [x.n, x.f, x.r0, x.mu, x.prediction, x.energy, x.cls, x.e, x.rMin, x.rMax, x.periodA ?? "", x.periodM ?? "", x.drift, x.stop].join(","),
    );
    const meta = `# ASTRA LAB M001 Orbit Investigator — model v${MODEL_VERSION} — SIMULATED model output in dimensionless model units`;
    const blob = new Blob([[meta, head.join(","), ...lines].join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "astra-lab-m001-evidence.csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  // Chart series
  const series = useMemo(() => {
    if (!res) return null;
    const Tc = circularPeriod(res.params.mu, res.params.r0);
    return {
      t: res.samples.map((s) => s.t / Tc),
      r: res.samples.map((s) => s.r),
      dE: res.samples.map((s) => (s.energy - res.analytic.energy) / (res.params.mu / res.params.r0)),
    };
  }, [res]);

  const tableRows = useMemo(() => {
    if (!res) return [];
    const k = Math.max(1, Math.floor(res.samples.length / 12));
    const out = res.samples.filter((_, i) => i % k === 0);
    const last = res.samples[res.samples.length - 1];
    if (out[out.length - 1] !== last) out.push(last);
    return out;
  }, [res]);

  const fMarks = [
    { v: 1, label: "f = 1" },
    { v: SQRT2, label: "f = √2" },
  ];

  return (
    <div className="space-y-6">
      {/* 1 — Question */}
      <Stage n={1} id="stage-question" title={tr(lang, "Question", "السؤال")}>
        <p className="text-lg">
          {tr(
            lang,
            "How does the initial sideways (tangential) speed change the path of a small body moving around a much larger mass?",
            "كيف تغيّر السرعة الابتدائية الجانبية (المماسية) مسار جسم صغير يتحرك حول كتلة أكبر منه بكثير؟",
          )}
        </p>
        <div className="mt-4 rounded-[var(--radius)] border border-line bg-bg-2 p-4 text-sm text-muted">
          <p className="font-semibold text-ink">{tr(lang, "The model in one paragraph", "النموذج في فقرة")}</p>
          <p className="mt-1">
            {tr(
              lang,
              "A fixed central mass sits at the origin. A small body starts at distance r₀ on the x-axis, moving sideways with speed v₀ = f × √(μ/r₀). Gravity pulls it toward the centre with acceleration μ/r². The computer steps the motion forward in many tiny time steps (velocity-Verlet method).",
              "توجد كتلة مركزية ثابتة عند نقطة الأصل. يبدأ جسم صغير على بُعد r₀ على المحور x، متحركًا جانبيًا بسرعة v₀ = f × √(μ/r₀). تجذبه الجاذبية نحو المركز بتسارع μ/r². يتقدّم الحاسوب بالحركة عبر خطوات زمنية صغيرة جدًا (طريقة Velocity-Verlet).",
            )}
          </p>
          <p className="mt-2 font-mono text-xs text-faint ltr">r̈ = −μ r / |r|³ · ε = v²/2 − μ/r · h = x·v_y − y·v_x</p>
        </div>
      </Stage>

      {/* 2 — Predict */}
      <Stage n={2} id="stage-predict" title={tr(lang, "Predict", "توقّع")}>
        <fieldset>
          <legend className="text-sm text-muted">
            {tr(lang, "Before you run: with the current speed factor f, what shape do you expect?", "قبل التشغيل: مع قيمة f الحالية، ما الشكل الذي تتوقعه؟")}
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {(["circle", "ellipse", "escape", "unsure"] as const).map((p) => (
              <label
                key={p}
                className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-medium has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--focus)] ${prediction === p ? "border-accent bg-accent/10 text-accent" : "border-line-strong hover:border-accent"}`}
              >
                <input type="radio" name={`${uid}-pred`} className="sr-only" checked={prediction === p} onChange={() => setPrediction(p)} />
                {predText(p, lang)}
              </label>
            ))}
          </div>
        </fieldset>
        <label htmlFor={`${uid}-why`} className="mt-4 block text-sm font-semibold">
          {tr(lang, "Why? (one sentence)", "لماذا؟ (جملة واحدة)")}
        </label>
        <textarea
          id={`${uid}-why`}
          rows={2}
          value={predWhy}
          onChange={(e) => setPredWhy(e.target.value)}
          className="mt-1 field"
        />
      </Stage>

      {/* 3 — Plan */}
      <Stage n={3} id="stage-plan" title={tr(lang, "Plan", "خطّط")}>
        <ul className="space-y-1.5 text-sm text-muted">
          <li>• {tr(lang, "Change ONE variable at a time. Keep μ and r₀ fixed while you test f.", "غيّر متغيّرًا واحدًا في كل مرة. ثبّت μ وr₀ أثناء اختبار f.")}</li>
          <li>• {tr(lang, "Start with the baseline f = 1, then try values below 1, between 1 and √2 ≈ 1.414, and above √2.", "ابدأ بخط الأساس f = 1، ثم جرّب قيمًا أقل من 1، وبين 1 و√2 ≈ 1.414، وأكبر من √2.")}</li>
          <li>• {tr(lang, "Record each run in the evidence table.", "سجّل كل تجربة في جدول الأدلة.")}</li>
        </ul>
        <label htmlFor={`${uid}-plan`} className="mt-4 block text-sm font-semibold">
          {tr(lang, "My plan: which values will I test?", "خطتي: ما القيم التي سأختبرها؟")}
        </label>
        <textarea
          id={`${uid}-plan`}
          rows={2}
          value={plan}
          onChange={(e) => setPlan(e.target.value)}
          className="mt-1 field"
          placeholder={tr(lang, "e.g. f = 0.6, 0.8, 1.0, 1.2, 1.4, 1.5", "مثال: f = 0.6، 0.8، 1.0، 1.2، 1.4، 1.5")}
        />
      </Stage>

      {/* 4 — Run */}
      <Stage n={4} id="stage-run" title={tr(lang, "Run the model", "شغّل النموذج")}>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
          <div className="space-y-5">
            <div>
              <NumberControl
                id={`${uid}-f`}
                label={tr(lang, "Speed factor f", "معامل السرعة f")}
                hint={tr(lang, "v₀ = f × √(μ/r₀). f = 1 → circular speed; f = √2 → escape speed.", "v₀ = f × √(μ/r₀). ‏f = 1 ← السرعة الدائرية؛ f = √2 ← سرعة الإفلات.")}
                value={f}
                min={LIMITS.f.min}
                max={LIMITS.f.max}
                step={0.01}
                onChange={setF}
              />
              <div className="mt-2 flex flex-wrap gap-2">
                {fMarks.map((m) => (
                  <button
                    key={m.label}
                    type="button"
                    onClick={() => setF(m.v)}
                    className="rounded-full border border-line-strong px-3 py-1 font-mono text-xs hover:border-accent ltr"
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>
            <NumberControl
              id={`${uid}-r0`}
              label={tr(lang, "Initial distance r₀", "المسافة الابتدائية r₀")}
              hint={tr(lang, "Model units — not kilometres.", "وحدات نموذج — ليست كيلومترات.")}
              value={r0}
              min={LIMITS.r0.min}
              max={LIMITS.r0.max}
              step={0.05}
              onChange={setR0}
            />
            <NumberControl
              id={`${uid}-mu`}
              label={tr(lang, "Gravitational parameter μ = GM", "المعامل الجذبي μ = GM")}
              hint={tr(lang, "Strength of the central mass’s gravity (model units).", "شدة جاذبية الكتلة المركزية (وحدات نموذج).")}
              value={mu}
              min={LIMITS.mu.min}
              max={LIMITS.mu.max}
              step={0.1}
              onChange={setMu}
            />

            <div className="rounded-[var(--radius)] border border-line bg-bg-2 p-3 text-sm">
              <p className="text-faint">{tr(lang, "Speeds for this setup", "السرعات في هذا الإعداد")}</p>
              <p className="mt-1 font-mono ltr">
                v₀ = {num(preview.v0, 3)} · v_circ = {num(preview.vCirc, 3)} · v_esc = {num(preview.vEsc, 3)}
              </p>
            </div>

            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={showConic} onChange={(e) => setShowConic(e.target.checked)} className="h-4 w-4 accent-[var(--accent)]" />
              {tr(lang, "Overlay the analytic (exact) orbit for comparison", "اعرض المدار التحليلي (الدقيق) للمقارنة")}
            </label>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={run}
                disabled={issues.length > 0}
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-2.5 font-medium text-accent-ink hover:opacity-90 disabled:opacity-40"
              >
                <IconPlay size={16} className="rtl:-scale-x-100" /> {tr(lang, "Run", "شغّل")}
              </button>
              {running && (
                <button type="button" onClick={skip} className="inline-flex items-center gap-2 rounded-xl border border-line px-4 py-2.5 text-sm hover:border-accent">
                  <IconSkip size={16} className="rtl:-scale-x-100" /> {tr(lang, "Show full result", "اعرض النتيجة كاملة")}
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  stopAnim();
                  setF(1);
                  setR0(1);
                  setMu(1);
                  setRes(null);
                  setRunning(false);
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-line px-4 py-2.5 text-sm hover:border-accent"
              >
                <IconReset size={16} /> {tr(lang, "Reset", "إعادة الضبط")}
              </button>
            </div>
            {!prediction && (
              <p className="flex items-center gap-1.5 text-xs text-warning">
                <IconWarning size={14} /> {tr(lang, "Tip: make a prediction in step 2 first.", "نصيحة: سجّل توقّعك في الخطوة 2 أولًا.")}
              </p>
            )}
          </div>

          <div aria-live="polite" aria-busy={running}>
            {res ? (
              <TrajectoryPlot res={res} upto={upto} showConic={showConic} lang={lang} />
            ) : (
              <div className="grid aspect-square place-items-center rounded-[var(--radius)] border border-dashed border-line-strong bg-bg-2 p-6 text-center text-muted">
                {tr(lang, "Set your values, make a prediction, then press Run.", "اضبط القيم، وسجّل توقّعك، ثم اضغط «شغّل».")}
              </div>
            )}
          </div>
        </div>

        {res && series && (
          <div className="mt-8 space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sim/40 bg-sim/[0.07] px-2.5 py-1 text-xs font-medium text-sim">
                <IconSimulated size={14} /> {tr(lang, "Simulated model output — dimensionless model units", "مخرجات نموذج محاكاة — وحدات نموذج لابُعدية")}
              </span>
              <span className="font-mono text-xs text-faint ltr">
                model v{MODEL_VERSION} · run #{runCount.current}
              </span>
            </div>

            {/* Results */}
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-[var(--radius)] border border-line bg-bg-2 p-4 md:col-span-1">
                <p className="text-xs text-faint">{tr(lang, "Classification (from energy)", "التصنيف (حسب الطاقة)")}</p>
                <p className="mt-2 flex items-start gap-2.5 font-display text-xl leading-snug">
                  <span className="mt-1 shrink-0 text-accent">
                    <ClassGlyph c={res.analytic.classification} size={22} />
                  </span>
                  {clsText(res.analytic.classification, lang)}
                </p>
                <p className="mt-2 text-sm text-muted">{stopText(res.diagnostics.stopReason, lang)}</p>
                {prediction && (
                  <p className="mt-2 text-sm">
                    {tr(lang, "Your prediction: ", "توقّعك: ")}
                    <strong>{predText(prediction, lang)}</strong>
                  </p>
                )}
              </div>
              <dl className="grid grid-cols-2 gap-x-4 gap-y-3 rounded-[var(--radius)] border border-line bg-bg-2 p-4 text-sm md:col-span-2 sm:grid-cols-3">
                {[
                  [tr(lang, "Specific energy ε", "الطاقة النوعية ε"), num(res.analytic.energy, 4)],
                  [tr(lang, "Angular momentum h", "الزخم الزاوي h"), num(res.analytic.h, 4)],
                  [tr(lang, "Eccentricity e", "الاختلاف المركزي e"), num(res.analytic.e, 4)],
                  [tr(lang, "Closest r (measured)", "أقرب r (مقيس)"), num(res.diagnostics.rMin, 4)],
                  [tr(lang, "Farthest r (measured)", "أبعد r (مقيس)"), num(res.diagnostics.rMax, 4)],
                  [tr(lang, "Semi-major axis a", "نصف المحور الأكبر a"), res.analytic.a ? num(res.analytic.a, 4) : "—"],
                  [tr(lang, "Period T (analytic)", "الدورة T (تحليلي)"), res.analytic.period ? num(res.analytic.period, 4) : "—"],
                  [tr(lang, "Period T (measured)", "الدورة T (مقيسة)"), res.diagnostics.measuredPeriod ? num(res.diagnostics.measuredPeriod, 4) : "—"],
                  [
                    tr(lang, "Period error", "خطأ الدورة"),
                    res.diagnostics.measuredPeriod && res.analytic.period
                      ? `${num((100 * Math.abs(res.diagnostics.measuredPeriod - res.analytic.period)) / res.analytic.period, 4)} %`
                      : "—",
                  ],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-xs text-faint">{k}</dt>
                    <dd className="font-mono ltr">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Diagnostics */}
            <div className="rounded-[var(--radius)] border border-line bg-bg-2 p-4 text-sm">
              <p className="font-semibold">{tr(lang, "Numerical quality check", "فحص الجودة العددية")}</p>
              <p className="mt-1 text-muted">
                {res.diagnostics.maxRelEnergyDrift < DRIFT_OK ? (
                  <span className="flex items-start gap-1.5 text-success">
                    <IconCheck size={16} className="mt-0.5 shrink-0" /> {tr(lang, "Energy is conserved within 0.1 % — the numerical result is trustworthy for this run.", "الطاقة محفوظة ضمن 0.1٪ — النتيجة العددية موثوقة لهذه التجربة.")}
                  </span>
                ) : (
                  <span className="flex items-start gap-1.5 text-warning">
                    <IconWarning size={16} className="mt-0.5 shrink-0" /> {tr(lang, "Energy drift exceeds 0.1 % (very close pass to the central mass). Treat this run’s numbers with caution.", "انحراف الطاقة يتجاوز 0.1٪ (مرور قريب جدًا من الكتلة المركزية). تعامل مع أرقام هذه التجربة بحذر.")}
                  </span>
                )}
              </p>
              <p className="mt-2 font-mono text-xs text-faint ltr">
                max|Δε|/(μ/r₀) = {num(res.diagnostics.maxRelEnergyDrift, 2)} · max|Δh|/h₀ = {num(res.diagnostics.maxRelAngMomDrift, 2)} · dt = {num(res.params.dt, 3)} · steps = {res.diagnostics.steps} · t_end = {num(res.diagnostics.tEnd, 2)}
              </p>
            </div>

            {/* Charts */}
            <div className="grid gap-6 lg:grid-cols-2">
              <div>
                <h3 className="mb-2 text-sm font-semibold">{tr(lang, "Distance from the centre vs time", "المسافة عن المركز مقابل الزمن")}</h3>
                <LineChart
                  xs={series.t}
                  ys={series.r}
                  upto={upto}
                  title={tr(lang, "Distance r versus time", "المسافة r مقابل الزمن")}
                  xLabel={tr(lang, "time / circular period T_circ", "الزمن / الدورة الدائرية T_circ")}
                  yLabel={tr(lang, "r (model units)", "r (وحدات نموذج)")}
                  refY={res.params.r0}
                  refLabel="r₀"
                  summary={tr(
                    lang,
                    `r ranges from ${num(res.diagnostics.rMin, 3)} to ${num(res.diagnostics.rMax, 3)} model units over ${num(series.t[series.t.length - 1], 2)} circular periods.`,
                    `تتراوح r بين ${num(res.diagnostics.rMin, 3)} و${num(res.diagnostics.rMax, 3)} وحدة نموذج خلال ${num(series.t[series.t.length - 1], 2)} دورة دائرية.`,
                  )}
                />
              </div>
              <div>
                <h3 className="mb-2 text-sm font-semibold">{tr(lang, "Energy error (should stay near 0)", "خطأ الطاقة (يجب أن يبقى قريبًا من 0)")}</h3>
                <LineChart
                  xs={series.t}
                  ys={series.dE}
                  upto={upto}
                  title={tr(lang, "Relative energy error versus time", "خطأ الطاقة النسبي مقابل الزمن")}
                  xLabel={tr(lang, "time / circular period T_circ", "الزمن / الدورة الدائرية T_circ")}
                  yLabel="Δε / (μ/r₀)"
                  refY={0}
                  summary={tr(
                    lang,
                    `The largest relative energy error is ${num(res.diagnostics.maxRelEnergyDrift, 2)}. In exact physics it would be zero.`,
                    `أكبر خطأ نسبي في الطاقة ${num(res.diagnostics.maxRelEnergyDrift, 2)}. في الفيزياء الدقيقة يكون صفرًا.`,
                  )}
                />
              </div>
            </div>

            <details className="rounded-[var(--radius)] border border-line bg-bg-2 p-4">
              <summary className="cursor-pointer text-sm font-semibold">
                {tr(lang, "Data table (text alternative to the charts)", "جدول البيانات (بديل نصي للرسوم)")}
              </summary>
              <div className="mt-3 overflow-x-auto" dir="ltr">
                <table className="w-full text-end font-mono text-xs">
                  <caption className="sr-only">{tr(lang, "Sampled model output", "عيّنات من مخرجات النموذج")}</caption>
                  <thead className="text-faint">
                    <tr>
                      {["t", "x", "y", "r", "ε", "h"].map((h) => (
                        <th key={h} scope="col" className="px-2 py-1">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {tableRows.map((s, i) => (
                      <tr key={i} className="border-t border-line">
                        <td className="px-2 py-1">{num(s.t, 3)}</td>
                        <td className="px-2 py-1">{num(s.x, 4)}</td>
                        <td className="px-2 py-1">{num(s.y, 4)}</td>
                        <td className="px-2 py-1">{num(s.r, 4)}</td>
                        <td className="px-2 py-1">{num(s.energy, 5)}</td>
                        <td className="px-2 py-1">{num(s.h, 5)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
          </div>
        )}
      </Stage>

      {/* 5 — Record evidence */}
      <Stage n={5} id="stage-evidence" title={tr(lang, "Record evidence", "سجّل الأدلة")}>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={record}
            disabled={!res || running}
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 font-medium text-accent-ink hover:opacity-90 disabled:opacity-40"
          >
            <IconPlus size={16} /> {tr(lang, "Add this run to the table", "أضف هذه التجربة إلى الجدول")}
          </button>
          <button
            type="button"
            onClick={csv}
            disabled={!rows.length}
            className="inline-flex items-center gap-2 rounded-xl border border-line px-4 py-2.5 text-sm hover:border-accent disabled:opacity-40"
          >
            <IconDownload size={16} /> {tr(lang, "Download CSV", "نزّل CSV")}
          </button>
          <button
            type="button"
            onClick={() => setRows([])}
            disabled={!rows.length}
            className="inline-flex items-center gap-2 rounded-xl border border-line px-4 py-2.5 text-sm hover:border-danger hover:text-danger disabled:opacity-40"
          >
            <IconTrash size={16} /> {tr(lang, "Clear table", "امسح الجدول")}
          </button>
        </div>
        <div className="mt-4 overflow-x-auto" dir="ltr">
          <table className="w-full min-w-[720px] text-sm">
            <caption className="sr-only">{tr(lang, "Evidence table", "جدول الأدلة")}</caption>
            <thead>
              <tr className="text-xs text-faint">
                {["#", "f", "r₀", "μ", tr(lang, "Prediction", "التوقّع"), "ε", tr(lang, "Class", "التصنيف"), "e", "r_min", "r_max", "T (analytic)", "T (measured)", "Δε", ""].map(
                  (h, i) => (
                    <th key={i} scope="col" className="px-2 py-2 text-start font-semibold">
                      {h}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody className="font-mono text-xs">
              {rows.length === 0 && (
                <tr>
                  <td colSpan={14} className="px-2 py-6 text-center font-sans text-muted" dir={ar ? "rtl" : "ltr"}>
                    {tr(lang, "No runs recorded yet.", "لم تُسجَّل أي تجربة بعد.")}
                  </td>
                </tr>
              )}
              {rows.map((x) => (
                <tr key={x.n} className="border-t border-line">
                  <td className="px-2 py-1.5">{x.n}</td>
                  <td className="px-2 py-1.5">{num(x.f, 3)}</td>
                  <td className="px-2 py-1.5">{num(x.r0, 2)}</td>
                  <td className="px-2 py-1.5">{num(x.mu, 2)}</td>
                  <td className="px-2 py-1.5 font-sans">{predText(x.prediction, lang)}</td>
                  <td className="px-2 py-1.5">{num(x.energy, 4)}</td>
                  <td className="flex items-center gap-1.5 px-2 py-1.5 font-sans">
                    <ClassGlyph c={x.cls} size={15} /> {x.cls === "bound" ? tr(lang, "bound", "مقيّد") : x.cls === "unbound" ? tr(lang, "unbound", "غير مقيّد") : tr(lang, "parabolic", "مكافئ")}
                  </td>
                  <td className="px-2 py-1.5">{num(x.e, 3)}</td>
                  <td className="px-2 py-1.5">{num(x.rMin, 3)}</td>
                  <td className="px-2 py-1.5">{num(x.rMax, 3)}</td>
                  <td className="px-2 py-1.5">{x.periodA ? num(x.periodA, 3) : "—"}</td>
                  <td className="px-2 py-1.5">{x.periodM ? num(x.periodM, 3) : "—"}</td>
                  <td className="px-2 py-1.5">{num(x.drift, 1)}</td>
                  <td className="px-2 py-1.5">
                    <button
                      type="button"
                      onClick={() => setRows((r) => r.filter((y) => y.n !== x.n))}
                      className="no-print rounded px-1.5 text-faint hover:text-danger"
                      aria-label={tr(lang, `Remove run ${x.n}`, `احذف التجربة ${x.n}`)}
                    >
                      <IconTrash size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-faint">
          {tr(
            lang,
            "Your table lives only in this browser tab. Nothing is uploaded; reloading the page clears it. Use CSV or Print to keep a copy.",
            "يبقى جدولك في تبويب المتصفح هذا فقط. لا يُرفع أي شيء، وإعادة تحميل الصفحة تمسحه. استخدم CSV أو الطباعة للاحتفاظ بنسخة.",
          )}
        </p>
      </Stage>

      {/* 6 — Interpret */}
      <Stage n={6} id="stage-interpret" title={tr(lang, "Interpret", "فسّر")}>
        <ul className="space-y-1.5 text-sm text-muted">
          <li>• {tr(lang, "What happens to the sign of ε as f crosses √2?", "ماذا يحدث لإشارة ε عندما تتجاوز f القيمة √2؟")}</li>
          <li>• {tr(lang, "For f < 1, is the start point the closest or the farthest point? And for 1 < f < √2?", "عندما f < 1، هل نقطة البداية أقرب نقطة أم أبعد نقطة؟ وماذا عن 1 < f < √2؟")}</li>
          <li>• {tr(lang, "How does the period change as f grows toward √2? Use your table.", "كيف تتغيّر الدورة مع اقتراب f من √2؟ استخدم جدولك.")}</li>
          <li>• {tr(lang, "Does changing μ or r₀ (with f fixed) change the shape, or only the size and timing?", "هل يغيّر تعديل μ أو r₀ (مع تثبيت f) شكل المدار، أم حجمه وتوقيته فقط؟")}</li>
        </ul>
        <label htmlFor={`${uid}-int`} className="mt-4 block text-sm font-semibold">
          {tr(lang, "My interpretation", "تفسيري")}
        </label>
        <textarea id={`${uid}-int`} rows={4} value={interpret} onChange={(e) => setInterpret(e.target.value)} className="mt-1 field" />
      </Stage>

      {/* 7 — Conclusion */}
      <Stage n={7} id="stage-conclusion" title={tr(lang, "Conclusion", "الاستنتاج")}>
        <p className="text-sm text-muted">
          {tr(lang, "Answer the question using evidence from your table (cite run numbers).", "أجب عن السؤال مستخدمًا أدلة من جدولك (اذكر أرقام التجارب).")}
        </p>
        <textarea
          aria-label={tr(lang, "My conclusion", "استنتاجي")}
          rows={4}
          value={conclusion}
          onChange={(e) => setConclusion(e.target.value)}
          className="mt-2 field"
        />
      </Stage>

      {/* 8 — Limitations */}
      <Stage n={8} id="stage-limits" title={tr(lang, "Limitations", "القيود")}>
        <p className="text-sm text-muted">
          {tr(
            lang,
            "Which limits of this model (listed beside the workspace) matter for your conclusion? What would a real spacecraft or planet experience that this model ignores?",
            "أيّ قيود هذا النموذج (المذكورة بجانب مساحة العمل) تؤثّر في استنتاجك؟ ما الذي قد تتعرّض له مركبة أو كوكب حقيقي ويتجاهله هذا النموذج؟",
          )}
        </p>
        <textarea
          aria-label={tr(lang, "Limitations", "القيود")}
          rows={3}
          value={limits}
          onChange={(e) => setLimits(e.target.value)}
          className="mt-2 field"
        />
      </Stage>

      {/* 9 — Report */}
      <Stage n={9} id="stage-report" title={tr(lang, "Report", "التقرير")}>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-xl text-sm text-muted">
            {tr(
              lang,
              "Your report builds itself live from steps 1–8. Empty answers stay as ruled lines, so you can also print it and finish it by hand.",
              "يُبنى تقريرك تلقائيًا من الخطوات 1–8. تبقى الإجابات الفارغة أسطرًا مسطّرة، فيمكنك أيضًا طباعته وإكماله بخط يدك.",
            )}
          </p>
          <button
            type="button"
            onClick={() => printElement(document.getElementById("mission-report"))}
            className="no-print inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-2.5 font-medium text-accent-ink hover:opacity-90"
          >
            <IconPrint size={17} /> {tr(lang, "Print / save report as PDF", "اطبع / احفظ التقرير PDF")}
          </button>
        </div>
        <div className="-mx-4 bg-bg-2 px-4 py-10 sm:mx-0 sm:px-8">
          <MissionReport
            lang={lang}
            prediction={prediction}
            predictionLabel={predText(prediction, lang)}
            predWhy={predWhy}
            plan={plan}
            interpret={interpret}
            conclusion={conclusion}
            limits={limits}
            rows={rows}
            res={res}
            clsLabel={(c) => clsText(c, lang)}
            predLabel={(p) => predText(p as Prediction, lang)}
          />
        </div>
      </Stage>
    </div>
  );
}
