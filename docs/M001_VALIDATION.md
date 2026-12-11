# M001 Orbit Investigator — Validation Record

Model: `models/orbit/orbit.ts` · version **1.0.0**
Tests: `tests/orbit.test.ts` · run with `npm test`

## Model summary

- Planar Newtonian two-body problem, test-particle approximation (central mass fixed at origin).
- Equation of motion: `r̈ = −μ r / |r|³`.
- Initial state: `r(0) = (r₀, 0)`, `v(0) = (0, f·√(μ/r₀))` (zero radial velocity).
- Integrator: velocity-Verlet (kick–drift–kick leapfrog), fixed timestep.
- Default timestep: `min(T_circ / 2000, (r_p / v_p) / 50)` so close periapsis passes stay resolved.
- Classification: by the sign of the exact initial specific energy `ε = v₀²/2 − μ/r₀`
  (|ε|/(μ/r₀) ≤ 1e−9 → parabolic boundary).
- Stop conditions: run duration, `r < 0.02 r₀` (collision), `r > 25 r₀` (left region), 400 000-step cap.
- Input bounds: μ ∈ [0.1, 10], r₀ ∈ [0.2, 5], f ∈ [0.3, 2.0].

## Validation gate (blueprint §7.1)

| Test | What the automated test checks | Proposed threshold | Automated result |
|---|---|---|---|
| Circular baseline | f = 1, 10 orbits, dt = T/2000: max \|r − r₀\|/r₀; also μ, r₀ ∈ {(4,2), (0.5,0.5), (9,3)} | < 2×10⁻⁵ | Pass |
| Escape threshold | ε < 0 just below √2, \|ε\| ≈ 0 at √2, ε > 0 just above, for 3 (μ, r₀) pairs; f = 1.6 run leaves the region, f = 1.2 stays inside its apoapsis | sign / 1e−12 | Pass |
| Eccentricity | (r_max − r_min)/(r_max + r_min) vs \|f² − 1\| for f ∈ {0.5, 0.8, 1, 1.2, 1.3} | < 10⁻³ | Pass |
| Analytic period | measured first-revolution period vs 2π√(a³/μ), f ∈ {0.7, 0.9, 1.1, 1.25} | relative < 10⁻⁴ | Pass |
| Analytic trajectory | position after one period vs Kepler-equation solution, f = 1.2 (e = 0.44) | error/a < 10⁻³ | Pass |
| Timestep convergence | position error at dt, dt/2, dt/4 (f = 1.2, one period) | error ratio ∈ (3, 5) — second order | Pass |
| Conservation | default circular run: energy drift; angular momentum drift | < 10⁻⁵; < 10⁻¹⁰ | Pass |
| Conservation (eccentric) | suggested dt, f ∈ {0.3, 0.5, 1.35}, 2 T_circ | energy drift < 10⁻² | Pass |
| Edge cases | invalid μ, r₀, f, dt, tMax rejected; non-finite values rejected; no NaN near the centre; runtime cap respected | — | Pass |
| **Independent review** | A second physics-capable reviewer inspects equations, units, implementation and tests | — | **Not done** |

All automated tests last run on 2026-12-09: **14 / 14 passing** (Node 26).

## Status

The automated part of the gate passes. **The thresholds above are proposals** and must be
approved by the independent reviewer. Until that review is signed off, the site labels the tool
"Working model — review pending" and does not call it a validated scientific simulation.

### Reviewer sign-off

| Reviewer | Date | Decision | Notes |
|---|---|---|---|
| | | | |
