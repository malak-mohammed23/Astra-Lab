/**
 * ASTRA LAB — M001 Orbit Investigator physics model (v1.0.0)
 *
 * Planar Newtonian two-body problem in the test-particle approximation:
 * a fixed central point mass at the origin with gravitational parameter
 * μ = GM, and a massless test particle obeying  r̈ = −μ r / |r|³.
 *
 * Initial state (blueprint §7.1):
 *   position  r(0) = (r₀, 0)
 *   velocity  v(0) = (0, v₀),  v₀ = f · √(μ / r₀)   (zero radial velocity)
 *
 * Integration: velocity-Verlet (kick–drift–kick leapfrog), fixed timestep.
 * All quantities are dimensionless MODEL UNITS — not real astronomical units.
 *
 * This module has no imports and no UI code so it can be unit-tested in
 * isolation (see tests/orbit.test.ts) and reviewed independently.
 */

export const MODEL_VERSION = "1.0.0";

/** Inputs to one run. */
export interface OrbitParams {
  /** Gravitational parameter μ = GM (model units). Must be > 0. */
  mu: number;
  /** Initial distance r₀ from the central mass (model units). Must be > 0. */
  r0: number;
  /** Speed factor f: v₀ = f · √(μ/r₀). f = 1 is circular, f = √2 is the escape boundary. */
  f: number;
  /** Fixed integration timestep (model time units). */
  dt: number;
  /** Maximum simulated time (model time units). */
  tMax: number;
}

/** Hard limits that keep runs safe and bounded in a browser. */
export const LIMITS = {
  mu: { min: 0.1, max: 10 },
  r0: { min: 0.2, max: 5 },
  f: { min: 0.3, max: 2.0 },
  /** Hard cap on integration steps (runtime cap). */
  maxSteps: 400_000,
  /** Stop as a "collision" when r drops below this fraction of r₀. */
  collisionFraction: 0.02,
  /** Stop as "left region" when r exceeds this multiple of r₀. */
  escapeFraction: 25,
  /** Maximum number of samples kept for plotting. */
  maxSamples: 3000,
} as const;

export type OrbitClass = "bound" | "parabolic" | "unbound";

export type StopReason =
  | "time-limit" // reached tMax
  | "collision" // came too close to the central point mass
  | "left-region" // travelled beyond the plotting region
  | "step-limit"; // hit the runtime cap

export interface Sample {
  t: number;
  x: number;
  y: number;
  r: number;
  /** Specific orbital energy ε = v²/2 − μ/r */
  energy: number;
  /** Specific angular momentum h = x·vy − y·vx (scalar, z-component) */
  h: number;
}

export interface Analytic {
  /** Initial speed v₀ */
  v0: number;
  /** Circular speed √(μ/r₀) */
  vCirc: number;
  /** Escape speed √(2μ/r₀) */
  vEsc: number;
  /** Initial specific energy ε₀ (exact, from the initial state) */
  energy: number;
  /** Initial specific angular momentum h₀ = r₀ v₀ */
  h: number;
  /** Eccentricity. For this tangential start: e = |f² − 1|. */
  e: number;
  classification: OrbitClass;
  /** Semi-major axis (bound only). */
  a: number | null;
  /** Periapsis distance. */
  periapsis: number;
  /** Apoapsis distance (bound only). */
  apoapsis: number | null;
  /** Orbital period T = 2π √(a³/μ) (bound only). */
  period: number | null;
}

export interface Diagnostics {
  steps: number;
  tEnd: number;
  stopReason: StopReason;
  /** Max |ε(t) − ε₀| / |ε_ref|, where ε_ref = μ/r₀ (avoids dividing by ~0 near f = √2). */
  maxRelEnergyDrift: number;
  /** Max |h(t) − h₀| / |h₀| */
  maxRelAngMomDrift: number;
  rMin: number;
  rMax: number;
  /** Period measured from the numerical trajectory (time of first full revolution), if any. */
  measuredPeriod: number | null;
}

export interface OrbitResult {
  params: OrbitParams;
  modelVersion: string;
  analytic: Analytic;
  samples: Sample[];
  diagnostics: Diagnostics;
}

export interface ValidationIssue {
  field: keyof OrbitParams;
  code: "not-finite" | "below-min" | "above-max" | "too-many-steps";
  limit?: number;
}

/** Circular speed √(μ/r). */
export function circularSpeed(mu: number, r: number): number {
  return Math.sqrt(mu / r);
}

/** Period of the circular orbit at r₀ — a natural time scale for the model. */
export function circularPeriod(mu: number, r0: number): number {
  return 2 * Math.PI * Math.sqrt((r0 * r0 * r0) / mu);
}

/** Relative tolerance on ε/ε_ref used to call an orbit "parabolic (boundary)". */
export const PARABOLIC_TOLERANCE = 1e-9;

/** Classify by the sign of the specific orbital energy (energy-based, per blueprint). */
export function classifyEnergy(energy: number, mu: number, r0: number): OrbitClass {
  const ref = mu / r0;
  if (Math.abs(energy) / ref <= PARABOLIC_TOLERANCE) return "parabolic";
  return energy < 0 ? "bound" : "unbound";
}

