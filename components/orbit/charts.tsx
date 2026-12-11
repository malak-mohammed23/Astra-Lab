"use client";

import { useId } from "react";
import type { OrbitResult } from "@/models/orbit/orbit";
import { num, type Locale } from "@/lib/i18n";

const COL = {
  grid: "var(--border)",
  axis: "var(--faint)",
  text: "var(--muted)",
  path: "var(--chart-1)",
  kepler: "var(--chart-2)",
  body: "var(--text)",
  sun: "var(--star)",
  start: "var(--text)",
};

/** Analytic conic r(ν) = p / (1 + e cos(ν − ν₀)) for the same initial state. */
function conicPoints(res: OrbitResult, extent: number): [number, number][] {
  const { mu, f } = res.params;
  const { h, e } = res.analytic;
  const p = (h * h) / mu;
  const nu0 = f < 1 ? Math.PI : 0;
  const pts: [number, number][] = [];
  for (let i = 0; i <= 720; i++) {
    const nu = -Math.PI + (i / 720) * 2 * Math.PI;
    const den = 1 + e * Math.cos(nu - nu0);
    if (den <= 1e-3) continue;
    const r = p / den;
    if (r > extent * 1.6) continue;
    pts.push([r * Math.cos(nu), r * Math.sin(nu)]);
  }
  return pts;
}

export function TrajectoryPlot({
  res,
  upto,
  showConic,
  lang,
}: {
  res: OrbitResult;
  upto: number;
  showConic: boolean;
  lang: Locale;
}) {
  const id = useId();
  const ar = lang === "ar";
  const r0 = res.params.r0;
  let ext = 1.25 * r0;
  for (const s of res.samples) ext = Math.max(ext, Math.abs(s.x) * 1.08, Math.abs(s.y) * 1.08);
  ext = Math.min(ext, 26 * r0);

  const W = 480;
  const pad = 30;
  const sc = (W / 2 - pad) / ext;
  const X = (x: number) => W / 2 + x * sc;
  const Y = (y: number) => W / 2 - y * sc;

  const n = Math.max(1, Math.min(upto, res.samples.length));
  const shown = res.samples.slice(0, n);
  const d = shown.map((s, i) => `${i ? "L" : "M"}${X(s.x).toFixed(1)},${Y(s.y).toFixed(1)}`).join("");
  const cur = shown[shown.length - 1];

  const conic = showConic ? conicPoints(res, ext) : [];
  // Break the conic where consecutive points jump (hyperbola branches), keep it as one path for ellipses.
  let cd = "";
  for (let i = 0; i < conic.length; i++) {
    const [x, y] = conic[i];
    const jump = i > 0 && Math.hypot(x - conic[i - 1][0], y - conic[i - 1][1]) > ext * 0.5;
    cd += `${i === 0 || jump ? "M" : "L"}${X(x).toFixed(1)},${Y(y).toFixed(1)}`;
  }

  // Grid step: a "nice" number of model units.
  const raw = ext / 3;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 5, 10].map((k) => k * mag).find((v) => v >= raw) ?? raw;
  const ticks: number[] = [];
  for (let v = step; v < ext; v += step) ticks.push(v);

  const desc = ar
    ? `مسار الجسم في المستوى. البداية عند (${num(r0)}, 0). أقرب مسافة ${num(res.diagnostics.rMin, 3)} وأبعد مسافة ${num(res.diagnostics.rMax, 3)} بوحدات النموذج.`
    : `Path of the body in the plane. Starts at (${num(r0)}, 0). Closest distance ${num(res.diagnostics.rMin, 3)}, farthest ${num(res.diagnostics.rMax, 3)} model units.`;

  return (
    <figure dir="ltr" className="w-full">
      <svg viewBox={`0 0 ${W} ${W}`} className="w-full rounded-[var(--radius)] border border-line bg-bg-2" role="img" aria-labelledby={`${id}-t ${id}-d`}>
        <title id={`${id}-t`}>{ar ? "المسار ثنائي الأبعاد" : "2D trajectory"}</title>
        <desc id={`${id}-d`}>{desc}</desc>
        {ticks.map((v) => (
          <g key={v}>
            <circle cx={X(0)} cy={Y(0)} r={v * sc} fill="none" stroke={COL.grid} strokeDasharray="2 5" />
            <text x={X(v) + 3} y={Y(0) - 4} fill={COL.axis} fontSize="10">
              {num(v, v < 1 ? 2 : 1)}
            </text>
          </g>
        ))}
        <line x1={pad / 2} y1={Y(0)} x2={W - pad / 2} y2={Y(0)} stroke={COL.grid} />
        <line x1={X(0)} y1={pad / 2} x2={X(0)} y2={W - pad / 2} stroke={COL.grid} />
        <text x={W - pad / 2} y={Y(0) + 14} fill={COL.axis} fontSize="11" textAnchor="end">
          x
        </text>
        <text x={X(0) + 6} y={pad / 2 + 8} fill={COL.axis} fontSize="11">
          y
        </text>
        {showConic && cd && <path d={cd} fill="none" stroke={COL.kepler} strokeWidth="1.5" strokeDasharray="6 5" opacity="0.85" />}
        <path d={d} fill="none" stroke={COL.path} strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx={X(0)} cy={Y(0)} r={9} fill={COL.sun} />
        <circle cx={X(r0)} cy={Y(0)} r={4} fill="none" stroke={COL.start} strokeWidth="2" />
        {cur && <circle cx={X(cur.x)} cy={Y(cur.y)} r={5.5} fill={COL.body} stroke={COL.path} strokeWidth="2" />}
        <text x={10} y={W - 10} fill={COL.axis} fontSize="11">
          {ar ? "وحدات النموذج" : "model units"} · {ar ? "مخرجات محاكاة" : "simulated"}
        </text>
      </svg>
      <figcaption dir={ar ? "rtl" : "ltr"} className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
        <span>
          <span aria-hidden="true" className="me-1 inline-block h-0.5 w-5 align-middle" style={{ background: COL.path }} />
          {ar ? "المسار العددي (Velocity-Verlet)" : "Numerical path (velocity-Verlet)"}
        </span>
        {showConic && (
          <span>
            <span aria-hidden="true" className="me-1 inline-block w-5 border-t-2 border-dashed align-middle" style={{ borderColor: COL.kepler }} />
            {ar ? "المدار التحليلي (مقطع مخروطي)" : "Analytic orbit (conic)"}
          </span>
        )}
        <span>
          <span aria-hidden="true" className="me-1 inline-block h-2.5 w-2.5 rounded-full border-2 align-middle" style={{ borderColor: COL.start }} />
          {ar ? "نقطة البداية" : "Start point"}
        </span>
        <span>
          <span aria-hidden="true" className="me-1 inline-block h-2.5 w-2.5 rounded-full align-middle" style={{ background: COL.sun }} />
          {ar ? "الكتلة المركزية (ثابتة)" : "Central mass (fixed)"}
        </span>
      </figcaption>
    </figure>
  );
}

