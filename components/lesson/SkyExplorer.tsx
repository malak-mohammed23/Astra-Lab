"use client";

import { useId, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { IconCompass, IconSimulated } from "../icons";

// Engine-independent trig: browsers and Node may differ in the last bits of sin/cos,
// which would cause hydration mismatches in SVG attributes. Round to 1e-9.
const sin = (x: number) => Math.round(Math.sin(x) * 1e9) / 1e9;
const cos = (x: number) => Math.round(Math.cos(x) * 1e9) / 1e9;

/**
 * Sky Position Explorer — a concept diagram for altitude/azimuth.
 * Left: a top-down "horizon disc" (centre = zenith, edge = horizon), azimuth
 * measured clockwise from North. Right: a side view of the altitude angle.
 * It does not compute real sky positions.
 */
const DIRS = [
  { az: 0, en: "North", ar: "الشمال", s: { en: "N", ar: "ش" } },
  { az: 45, en: "North-East", ar: "الشمال الشرقي", s: { en: "NE", ar: "" } },
  { az: 90, en: "East", ar: "الشرق", s: { en: "E", ar: "ق" } },
  { az: 135, en: "South-East", ar: "الجنوب الشرقي", s: { en: "SE", ar: "" } },
  { az: 180, en: "South", ar: "الجنوب", s: { en: "S", ar: "ج" } },
  { az: 225, en: "South-West", ar: "الجنوب الغربي", s: { en: "SW", ar: "" } },
  { az: 270, en: "West", ar: "الغرب", s: { en: "W", ar: "غ" } },
  { az: 315, en: "North-West", ar: "الشمال الغربي", s: { en: "NW", ar: "" } },
];

function nearestDir(az: number) {
  const i = Math.round((((az % 360) + 360) % 360) / 45) % 8;
  return DIRS[i];
}

const PRESETS = [
  { alt: 35, az: 90, en: "Worked example (35°, 90°)", ar: "المثال المحلول (35°، 90°)" },
  { alt: 90, az: 0, en: "Zenith", ar: "سمت الرأس" },
  { alt: 0, az: 180, en: "On the southern horizon", ar: "على الأفق الجنوبي" },
  { alt: -20, az: 270, en: "Below the western horizon", ar: "تحت الأفق الغربي" },
];

export function SkyExplorer({ lang }: { lang: Locale }) {
  const [alt, setAlt] = useState(35);
  const [az, setAz] = useState(90);
  const id = useId();
  const ar = lang === "ar";

  // Top-down horizon disc: r = (90 − alt)/90 · R. North up, East right (as on a sky chart seen from above the observer's map).
  const R = 120;
  const C = 150;
  const visible = alt >= 0;
  const rr = (Math.min(90, 90 - Math.max(alt, 0)) / 90) * R;
  const th = (az * Math.PI) / 180;
  const sx = C + rr * sin(th);
  const sy = C - rr * cos(th);

  // Side view: observer at (40, 150), horizon line, altitude ray.
  const ox = 40;
  const oy = 150;
  const L = 120;
  const a = (alt * Math.PI) / 180;
  const rx = ox + L * cos(a);
  const ry = oy - L * sin(a);
  const arcR = 34;
  const arcEnd = { x: ox + arcR * cos(a), y: oy - arcR * sin(a) };

  const dir = nearestDir(az);
  const dirName = ar ? dir.ar : dir.en;

  const sentence = ar
    ? visible
      ? alt === 90
        ? "الجرم عند سمت الرأس تمامًا (ارتفاع 90°) — فوق الراصد مباشرة، والسمت غير مهم هنا."
        : `يظهر الجرم على ارتفاع ${alt}° فوق الأفق، في اتجاه ${dirName} تقريبًا (السمت ${az}°).`
      : `الجرم تحت الأفق بمقدار ${Math.abs(alt)}° (ارتفاع سالب)، فلا يُرى من هذا المكان في هذا الوقت.`
    : visible
      ? alt === 90
        ? "The object is exactly at the zenith (altitude 90°) — directly overhead, so azimuth no longer matters."
        : `The object appears ${alt}° above the horizon, roughly toward the ${dirName} (azimuth ${az}°).`
      : `The object is ${Math.abs(alt)}° below the horizon (negative altitude), so it is not visible from here at this time.`;

  return (
    <div id="explorer" className="rounded-2xl overflow-hidden scroll-mt-24 border border-line bg-surface/40 p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="flex items-center gap-2.5 font-display text-2xl">
          <span className="text-accent">
            <IconCompass size={22} />
          </span>
          {ar ? "مستكشف المواضع السماوية" : "Sky Position Explorer"}
        </h3>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-sim/40 bg-sim/[0.07] px-2.5 py-1 text-xs font-medium text-sim">
          <IconSimulated size={14} /> {ar ? "مخطط مفاهيمي — لا يحسب مواضع حقيقية" : "Concept diagram — not real sky positions"}
        </span>
      </div>
      <p className="mt-2 text-sm text-muted">
        {ar
          ? "حرّك أداتَي الارتفاع الزاوي والسمت، ولاحظ كيف يتغيّر موضع النجم في المنظرين. اصطلاح السمت: مع عقارب الساعة بدءًا من الشمال."
          : "Move the altitude and azimuth controls and watch the star move in both views. Azimuth convention: clockwise from North."}
      </p>

      <div className="mt-5 grid gap-6 md:grid-cols-2">
        <figure>
          <svg viewBox="0 0 300 300" className="w-full max-w-[340px]" role="img" aria-labelledby={`${id}-top`}>
            <title id={`${id}-top`}>
              {ar
                ? `منظر علوي للأفق: المركز سمت الرأس والحافة الأفق. النجم عند ارتفاع ${alt}° وسمت ${az}°.`
                : `Top view of the horizon: centre is the zenith, edge is the horizon. Star at altitude ${alt}°, azimuth ${az}°.`}
            </title>
            <circle cx={C} cy={C} r={R} fill="var(--bg-2)" stroke="var(--border-strong)" strokeWidth="2" />
            {[30, 60].map((g) => (
              <circle key={g} cx={C} cy={C} r={((90 - g) / 90) * R} fill="none" stroke="var(--border)" strokeDasharray="3 4" />
            ))}
            <line x1={C} y1={C - R} x2={C} y2={C + R} stroke="var(--border)" />
            <line x1={C - R} y1={C} x2={C + R} y2={C} stroke="var(--border)" />
            {DIRS.filter((d) => d.az % 90 === 0).map((d) => {
              const t2 = (d.az * Math.PI) / 180;
              return (
                <text
                  key={d.az}
                  x={C + (R + 16) * sin(t2)}
                  y={C - (R + 16) * cos(t2) + 5}
                  textAnchor="middle"
                  className="fill-[var(--muted)] text-[14px] font-semibold"
                >
                  {ar ? d.s.ar : d.s.en}
                </text>
              );
            })}
            <text x={C + 4} y={C - ((90 - 30) / 90) * R - 3} className="fill-[var(--faint)] text-[10px]">30°</text>
            <text x={C + 4} y={C - ((90 - 60) / 90) * R - 3} className="fill-[var(--faint)] text-[10px]">60°</text>
            <circle cx={C} cy={C} r="3" fill="var(--faint)" />
            {/* azimuth arc from North */}
            {visible && rr > 2 && (
              <line x1={C} y1={C} x2={sx} y2={sy} stroke="var(--chart-1)" strokeWidth="1.5" strokeDasharray="4 3" />
            )}
            {visible ? (
              <g>
                <circle cx={sx} cy={sy} r="11" fill="var(--star)" opacity="0.25" />
                <circle cx={sx} cy={sy} r="6" fill="var(--star)" />
              </g>
            ) : (
              <g>
                <circle
                  cx={C + (R + 2) * sin(th)}
                  cy={C - (R + 2) * cos(th)}
                  r="6"
                  fill="none"
                  stroke="var(--danger)"
                  strokeWidth="2"
                  strokeDasharray="2 2"
                />
              </g>
            )}
          </svg>
          <figcaption className="mt-1 text-xs text-faint">
            {ar ? "منظر علوي: المركز = سمت الرأس، الحافة = الأفق." : "Top view: centre = zenith, edge = horizon."}
          </figcaption>
        </figure>

        <figure>
          <svg viewBox="0 0 220 220" className="w-full max-w-[300px]" role="img" aria-labelledby={`${id}-side`}>
            <title id={`${id}-side`}>
              {ar ? `منظر جانبي لزاوية الارتفاع: ${alt}°.` : `Side view of the altitude angle: ${alt}°.`}
            </title>
            <rect x="0" y={oy} width="220" height="70" fill="var(--surface-2)" opacity="0.6" />
            <line x1="0" y1={oy} x2="220" y2={oy} stroke="var(--success)" strokeWidth="2" />
            <text x="214" y={oy - 6} textAnchor="end" className="fill-[var(--success)] text-[11px]">
              {ar ? "الأفق 0°" : "horizon 0°"}
            </text>
            <line x1={ox} y1={oy} x2={ox} y2="18" stroke="var(--border-strong)" strokeDasharray="3 4" />
            <text x={ox + 6} y="24" className="fill-[var(--faint)] text-[11px]">
              {ar ? "سمت الرأس 90°" : "zenith 90°"}
            </text>
            <line x1={ox} y1={oy} x2={rx} y2={ry} stroke="var(--chart-1)" strokeWidth="2" />
            <path
              d={`M ${ox + arcR} ${oy} A ${arcR} ${arcR} 0 0 ${alt >= 0 ? 0 : 1} ${arcEnd.x} ${arcEnd.y}`}
              fill="none"
              stroke="var(--chart-2)"
              strokeWidth="2"
            />
            <text x={ox + arcR + 8} y={oy - (alt >= 0 ? 10 : -18)} className="fill-[var(--chart-2)] text-[12px] font-semibold">
              {alt}°
            </text>
            <circle cx={rx} cy={ry} r="6" fill={visible ? "var(--star)" : "none"} stroke={visible ? "none" : "var(--danger)"} strokeWidth="2" />
            <circle cx={ox} cy={oy} r="5" fill="var(--text)" />
            <text x={ox} y={oy + 20} textAnchor="middle" className="fill-[var(--muted)] text-[11px]">
              {ar ? "الراصد" : "observer"}
            </text>
          </svg>
          <figcaption className="mt-1 text-xs text-faint">
            {ar ? "منظر جانبي: الزاوية بين الأفق واتجاه النظر." : "Side view: the angle between the horizon and the line of sight."}
          </figcaption>
        </figure>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-alt`} className="flex justify-between text-sm font-semibold">
            <span>{ar ? "الارتفاع الزاوي" : "Altitude"}</span>
            <output htmlFor={`${id}-alt`} className="font-mono text-accent ltr">{alt}°</output>
          </label>
          <input
            id={`${id}-alt`}
            type="range"
            min={-30}
            max={90}
            step={1}
            value={alt}
            onChange={(e) => setAlt(Number(e.target.value))}
            aria-valuetext={`${alt}°`}
          />
          <p className="text-xs text-faint ltr">−30° … 90°</p>
        </div>
        <div>
          <label htmlFor={`${id}-az`} className="flex justify-between text-sm font-semibold">
            <span>{ar ? "السمت" : "Azimuth"}</span>
            <output htmlFor={`${id}-az`} className="font-mono text-accent ltr">{az}°</output>
          </label>
          <input
            id={`${id}-az`}
            type="range"
            min={0}
            max={359}
            step={1}
            value={az}
            onChange={(e) => setAz(Number(e.target.value))}
            aria-valuetext={`${az}° ${dirName}`}
          />
          <p className="text-xs text-faint ltr">0° … 359°</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.en}
            type="button"
            onClick={() => {
              setAlt(p.alt);
              setAz(p.az);
            }}
            className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
              alt === p.alt && az === p.az ? "border-accent bg-accent/10 text-accent" : "border-line-strong hover:border-accent hover:text-accent"
            }`}
          >
            {ar ? p.ar : p.en}
          </button>
        ))}
      </div>

      <p aria-live="polite" className="mt-6 border-s-2 border-accent bg-bg-2 px-5 py-4 font-display text-lg leading-snug text-ink">
        {sentence}
      </p>
    </div>
  );
}