/** Validate inputs. Returns an empty array when the parameters are usable. */
export function validateParams(p: OrbitParams): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const keys: (keyof OrbitParams)[] = ["mu", "r0", "f", "dt", "tMax"];
  for (const k of keys) {
    if (!Number.isFinite(p[k])) issues.push({ field: k, code: "not-finite" });
  }
  if (issues.length) return issues;

  const ranged: ("mu" | "r0" | "f")[] = ["mu", "r0", "f"];
  for (const k of ranged) {
    if (p[k] < LIMITS[k].min) issues.push({ field: k, code: "below-min", limit: LIMITS[k].min });
    if (p[k] > LIMITS[k].max) issues.push({ field: k, code: "above-max", limit: LIMITS[k].max });
  }
  if (p.dt <= 0) issues.push({ field: "dt", code: "below-min", limit: 0 });
  if (p.tMax <= 0) issues.push({ field: "tMax", code: "below-min", limit: 0 });
  if (p.dt > 0 && p.tMax > 0 && p.tMax / p.dt > LIMITS.maxSteps) {
    issues.push({ field: "dt", code: "too-many-steps", limit: LIMITS.maxSteps });
  }
  return issues;
}

/** Closed-form quantities for the ideal two-body orbit with this tangential start. */
export function analyticOrbit(p: Pick<OrbitParams, "mu" | "r0" | "f">): Analytic {
  const { mu, r0, f } = p;
  const vCirc = circularSpeed(mu, r0);
  const v0 = f * vCirc;
  const energy = 0.5 * v0 * v0 - mu / r0;
  const h = r0 * v0;
  const e = Math.abs(f * f - 1);
  const classification = classifyEnergy(energy, mu, r0);

  // Periapsis from the conic equation: r_p = h² / (μ (1 + e)).
  const periapsis = (h * h) / (mu * (1 + e));

  let a: number | null = null;
  let apoapsis: number | null = null;
  let period: number | null = null;
  if (classification === "bound") {
    a = -mu / (2 * energy); // equivalently r₀ / (2 − f²)
    apoapsis = a * (1 + e);
    period = 2 * Math.PI * Math.sqrt((a * a * a) / mu);
  }

  return {
    v0,
    vCirc,
    vEsc: Math.SQRT2 * vCirc,
    energy,
    h,
    e,
    classification,
    a,
    periapsis,
    apoapsis,
    period,
  };
}

/**
 * Analytic (Keplerian) position at time t for a BOUND orbit with this
 * tangential start. Used to validate the integrator and to draw the ideal
 * conic for comparison. Returns null for non-bound orbits.
 */
export function keplerPosition(
  p: Pick<OrbitParams, "mu" | "r0" | "f">,
  t: number,
): { x: number; y: number } | null {
  const an = analyticOrbit(p);
  if (an.classification !== "bound" || an.a === null || an.period === null) return null;
  const { a, e } = an;
  const n = (2 * Math.PI) / an.period; // mean motion
  const b = a * Math.sqrt(1 - e * e);

  // f ≥ 1: the start point is periapsis.  f < 1: the start point is apoapsis.
  const startsAtApoapsis = p.f < 1;
  const tp = startsAtApoapsis ? t + an.period / 2 : t; // time since periapsis
  const M = wrapAngle(n * tp);
  const E = solveKepler(M, e);

  // Position in the periapsis frame (periapsis on +x, motion counter-clockwise).
  const xp = a * (Math.cos(E) - e);
  const yp = b * Math.sin(E);
  // Rotate by π if periapsis is on −x (apoapsis start).
  return startsAtApoapsis ? { x: -xp, y: -yp } : { x: xp, y: yp };
}

/** Solve Kepler's equation E − e sin E = M by Newton iteration. */
export function solveKepler(M: number, e: number): number {
  let E = e < 0.8 ? M : Math.PI;
  for (let i = 0; i < 60; i++) {
    const fE = E - e * Math.sin(E) - M;
    const dE = fE / (1 - e * Math.cos(E));
    E -= dE;
    if (Math.abs(dE) < 1e-14) break;
  }
  return E;
}

function wrapAngle(x: number): number {
  const twoPi = 2 * Math.PI;
  return ((x % twoPi) + twoPi) % twoPi;
}

/**
 * Integrate one run with velocity-Verlet.
 * Throws if the parameters are invalid — call validateParams() first in UI code.
 */
