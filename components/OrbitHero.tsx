import { simulateOrbit, defaultParams, suggestedTimestep } from "@/models/orbit/orbit";
import type { Locale } from "@/lib/i18n";

/** Deterministic pseudo-random for the background stars (same on server and client). */
function rand(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

/**
 * Hero "astrolabe" chart. The three orbits are computed by the real
 * Orbit Investigator model at build time (f = 0.75, 1.00, 1.25).
 */
export function OrbitHero({ lang }: { lang: Locale }) {
  const runs = [0.75, 1, 1.25].map((f) => {
    const p = defaultParams({ f });
    return simulateOrbit({ ...p, dt: suggestedTimestep(p) * 4, tMax: 2 * Math.PI * 4 });
  });
  const C = 260;
  const S = 54; // px per model unit
  const path = (i: number) =>
    runs[i].samples
      .filter((_, k) => k % 3 === 0)
      .map((s, k) => `${k ? "L" : "M"}${(C + s.x * S).toFixed(1)},${(C - s.y * S).toFixed(1)}`)
      .join(" ");

  const stars = Array.from({ length: 70 }).map((_, i) => {
    const a = rand(i) * Math.PI * 2;
    const r = 60 + rand(i + 100) * 175;
    return { x: C + r * Math.cos(a), y: C + r * Math.sin(a), s: 0.4 + rand(i + 200) * 1.3, tw: i % 9 === 0 };
  });

  const R = 236;
  const ar = lang === "ar";

  return (
    <figure className="relative mx-auto w-full max-w-[540px]">
      <svg viewBox="0 0 520 520" className="w-full" role="img" aria-labelledby="hero-cap">
        <defs>
          <radialGradient id="hero-star" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#fff6df" />
            <stop offset=".35" stopColor="#f1b55c" />
            <stop offset="1" stopColor="#f1b55c" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="hero-vignette" cx="50%" cy="50%" r="50%">
            <stop offset=".6" stopColor="#0e121b" stopOpacity="0" />
            <stop offset="1" stopColor="#0e121b" stopOpacity=".9" />
          </radialGradient>
        </defs>

        {/* chart disc */}
        <circle cx={C} cy={C} r={R} fill="#0b0e15" stroke="var(--border-strong)" />
        <circle cx={C} cy={C} r={R} fill="url(#hero-vignette)" />

        {/* background stars */}
        {stars.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#ece6d8" opacity={s.tw ? undefined : 0.55} className={s.tw ? "twinkle" : undefined} style={s.tw ? { animationDelay: `${(i % 5) * 0.7}s` } : undefined} />
        ))}

        {/* altitude-style rings & meridians */}
        {[54, 108, 162, 216].map((r) => (
          <circle key={r} cx={C} cy={C} r={r} fill="none" stroke="var(--border)" strokeDasharray={r % 108 === 0 ? "none" : "2 6"} />
        ))}
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i * Math.PI) / 6;
          return <line key={i} x1={C} y1={C} x2={C + R * Math.cos(a)} y2={C + R * Math.sin(a)} stroke="var(--border)" strokeOpacity={i % 3 === 0 ? 1 : 0.45} />;
        })}

        {/* slowly turning graduated outer ring */}
        <g className="spin-slow">
          <circle cx={C} cy={C} r={R + 12} fill="none" stroke="var(--border-strong)" />
          {Array.from({ length: 72 }).map((_, i) => {
            const a = (i * Math.PI) / 36;
            const long = i % 6 === 0;
            const r1 = R + 12 - (long ? 9 : 4);
            return (
              <line
                key={i}
                x1={C + r1 * Math.cos(a)}
                y1={C + r1 * Math.sin(a)}
                x2={C + (R + 12) * Math.cos(a)}
                y2={C + (R + 12) * Math.sin(a)}
                stroke={long ? "var(--muted)" : "var(--faint)"}
                strokeWidth={long ? 1 : 0.6}
              />
            );
          })}
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i * Math.PI) / 6 - Math.PI / 2;
            return (
              <text
                key={i}
                x={C + (R + 2) * Math.cos(a)}
                y={C + (R + 2) * Math.sin(a) + 3}
                textAnchor="middle"
                fontSize="8.5"
                fill="var(--faint)"
                fontFamily="var(--font-mono)"
                transform={`rotate(${i * 30} ${C + (R + 2) * Math.cos(a)} ${C + (R + 2) * Math.sin(a)})`}
              >
                {`${i * 2}h`}
              </text>
            );
          })}
        </g>

        {/* orbits from the real model */}
        <path d={path(2)} fill="none" stroke="var(--accent-2)" strokeWidth="1.2" strokeOpacity=".85" strokeDasharray="5 4" />
        <path d={path(0)} fill="none" stroke="var(--sim)" strokeWidth="1.2" strokeOpacity=".85" />
        <path d={path(1)} fill="none" stroke="var(--text)" strokeWidth="1.4" />

        {/* central star */}
        <circle cx={C} cy={C} r="34" fill="url(#hero-star)" opacity=".55" />
        <circle cx={C} cy={C} r="7" fill="#fff6df" />

        {/* body travelling on the circular orbit (rotation = exact for f = 1) */}
        <g className="spin-slow" style={{ animationDuration: "28s", animationDirection: "reverse" }}>
          {/* invisible guide circle centres the group's box on the star, so it orbits */}
          <circle cx={C} cy={C} r={S + 10} fill="none" stroke="none" />
          <circle cx={C + S} cy={C} r="5" fill="var(--accent)" />
          <circle cx={C + S} cy={C} r="10" fill="none" stroke="var(--accent)" strokeOpacity=".4" />
        </g>

        {/* annotations */}
        <g fontFamily="var(--font-mono)" fontSize="9.5" fill="var(--muted)">
          <line x1={C + S * 0.71} y1={C - S * 0.71} x2={C + 140} y2={C - 150} stroke="var(--faint)" strokeWidth=".7" />
          <text x={C + 143} y={C - 152}>f = 1.00 · {ar ? "دائرة" : "circle"}</text>
          <line x1={C - 30} y1={C + 38} x2={C - 150} y2={C + 120} stroke="var(--faint)" strokeWidth=".7" />
          <text x={C - 210} y={C + 132}>f = 0.75 · {ar ? "قطع ناقص" : "ellipse"}</text>
          <line x1={C + 150} y1={C + 40} x2={C + 160} y2={C + 140} stroke="var(--faint)" strokeWidth=".7" />
          <text x={C + 110} y={C + 152}>f = 1.25 · {ar ? "قطع ناقص" : "ellipse"}</text>
        </g>
      </svg>
      <figcaption id="hero-cap" className="mt-4 text-center font-mono text-[0.7rem] leading-relaxed text-faint">
        {ar
          ? "ثلاثة مدارات حسبها نموذج «محقّق المدارات» فعليًا — مخرجات محاكاة بوحدات النموذج"
          : "Three orbits actually computed by the Orbit Investigator model — simulated output, model units"}
      </figcaption>
    </figure>
  );
}
