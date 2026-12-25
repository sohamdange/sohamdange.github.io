/**
 * The tapping-mode AFM model from the project's MATLAB, shared by the figures
 * that draw it so their constants cannot drift apart.
 *
 * Tip force, both branches as implemented in the source:
 *
 *   d > a0:   F = -H·R / (6 d²)                    (van der Waals)
 *   d ≤ a0:   F = K (a0 - d)^{3/2} - H·R / (6 a0²) (contact, DMT form)
 */

// Every constant below is read straight from the MATLAB parameter block.
const HAMAKER = 6e-20 // J
const TIP_RADIUS = 20e-9 // m
export const INTERMOLECULAR = 1.62868e-10 // a0, m
const E_TIP = 130e9 // Pa
const E_SURFACE = 70e9 // Pa
const POISSON = 0.3
const SURFACE_ENERGY = 0.03 // J/m²

const E_EFFECTIVE =
  1 / ((1 - POISSON ** 2) / E_TIP + (1 - POISSON ** 2) / E_SURFACE)

const CONTACT_STIFFNESS =
  ((4 / 3) * (E_EFFECTIVE * Math.sqrt(TIP_RADIUS))) / (1 - SURFACE_ENERGY ** 2)

/** Adhesion at the moment of contact, the minimum of the curve. */
export const ADHESION = (-HAMAKER * TIP_RADIUS) / (6 * INTERMOLECULAR ** 2)

/** Tip–surface force in newtons for a gap of d metres. */
export function tipForce(gap: number): number {
  if (gap > INTERMOLECULAR) {
    return (-HAMAKER * TIP_RADIUS) / (6 * gap * gap)
  }
  return CONTACT_STIFFNESS * Math.pow(INTERMOLECULAR - gap, 1.5) + ADHESION
}

// Cantilever, from the write-up.
const SPRING = 41.6 // N/m
const QUALITY = 300
const FREE_AMPLITUDE = 20e-9 // A0, m

/** A0 in nanometres: the length every non-dimensional position is scaled by. */
export const FREE_AMPLITUDE_NM = 20

// Drive frequency over resonance. The write-up only says "just below
// resonance"; this value is inferred from its analytical free amplitude,
// 0.9986, rather than read from the source.
const DETUNING = 0.99991

// Fixed-step RK4. Amplitudes agree to three decimals with a step eight times
// smaller, and 4000 time units is the run length the write-up uses.
const STEP = 0.04
const DURATION = 4000
const ORBIT_POINTS = 72

export interface Orbit {
  /** Steady-state peak displacement, as a fraction of A0. */
  amplitude: number
  /** One drive cycle of [position, velocity], both non-dimensional. */
  points: [number, number][]
}

/** Solves the full model at one tip–surface separation, given in units of A0. */
export function solveOrbit(separation: number): Orbit {
  const acceleration = (t: number, x: number, v: number) =>
    Math.cos(DETUNING * t) / QUALITY +
    tipForce((separation + x) * FREE_AMPLITUDE) / (SPRING * FREE_AMPLITUDE) -
    v / QUALITY -
    x

  const steps = Math.round(DURATION / STEP)
  const cycle = Math.ceil((2 * Math.PI) / DETUNING / STEP)
  const stride = cycle / ORBIT_POINTS

  let x = 0
  let v = 0
  let amplitude = 0
  const points: [number, number][] = []

  for (let i = 0; i < steps; i++) {
    const t = i * STEP
    const half = STEP / 2

    const a1 = acceleration(t, x, v)
    const v2 = v + half * a1
    const a2 = acceleration(t + half, x + half * v, v2)
    const v3 = v + half * a2
    const a3 = acceleration(t + half, x + half * v2, v3)
    const v4 = v + STEP * a3
    const a4 = acceleration(t + STEP, x + STEP * v3, v4)

    x += (STEP / 6) * (v + 2 * v2 + 2 * v3 + v4)
    v += (STEP / 6) * (a1 + 2 * a2 + 2 * a3 + a4)

    const intoCycle = i - (steps - cycle)
    if (intoCycle >= 0) {
      amplitude = Math.max(amplitude, x)
      if (intoCycle >= points.length * stride) points.push([x, v])
    }
  }

  return { amplitude, points }
}
