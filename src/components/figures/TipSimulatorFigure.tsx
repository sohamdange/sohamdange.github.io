import Figure from './Figure'
import TipSimulator, { type SimulatorFrame } from './TipSimulator'
import { FREE_AMPLITUDE_NM, solveOrbit } from '@/lib/afm'

/**
 * The separation sweep from the write-up, as something the reader can drive.
 *
 * Every position of the slider is solved here, at build time, and handed to
 * the client as finished numbers. The browser only picks one, so dragging is
 * instant on a phone and the server and client markup cannot disagree.
 */

// 8 to 24 nm is zc* = 0.4 to 1.2, the range swept in the project.
const GAP_MIN_NM = 8
const GAP_MAX_NM = 24

const frames: SimulatorFrame[] = Array.from(
  { length: GAP_MAX_NM - GAP_MIN_NM + 1 },
  (_, i) => {
    const gapNm = GAP_MIN_NM + i
    const separation = gapNm / FREE_AMPLITUDE_NM
    const { amplitude, points } = solveOrbit(separation)
    return {
      gapNm,
      separation,
      amplitude: Number(amplitude.toFixed(3)),
      points: points.map(([x, v]) => `${x.toFixed(3)},${(-v).toFixed(3)}`).join(' '),
    }
  }
)

export default function TipSimulatorFigure() {
  return (
    <Figure
      eyebrow="Steady-state orbit of the tip · drag to change the separation"
      caption={
        <>
          Position runs across and velocity runs up, both as a fraction of free swing. The
          dashed circle is the tip swinging with nothing near it. Below 20&nbsp;nm, which is
          z<sub>c</sub>* = 1, the surface cuts the swing short and the amplitude follows the
          separation almost one for one. Above it the orbit stops changing. This is the full
          model re-solved for this page with a fixed-step fourth-order Runge–Kutta method, not
          the original MATLAB output.
        </>
      }
    >
      <TipSimulator frames={frames} initialGapNm={14} />
    </Figure>
  )
}