export function simulateOrbit(p: OrbitParams): OrbitResult {
  const issues = validateParams(p);
  if (issues.length) {
    throw new Error(`Invalid orbit parameters: ${issues.map((i) => `${i.field}:${i.code}`).join(", ")}`);
  }

  const { mu, r0, dt, tMax } = p;
  const analytic = analyticOrbit(p);
  const energyRef = mu / r0;
  const rCollide = LIMITS.collisionFraction * r0;
  const rLeave = LIMITS.escapeFraction * r0;

  const totalSteps = Math.min(Math.ceil(tMax / dt), LIMITS.maxSteps);
  const stride = Math.max(1, Math.ceil(totalSteps / LIMITS.maxSamples));

  let x = r0;
  let y = 0;
  let vx = 0;
  let vy = analytic.v0;
  let t = 0;

  const accel = (px: number, py: number): [number, number] => {
    const r2 = px * px + py * py;
    const r = Math.sqrt(r2);
    const k = -mu / (r2 * r);
    return [k * px, k * py];
  };

  const energyOf = () => 0.5 * (vx * vx + vy * vy) - mu / Math.hypot(x, y);
  const hOf = () => x * vy - y * vx;

  const E0 = analytic.energy;
  const h0 = analytic.h;

  const samples: Sample[] = [];
  const push = () => {
    const r = Math.hypot(x, y);
    samples.push({ t, x, y, r, energy: energyOf(), h: hOf() });
  };
  push();

  let [ax, ay] = accel(x, y);
  let maxDE = 0;
  let maxDH = 0;
  let rMin = r0;
  let rMax = r0;
  let stopReason: StopReason = "time-limit";
  let steps = 0;

  // Period measurement: accumulate the swept polar angle (motion is CCW).
  let prevAngle = 0;
  let sweptAngle = 0;
  let measuredPeriod: number | null = null;

  while (true) {
    if (steps >= totalSteps) {
      stopReason = steps >= LIMITS.maxSteps && t < tMax ? "step-limit" : "time-limit";
      break;
    }

    // Kick (half step) – drift (full step) – kick (half step).
    vx += 0.5 * dt * ax;
    vy += 0.5 * dt * ay;
    x += dt * vx;
    y += dt * vy;
    [ax, ay] = accel(x, y);
    vx += 0.5 * dt * ax;
    vy += 0.5 * dt * ay;
    t += dt;
    steps++;

    const r = Math.hypot(x, y);
    if (r < rMin) rMin = r;
    if (r > rMax) rMax = r;

    const dE = Math.abs(energyOf() - E0) / energyRef;
    const dH = Math.abs(hOf() - h0) / Math.abs(h0);
    if (dE > maxDE) maxDE = dE;
    if (dH > maxDH) maxDH = dH;

    // Polar angle bookkeeping for the measured period.
    const angle = Math.atan2(y, x);
    let dAng = angle - prevAngle;
    if (dAng < -Math.PI) dAng += 2 * Math.PI;
    if (dAng > Math.PI) dAng -= 2 * Math.PI;
    const before = sweptAngle;
    sweptAngle += dAng;
    prevAngle = angle;
    if (measuredPeriod === null && before < 2 * Math.PI && sweptAngle >= 2 * Math.PI) {
      // Linear interpolation inside the step for a sharper crossing time.
      const frac = (2 * Math.PI - before) / (sweptAngle - before);
      measuredPeriod = t - dt + frac * dt;
    }

    if (steps % stride === 0) push();

    if (r < rCollide) {
      stopReason = "collision";
      break;
    }
    if (r > rLeave) {
      stopReason = "left-region";
      break;
    }
  }

  if (samples[samples.length - 1].t !== t) push();

  return {
    params: { ...p },
    modelVersion: MODEL_VERSION,
    analytic,
    samples,
    diagnostics: {
      steps,
      tEnd: t,
      stopReason,
      maxRelEnergyDrift: maxDE,
      maxRelAngMomDrift: maxDH,
      rMin,
      rMax,
      measuredPeriod,
    },
  };
}

/** Recommended defaults: dt = T_circ / 2000, run for 3 circular periods. */
export function defaultParams(overrides: Partial<OrbitParams> = {}): OrbitParams {
  const mu = overrides.mu ?? 1;
  const r0 = overrides.r0 ?? 1;
  const Tc = circularPeriod(mu, r0);
  return {
    mu,
    r0,
    f: overrides.f ?? 1,
    dt: overrides.dt ?? Tc / 2000,
    tMax: overrides.tMax ?? 3 * Tc,
  };
}

/**
 * Recommended fixed timestep: the smaller of T_circ/2000 and 1/50 of the
 * periapsis passage time scale r_p / v_p, so close passages stay resolved.
 */
export function suggestedTimestep(p: Pick<OrbitParams, "mu" | "r0" | "f">): number {
  const Tc = circularPeriod(p.mu, p.r0);
  const an = analyticOrbit(p);
  const vp = an.h / an.periapsis; // speed at periapsis (angular momentum conservation)
  const passage = an.periapsis / vp;
  return Math.min(Tc / 2000, passage / 50);
}

/**
 * Pick a run duration that shows at least ~2 full revolutions for bound orbits
 * (long ellipses have long periods), capped to keep the step count bounded.
 */
export function suggestedDuration(p: Pick<OrbitParams, "mu" | "r0" | "f">): number {
  const Tc = circularPeriod(p.mu, p.r0);
  const an = analyticOrbit(p);
  if (an.period !== null) return Math.min(Math.max(2.05 * an.period, 2 * Tc), 40 * Tc);
  return 8 * Tc; // non-bound: the run ends when it leaves the region
}
