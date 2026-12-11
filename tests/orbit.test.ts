/**
 * M001 Orbit Investigator — automated validation suite.
 * Implements the automated parts of the blueprint §7.1 "Validation gate".
 * Run with:  npm test   (Node ≥ 22.18 runs TypeScript directly)
 *
 * Tolerances below are the PROPOSED thresholds. They must be confirmed by an
 * independent physics reviewer before the gate counts as passed (see
 * docs/M001_VALIDATION.md).
 */
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import {
  analyticOrbit,
  circularPeriod,
  defaultParams,
  keplerPosition,
  simulateOrbit,
  suggestedTimestep,
  validateParams,
  LIMITS,
  type OrbitParams,
} from "../models/orbit/orbit.ts";

const TOL = {
  // Relative radius deviation, f = 1, 10 orbits, dt = T/2000. Leapfrog's discrete
  // circular orbit differs from the exact one by O((ω·dt)²) ≈ 1e-5 at this step.
  circularRadius: 2e-5,
  energyDrift: 1e-5, // relative energy drift for the default circular run
  angMom: 1e-10, // leapfrog conserves h to round-off for central forces
  period: 1e-4, // relative period error vs analytic, elliptic cases
  positionVsKepler: 1e-3, // max position error / a after one period, e = 0.44
};

describe("Circular baseline (f = 1)", () => {
  test("radius stays constant over 10 orbits", () => {
    const Tc = circularPeriod(1, 1);
    const res = simulateOrbit({ mu: 1, r0: 1, f: 1, dt: Tc / 2000, tMax: 10 * Tc });
    let maxDev = 0;
    for (const s of res.samples) maxDev = Math.max(maxDev, Math.abs(s.r - 1));
    assert.ok(maxDev < TOL.circularRadius, `max |r − r0| = ${maxDev}`);
    assert.equal(res.diagnostics.stopReason, "time-limit");
  });

  test("holds for other μ and r₀ (circular speed scales as √(μ/r₀))", () => {
    for (const [mu, r0] of [[4, 2], [0.5, 0.5], [9, 3]] as const) {
      const p = defaultParams({ mu, r0, f: 1 });
      const res = simulateOrbit(p);
      let maxDev = 0;
      for (const s of res.samples) maxDev = Math.max(maxDev, Math.abs(s.r - r0) / r0);
      assert.ok(maxDev < TOL.circularRadius, `μ=${mu}, r0=${r0}: rel dev ${maxDev}`);
      assert.ok(Math.abs(res.analytic.v0 - Math.sqrt(mu / r0)) < 1e-12);
    }
  });
});

describe("Escape threshold (f = √2)", () => {
  test("energy is negative below, ~zero at, positive above the boundary", () => {
    for (const [mu, r0] of [[1, 1], [3, 0.7], [0.4, 4]] as const) {
      const below = analyticOrbit({ mu, r0, f: Math.SQRT2 - 1e-3 });
      const at = analyticOrbit({ mu, r0, f: Math.SQRT2 });
      const above = analyticOrbit({ mu, r0, f: Math.SQRT2 + 1e-3 });
      assert.equal(below.classification, "bound");
      assert.ok(below.energy < 0);
      assert.equal(at.classification, "parabolic");
      assert.ok(Math.abs(at.energy) / (mu / r0) < 1e-12);
      assert.equal(above.classification, "unbound");
      assert.ok(above.energy > 0);
    }
  });

  test("numerical runs above √2 leave the region; runs below stay bounded", () => {
    const fast = simulateOrbit(defaultParams({ f: 1.6, tMax: 60 }));
    assert.equal(fast.diagnostics.stopReason, "left-region");
    const slow = simulateOrbit(defaultParams({ f: 1.2 }));
    assert.equal(slow.diagnostics.stopReason, "time-limit");
    assert.ok(slow.diagnostics.rMax < slow.analytic.apoapsis! * 1.001);
  });

  test("eccentricity follows e = |f² − 1|", () => {
    for (const f of [0.5, 0.8, 1, 1.2, 1.3]) {
      const p0 = { mu: 1, r0: 1, f };
      const an = analyticOrbit(p0);
      assert.ok(an.apoapsis! < LIMITS.escapeFraction, "test case must stay inside the plotting region");
      // Run slightly more than one full period so both apsides are sampled.
      const res = simulateOrbit({ ...p0, dt: suggestedTimestep(p0), tMax: 1.05 * an.period! });
      assert.equal(res.diagnostics.stopReason, "time-limit");
      const { rMin, rMax } = res.diagnostics;
      const eNum = (rMax - rMin) / (rMax + rMin);
      assert.ok(Math.abs(eNum - Math.abs(f * f - 1)) < 1e-3, `f=${f}: e_num=${eNum}`);
    }
  });
});