export function LineChart({
  xs,
  ys,
  upto,
  xLabel,
  yLabel,
  title,
  summary,
  refY,
  refLabel,
}: {
  xs: number[];
  ys: number[];
  upto: number;
  xLabel: string;
  yLabel: string;
  title: string;
  summary: string;
  refY?: number;
  refLabel?: string;
}) {
  const id = useId();
  const W = 520;
  const H = 220;
  const m = { l: 52, r: 14, t: 14, b: 40 };
  const xMax = xs[xs.length - 1] || 1;
  let yMin = Math.min(...ys, refY ?? Infinity);
  let yMax = Math.max(...ys, refY ?? -Infinity);
  if (yMax - yMin < 1e-9) {
    yMin -= 0.5;
    yMax += 0.5;
  }
  const padY = (yMax - yMin) * 0.08;
  yMin -= padY;
  yMax += padY;
  const X = (x: number) => m.l + (x / xMax) * (W - m.l - m.r);
  const Y = (y: number) => H - m.b - ((y - yMin) / (yMax - yMin)) * (H - m.t - m.b);
  const n = Math.max(1, Math.min(upto, xs.length));
  let d = "";
  for (let i = 0; i < n; i++) d += `${i ? "L" : "M"}${X(xs[i]).toFixed(1)},${Y(ys[i]).toFixed(1)}`;
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((k) => yMin + k * (yMax - yMin));
  const xTicks = [0, 0.25, 0.5, 0.75, 1].map((k) => k * xMax);

  return (
    <figure dir="ltr" className="w-full">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-[var(--radius)] border border-line bg-bg-2" role="img" aria-labelledby={`${id}-t ${id}-d`}>
        <title id={`${id}-t`}>{title}</title>
        <desc id={`${id}-d`}>{summary}</desc>
        {yTicks.map((v, i) => (
          <g key={i}>
            <line x1={m.l} x2={W - m.r} y1={Y(v)} y2={Y(v)} stroke={COL.grid} strokeDasharray="2 5" />
            <text x={m.l - 6} y={Y(v) + 3} fill={COL.axis} fontSize="10" textAnchor="end">
              {num(v, 2)}
            </text>
          </g>
        ))}
        {xTicks.map((v, i) => (
          <text key={i} x={X(v)} y={H - m.b + 14} fill={COL.axis} fontSize="10" textAnchor="middle">
            {num(v, 1)}
          </text>
        ))}
        <line x1={m.l} x2={m.l} y1={m.t} y2={H - m.b} stroke={COL.axis} />
        <line x1={m.l} x2={W - m.r} y1={H - m.b} y2={H - m.b} stroke={COL.axis} />
        {refY !== undefined && (
          <g>
            <line x1={m.l} x2={W - m.r} y1={Y(refY)} y2={Y(refY)} stroke={COL.kepler} strokeDasharray="6 5" />
            {refLabel && (
              <text x={W - m.r - 4} y={Y(refY) - 4} fill={COL.kepler} fontSize="10" textAnchor="end">
                {refLabel}
              </text>
            )}
          </g>
        )}
        <path d={d} fill="none" stroke={COL.path} strokeWidth="2" />
        <text x={(m.l + W - m.r) / 2} y={H - 6} fill={COL.text} fontSize="11" textAnchor="middle">
          {xLabel}
        </text>
        <text x={12} y={(m.t + H - m.b) / 2} fill={COL.text} fontSize="11" textAnchor="middle" transform={`rotate(-90 12 ${(m.t + H - m.b) / 2})`}>
          {yLabel}
        </text>
      </svg>
    </figure>
  );
}
