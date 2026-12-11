"use client";

/**
 * Remotion compositions used across ASTRA LAB (played live with @remotion/player).
 * Every scene reads colours from the page's CSS variables, so they follow
 * light/dark mode. Loops are seamless: all periodic motion divides the
 * composition length.
 */
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { solveKepler } from "@/models/orbit/orbit";
import { LAMBDA_PATH, MARK, STAR_PATH } from "@/components/brand/LogoMark";

const TAU = Math.PI * 2;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Kepler position on an ellipse with focus at origin; phase 0..1 = fraction of the period since periapsis. */
function kepler(a: number, e: number, phase: number) {
  const M = TAU * (((phase % 1) + 1) % 1);
  const E = solveKepler(M, e);
  const b = a * Math.sqrt(1 - e * e);
  return { x: a * (Math.cos(E) - e), y: b * Math.sin(E), r: a * (1 - e * Math.cos(E)) };
}

/** Deterministic pseudo-random. */
const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/* ═════════════════════ Logo reveal ═════════════════════ */
export const LOGO_REVEAL = { durationInFrames: 120, fps: 30, width: 600, height: 200 };

export function LogoReveal() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // 1. the Λ draws itself in one stroke: base → apex → base
  const draw = interpolate(frame, [0, 30], [1, 0], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  // 2. the star drops into the opening on a spring
  const drop = spring({ frame: frame - 26, fps, config: { damping: 11, stiffness: 140, mass: 0.6 } });
  const starY = interpolate(drop, [0, 1], [MARK.apex.y - 6, MARK.star.y]);
  // 3. a single soft "ping" ring when it lands
  const ping = interpolate(frame, [36, 66], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", flexDirection: "row", gap: 26, paddingLeft: 10 }}>
      <svg width={150} height={150} viewBox="0 0 32 32" style={{ overflow: "visible" }}>
        <circle cx={MARK.star.x} cy={MARK.star.y} r={MARK.star.r + ping * 9} fill="none" stroke="var(--star)" strokeWidth={0.6} opacity={(1 - ping) * 0.8} />
        <path
          d={LAMBDA_PATH}
          fill="none"
          stroke="var(--text)"
          strokeWidth={MARK.stroke}
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray="1 1"
          strokeDashoffset={draw}
        />
        <circle cx={MARK.star.x} cy={starY} r={MARK.star.r * Math.min(1, drop * 1.2)} fill="var(--star)" opacity={frame >= 26 ? 1 : 0} />
      </svg>
      <div style={{ display: "flex", alignItems: "baseline", fontFamily: "var(--font-geist), system-ui", fontSize: 96, letterSpacing: "-0.045em", lineHeight: 1 }}>
        {"Astra Lab".split("").map((ch, i) => {
          const s = spring({ frame: frame - 40 - i * 2.5, fps, config: { damping: 18 } });
          return (
            <span
              key={i}
              style={{
                display: "inline-block",
                whiteSpace: "pre",
                opacity: s,
                transform: `translateY(${(1 - s) * 22}px)`,
                color: i >= 6 ? "var(--faint)" : "var(--text)",
                fontWeight: i >= 6 ? 400 : 600,
              }}
            >
              {ch}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
}

/* ═════════════════════ Footer solar system ═════════════════════ */
export const ORBIT_SYSTEM = { durationInFrames: 600, fps: 30, width: 1600, height: 520 };

export function OrbitSystem() {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const phase = frame / durationInFrames;
  const cx = 1180;
  const cy = 300;
  const planets = [
    { a: 150, e: 0.08, rot: -8, per: 1 / 4, r: 7, col: "var(--chart-1)" },
    { a: 300, e: 0.3, rot: -14, per: 1 / 2, r: 11, col: "var(--text)" },
    { a: 520, e: 0.42, rot: -10, per: 1, r: 8, col: "var(--chart-2)" },
  ];
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1600 520" width="100%" height="100%">
        <defs>
          <radialGradient id="os-sun">
            <stop offset="0" stopColor="var(--star)" stopOpacity="1" />
            <stop offset=".25" stopColor="var(--star)" stopOpacity=".5" />
            <stop offset="1" stopColor="var(--star)" stopOpacity="0" />
          </radialGradient>
        </defs>
        {Array.from({ length: 90 }).map((_, i) => {
          const tw = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(TAU * (phase * (1 + (i % 3)) + rnd(i))));
          return <circle key={i} cx={rnd(i + 7) * 1600} cy={rnd(i + 99) * 520} r={0.6 + rnd(i + 3) * 1.4} fill="var(--text)" opacity={tw * 0.6} />;
        })}
        {planets.map((pl, i) => {
          const b = pl.a * Math.sqrt(1 - pl.e * pl.e);
          const ox = -pl.a * pl.e; // ellipse centre relative to focus
          const pos = kepler(pl.a, pl.e, phase / pl.per);
          return (
            <g key={i} transform={`translate(${cx} ${cy}) rotate(${pl.rot})`}>
              <ellipse cx={ox} cy={0} rx={pl.a} ry={b} fill="none" stroke="var(--border-strong)" strokeDasharray={i === 1 ? "none" : "3 7"} />
              {/* trail */}
              {Array.from({ length: 14 }).map((_, k) => {
                const q = kepler(pl.a, pl.e, phase / pl.per - (k + 1) * 0.006);
                return <circle key={k} cx={q.x} cy={q.y} r={pl.r * (1 - k / 16)} fill={pl.col} opacity={0.22 * (1 - k / 14)} />;
              })}
              <circle cx={pos.x} cy={pos.y} r={pl.r} fill={pl.col} />
            </g>
          );
        })}
        <circle cx={cx} cy={cy} r={120} fill="url(#os-sun)" opacity={0.5 + 0.1 * Math.sin(TAU * phase * 4)} />
        <circle cx={cx} cy={cy} r={16} fill="var(--star)" />
      </svg>
    </AbsoluteFill>
  );
}

/* ═════════════════════ Path & mission scenes (400×400) ═════════════════════ */
export const SCENE = { durationInFrames: 240, fps: 30, width: 400, height: 400 };

const mono = { fontFamily: "var(--font-geist-mono), ui-monospace, monospace" };

/** LP01 — a star rising and setting across the local sky dome, with a live altitude readout. */
export function SkyDomeScene() {
  const frame = useCurrentFrame();
  const u = frame / SCENE.durationInFrames; // 0..1 across the sky
  const az = interpolate(u, [0, 1], [70, 290]); // E → S → W
  const alt = 62 * Math.sin(Math.PI * u) - 6; // rises above, sets below the horizon
  const cx = 200;
  const cy = 270;
  const R = 170;
  // projected position on the dome (side view): x by azimuth, y by altitude
  const x = cx - R * Math.cos((az * Math.PI) / 180) * Math.cos((alt * Math.PI) / 180) * -1;
  const sx = interpolate(az, [70, 290], [cx + R * 0.94, cx - R * 0.94]);
  const sy = cy - R * Math.sin((Math.max(alt, -10) * Math.PI) / 180);
  void x;
  const vis = alt >= 0;
  const trail = Array.from({ length: 30 }).map((_, k) => {
    const uu = Math.max(0, u - k * 0.008);
    const a2 = 62 * Math.sin(Math.PI * uu) - 6;
    const az2 = interpolate(uu, [0, 1], [70, 290]);
    return { x: interpolate(az2, [70, 290], [cx + R * 0.94, cx - R * 0.94]), y: cy - R * Math.sin((Math.max(a2, -10) * Math.PI) / 180), k };
  });
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 400 400" width="100%" height="100%">
        <path d={`M${cx - R} ${cy}A${R} ${R} 0 0 1 ${cx + R} ${cy}`} fill="var(--surface-2)" fillOpacity=".5" stroke="var(--border-strong)" />
        {[30, 60].map((g) => (
          <path key={g} d={`M${cx - R * Math.cos((g * Math.PI) / 180)} ${cy - R * Math.sin((g * Math.PI) / 180)}H${cx + R * Math.cos((g * Math.PI) / 180)}`} stroke="var(--border)" strokeDasharray="3 5" />
        ))}
        <line x1={cx} y1={cy} x2={cx} y2={cy - R} stroke="var(--border)" strokeDasharray="3 5" />
        {trail.map((p) => (
          <circle key={p.k} cx={p.x} cy={p.y} r={2.2} fill="var(--chart-1)" opacity={p.y < cy ? 0.5 * (1 - p.k / 30) : 0} />
        ))}
        {vis && <line x1={cx} y1={cy} x2={sx} y2={sy} stroke="var(--chart-1)" strokeWidth="1.5" />}
        {vis && (
          <path
            d={`M${cx + 46 * Math.sign(sx - cx || 1)} ${cy}A46 46 0 0 ${sx > cx ? 0 : 1} ${cx + 46 * Math.cos(Math.atan2(cy - sy, sx - cx))} ${cy - 46 * Math.sin(Math.atan2(cy - sy, sx - cx))}`}
            fill="none"
            stroke="var(--chart-2)"
            strokeWidth="2"
          />
        )}
        <line x1="10" y1={cy} x2="390" y2={cy} stroke="var(--text)" strokeWidth="1.5" />
        <circle cx={sx} cy={sy} r={vis ? 9 : 0} fill="var(--star)" />
        <circle cx={sx} cy={sy} r={vis ? 16 : 0} fill="var(--star)" opacity=".2" />
        <circle cx={cx} cy={cy} r="5" fill="var(--text)" />
      </svg>
    </AbsoluteFill>
  );
}

/** LP02 / M001 — Kepler orbit: the planet speeds up near the star; velocity arrow scales with speed. */
export function OrbitScene() {
  const frame = useCurrentFrame();
  const phase = frame / SCENE.durationInFrames;
  const a = 150;
  const e = 0.55;
  const b = a * Math.sqrt(1 - e * e);
  const fx = 200 + a * e * 0.5 + 30; // focus position in the frame
  const fy = 200;
  const pos = kepler(a, e, phase + 0.5);
  const ahead = kepler(a, e, phase + 0.5 + 0.004);
  const vx = ahead.x - pos.x;
  const vy = ahead.y - pos.y;
  const vlen = Math.hypot(vx, vy);
  const arrow = 8 + vlen * 9;
  const ux = vx / (vlen || 1);
  const uy = vy / (vlen || 1);
  const px = fx + pos.x;
  const py = fy - pos.y;
  const tipX = px + ux * arrow;
  const tipY = py - uy * arrow;
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 400 400" width="100%" height="100%">
        <ellipse cx={fx - a * e} cy={fy} rx={a} ry={b} fill="none" stroke="var(--border-strong)" strokeWidth="1.5" />
        <line x1={fx - a * e - a} y1={fy} x2={fx - a * e + a} y2={fy} stroke="var(--border)" strokeDasharray="3 5" />
        {Array.from({ length: 24 }).map((_, k) => {
          const q = kepler(a, e, phase + 0.5 - (k + 1) * 0.005);
          return <circle key={k} cx={fx + q.x} cy={fy - q.y} r={6 * (1 - k / 26)} fill="var(--chart-1)" opacity={0.35 * (1 - k / 24)} />;
        })}
        <line x1={fx} y1={fy} x2={px} y2={py} stroke="var(--border-strong)" strokeDasharray="2 4" />
        <circle cx={fx} cy={fy} r="34" fill="var(--star)" opacity=".15" />
        <circle cx={fx} cy={fy} r="13" fill="var(--star)" />
        <line x1={px} y1={py} x2={tipX} y2={tipY} stroke="var(--chart-2)" strokeWidth="2.5" strokeLinecap="round" />
        <path
          d={`M${tipX} ${tipY}L${tipX - ux * 9 - uy * 5} ${tipY + uy * 9 - ux * 5}L${tipX - ux * 9 + uy * 5} ${tipY + uy * 9 + ux * 5}Z`}
          fill="var(--chart-2)"
        />
        <circle cx={px} cy={py} r="8" fill="var(--chart-1)" />
      </svg>
    </AbsoluteFill>
  );
}

/** LP03 / M003 — a planet transits its star while the light curve draws a matching dip. */
export function TransitScene() {
  const frame = useCurrentFrame();
  const u = frame / SCENE.durationInFrames;
  const sx = 200;
  const sy = 120;
  const R = 78;
  const pr = 17;
  const px = interpolate(u, [0, 1], [-40, 440]);
  const py = sy + 22;
  const flux = (x: number) => {
    const d = Math.abs(x - sx);
    if (d >= R + pr) return 1;
    if (d <= R - pr) return 1 - (pr * pr) / (R * R);
    const k = (R + pr - d) / (2 * pr);
    return 1 - ((pr * pr) / (R * R)) * k;
  };
  const X0 = 30;
  const X1 = 370;
  const Y0 = 300;
  const pts = Array.from({ length: 120 }).map((_, i) => {
    const uu = (i / 119) * u;
    const xx = interpolate(uu, [0, 1], [-40, 440]);
    const noise = (rnd(i) - 0.5) * 0.006;
    // Normalise the dip (depth = (Rp/R)²) to 60 px so it reads clearly; shape is unchanged.
    return { x: X0 + (X1 - X0) * (i / 119) * u, y: Y0 - 20 + ((1 - flux(xx)) / ((pr * pr) / (R * R))) * 60 + noise * 500 };
  });
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 400 400" width="100%" height="100%">
        <defs>
          <radialGradient id="tr-star">
            <stop offset="0" stopColor="var(--star)" />
            <stop offset=".85" stopColor="var(--star)" stopOpacity=".85" />
            <stop offset="1" stopColor="var(--star)" stopOpacity=".55" />
          </radialGradient>
        </defs>
        <circle cx={sx} cy={sy} r={R + 26} fill="var(--star)" opacity=".1" />
        <circle cx={sx} cy={sy} r={R} fill="url(#tr-star)" />
        <circle cx={px} cy={py} r={pr} fill="var(--text)" stroke="var(--bg)" strokeWidth="2" />
        <line x1={X0} y1={Y0 + 50} x2={X1} y2={Y0 + 50} stroke="var(--border-strong)" />
        <line x1={X0} y1={230} x2={X0} y2={Y0 + 50} stroke="var(--border-strong)" />
        <line x1={X0} y1={Y0 - 20} x2={X1} y2={Y0 - 20} stroke="var(--border)" strokeDasharray="3 5" />
        {pts.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="2" fill="var(--chart-1)" opacity=".85" />
        ))}
      </svg>
    </AbsoluteFill>
  );
}