describe("Analytic conic comparison", () => {
  test("measured period matches T = 2π√(a³/μ) for elliptic cases", () => {
    for (const f of [0.7, 0.9, 1.1, 1.25]) {
      const p0 = { mu: 1, r0: 1, f };
      const an = analyticOrbit(p0);
      const p: OrbitParams = { ...p0, dt: suggestedTimestep(p0), tMax: 1.2 * an.period! };
      const res = simulateOrbit(p);
      const T = res.diagnostics.measuredPeriod;
      assert.ok(T !== null, `f=${f}: no full revolution measured`);
      const rel = Math.abs(T! - an.period!) / an.period!;
      assert.ok(rel < TOL.period, `f=${f}: period rel error ${rel}`);
    }
  });

  test("trajectory matches the Kepler solution after one period", () => {
    const p0 = { mu: 1, r0: 1, f: 1.2 }; // e = 0.44
    const an = analyticOrbit(p0);
    const res = simulateOrbit({ ...p0, dt: an.period! / 4000, tMax: an.period! });
    const last = res.samples[res.samples.length - 1];
    const ref = keplerPosition(p0, last.t)!;
    const err = Math.hypot(last.x - ref.x, last.y - ref.y) / an.a!;
    assert.ok(err < TOL.positionVsKepler, `position error / a = ${err}`);
  });

  test("Kepler solution starts at (r₀, 0) for apoapsis and periapsis starts", () => {
    for (const f of [0.6, 1.3]) {
      const pos = keplerPosition({ mu: 1, r0: 1, f }, 0)!;
      assert.ok(Math.abs(pos.x - 1) < 1e-12 && Math.abs(pos.y) < 1e-12, `f=${f}: ${JSON.stringify(pos)}`);
    }
  });
});

describe("Timestep convergence", () => {
  test("position error falls ≈ 4× when dt halves (second-order method)", () => {
    const p0 = { mu: 1, r0: 1, f: 1.2 };
    const an = analyticOrbit(p0);
    const tMax = an.period!;
    const errFor = (dt: number) => {
      const res = simulateOrbit({ ...p0, dt, tMax });
      const last = res.samples[res.samples.length - 1];
      const ref = keplerPosition(p0, last.t)!;
      return Math.hypot(last.x - ref.x, last.y - ref.y);
    };
    // Choose dt values that divide the period exactly, so all runs end at t = T.
    const N = 500;
    const e1 = errFor(tMax / N);
    const e2 = errFor(tMax / (2 * N));
    const e4 = errFor(tMax / (4 * N));
    const r1 = e1 / e2;
    const r2 = e2 / e4;
    assert.ok(r1 > 3 && r1 < 5, `ratio dt→dt/2 = ${r1}`);
    assert.ok(r2 > 3 && r2 < 5, `ratio dt/2→dt/4 = ${r2}`);
  });
});

describe("Conservation diagnostics", () => {
  test("energy drift is small and angular momentum is conserved to round-off", () => {
    const res = simulateOrbit(defaultParams({ f: 1 }));
    assert.ok(res.diagnostics.maxRelEnergyDrift < TOL.energyDrift, `ΔE = ${res.diagnostics.maxRelEnergyDrift}`);
    assert.ok(res.diagnostics.maxRelAngMomDrift < TOL.angMom, `Δh = ${res.diagnostics.maxRelAngMomDrift}`);
  });

  test("suggested timestep keeps eccentric orbits under 1% energy drift", () => {
    for (const f of [0.3, 0.5, 1.35]) {
      const p0 = { mu: 1, r0: 1, f };
      const res = simulateOrbit({ ...p0, dt: suggestedTimestep(p0), tMax: 2 * circularPeriod(1, 1) });
      assert.ok(res.diagnostics.maxRelEnergyDrift < 1e-2, `f=${f}: ΔE = ${res.diagnostics.maxRelEnergyDrift}`);
    }
  });
});

describe("Edge cases", () => {
  test("rejects invalid μ, r₀, f, dt and tMax", () => {
    const ok = defaultParams();
    assert.deepEqual(validateParams(ok), []);
    assert.ok(validateParams({ ...ok, mu: 0 }).some((i) => i.field === "mu"));
    assert.ok(validateParams({ ...ok, r0: -1 }).some((i) => i.field === "r0"));
    assert.ok(validateParams({ ...ok, f: Number.NaN }).some((i) => i.code === "not-finite"));
    assert.ok(validateParams({ ...ok, f: 5 }).some((i) => i.code === "above-max"));
    assert.ok(validateParams({ ...ok, dt: 0 }).some((i) => i.field === "dt"));
    assert.ok(validateParams({ ...ok, tMax: 1e9 }).some((i) => i.code === "too-many-steps"));
    assert.throws(() => simulateOrbit({ ...ok, mu: -1 }));
  });

  test("stops near the central mass instead of passing through the singularity", () => {
    // Below the teaching slider's minimum, but still a valid internal call with a coarse dt.
    const res = simulateOrbit({ mu: 1, r0: 1, f: 0.3, dt: 0.05, tMax: 50 });
    assert.ok(["collision", "time-limit", "left-region"].includes(res.diagnostics.stopReason));
    for (const s of res.samples) assert.ok(Number.isFinite(s.x) && Number.isFinite(s.y));
  });

  test("runtime is capped", () => {
    const res = simulateOrbit({ mu: 1, r0: 1, f: 1, dt: 1e-4, tMax: 1e-4 * LIMITS.maxSteps });
    assert.ok(res.diagnostics.steps <= LIMITS.maxSteps);
    assert.ok(res.samples.length <= LIMITS.maxSamples + 2);
  });
});