/** M002 — an illustrative H–R pattern assembling (decorative, not real stars). */
export function HRScene() {
  const frame = useCurrentFrame();
  const appear = (i: number) => interpolate(frame, [i * 1.2, i * 1.2 + 14], [0, 1], clamp) * interpolate(frame, [200, 236], [1, 0], clamp);
  const pts = Array.from({ length: 70 }).map((_, i) => {
    const t = rnd(i + 5);
    return { x: 60 + t * 280 + (rnd(i + 50) - 0.5) * 30, y: 70 + t * 250 + (rnd(i + 90) - 0.5) * 34, r: 2 + (1 - t) * 4 };
  });
  const giants = [
    [270, 90],
    [300, 110],
    [250, 120],
    [320, 80],
  ];
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 400 400" width="100%" height="100%">
        <line x1="40" y1="40" x2="40" y2="350" stroke="var(--border-strong)" />
        <line x1="40" y1="350" x2="370" y2="350" stroke="var(--border-strong)" />
        {pts.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={p.r} fill="var(--chart-1)" opacity={0.75 * appear(i)} />
        ))}
        {giants.map(([x, y], i) => (
          <circle key={`g${i}`} cx={x} cy={y} r={9} fill="var(--chart-2)" opacity={appear(70 + i * 3)} />
        ))}
      </svg>
    </AbsoluteFill>
  );
}

/* ═════════════════════ Animated step icons (120×120) ═════════════════════ */
export const ICON = { durationInFrames: 120, fps: 30, width: 120, height: 120 };
const stroke = { fill: "none", stroke: "var(--text)", strokeWidth: 3.2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export function IconLearn() {
  const frame = useCurrentFrame();
  const flip = Math.cos((TAU * frame) / ICON.durationInFrames); // page turning back and forth
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 120 120">
        <path d="M60 36C52 30 40 28 22 28v58c18 0 30 2 38 8 8-6 20-8 38-8V28c-18 0-30 2-38 8Z" {...stroke} />
        <path d="M60 36v58" {...stroke} />
        <g transform={`translate(60 0) scale(${flip} 1) translate(-60 0)`}>
          <path d="M60 36c7-5 17-7 32-7v52c-15 0-25 2-32 7" fill="var(--surface-2)" stroke="var(--chart-1)" strokeWidth={3} strokeLinejoin="round" />
        </g>
      </svg>
    </AbsoluteFill>
  );
}

export function IconExplore() {
  const frame = useCurrentFrame();
  const tilt = -6 * Math.sin((TAU * frame) / ICON.durationInFrames);
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 120 120">
        {[
          [92, 22, 0],
          [104, 44, 0.33],
          [78, 12, 0.66],
        ].map(([x, y, o], i) => (
          <path key={i} d={STAR_PATH(x, y, 6)} fill="var(--star)" opacity={0.3 + 0.7 * (0.5 + 0.5 * Math.sin(TAU * (frame / ICON.durationInFrames + o)))} />
        ))}
        <g transform={`rotate(${tilt} 52 70)`}>
          <path d="M20 66l52-28 8 15-52 28z" {...stroke} />
          <path d="M72 38l12-6 8 15-12 6" {...stroke} />
        </g>
        <path d="M50 78l-12 30M54 76l12 32" {...stroke} />
      </svg>
    </AbsoluteFill>
  );
}

export function IconInvestigate() {
  const frame = useCurrentFrame();
  const u = frame / ICON.durationInFrames;
  const lock = interpolate(u, [0.15, 0.45, 0.8, 1], [1, 0, 0, 1], clamp);
  const r = 18 + lock * 16;
  const spin = u * 360;
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 120 120">
        <g transform={`rotate(${spin} 60 60)`}>
          <circle cx="60" cy="60" r={r + 14} {...stroke} strokeDasharray="10 14" />
        </g>
        <circle cx="60" cy="60" r={r} {...stroke} stroke={lock < 0.05 ? "var(--chart-1)" : "var(--text)"} />
        {[0, 90, 180, 270].map((d) => (
          <line
            key={d}
            x1={60 + Math.cos((d * Math.PI) / 180) * (r + 4)}
            y1={60 + Math.sin((d * Math.PI) / 180) * (r + 4)}
            x2={60 + Math.cos((d * Math.PI) / 180) * (r + 12)}
            y2={60 + Math.sin((d * Math.PI) / 180) * (r + 12)}
            {...stroke}
          />
        ))}
        <circle cx="60" cy="60" r="5" fill="var(--star)" />
      </svg>
    </AbsoluteFill>
  );
}

export function IconExplain() {
  const frame = useCurrentFrame();
  const u = frame / ICON.durationInFrames;
  const write = interpolate(u, [0.05, 0.55], [1, 0], clamp);
  const check = interpolate(u, [0.55, 0.7], [1, 0], clamp);
  const fade = interpolate(u, [0.88, 1], [1, 0], clamp);
  const penX = interpolate(u, [0.05, 0.55], [22, 82], clamp);
  return (
    <AbsoluteFill style={{ opacity: fade }}>
      <svg viewBox="0 0 120 120">
        <path d="M22 50h60M22 68h44" {...stroke} stroke="var(--border-strong)" />
        <path d="M22 86c8-8 14 6 22-2s12 6 20-2 12 4 18-2" {...stroke} pathLength={1} strokeDasharray="1 1" strokeDashoffset={write} />
        <path d="M84 30l8 8 16-18" {...stroke} stroke="var(--success)" pathLength={1} strokeDasharray="1 1" strokeDashoffset={check} />
        <g transform={`translate(${penX - 22} ${-Math.abs(Math.sin(u * 40)) * 3})`}>
          <path d="M22 86l-2 10 10-2 30-30-8-8z" {...stroke} strokeWidth={2.6} />
        </g>
      </svg>
    </AbsoluteFill>
  );
}
