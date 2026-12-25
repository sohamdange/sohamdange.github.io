import Figure from './Figure'

/**
 * Run time of the same cell over the same cycle on four cell models.
 *
 * Bars on a linear axis from zero: the point is how much longer each step
 * up in detail takes, and bar length carries that ratio directly.
 *
 * Values are the ones published in the "Battery models, explained" video on
 * the product site. The add-on's Thevenin engine was not part of that
 * comparison, so it is absent here.
 */

const runs = [
  { name: 'RC', detail: 'circuit', seconds: 0.7 },
  { name: 'SPM', detail: 'one particle', seconds: 6.3 },
  { name: 'SPMe', detail: '+ electrolyte', seconds: 10.5 },
  { name: 'DFN', detail: 'full model', seconds: 22.9 },
]

const MAX_SECONDS = Math.max(...runs.map((run) => run.seconds))

/** The drawing alone, without eyebrow or caption. The home page uses it too. */
export function EngineCostDrawing() {
  return (
    <div className="space-y-4">
      {runs.map((run) => (
        <div
          key={run.name}
          className="grid grid-cols-[6rem_1fr_3rem] sm:grid-cols-[9rem_1fr_3.5rem] gap-x-3 sm:gap-x-4 items-center"
        >
          <span className="font-mono text-[0.6875rem] sm:text-xs text-brand-text">
            {run.name}
            <span className="block sm:inline sm:ml-2 text-brand-muted">{run.detail}</span>
          </span>
          <span className="block h-3 border-l border-brand-border" aria-hidden="true">
            <span
              className="block h-full bg-brand-accent"
              style={{ width: `${(run.seconds / MAX_SECONDS) * 100}%` }}
            />
          </span>
          <span className="font-mono text-[0.6875rem] sm:text-xs text-brand-muted tabular-nums text-right">
            {run.seconds.toFixed(1)} s
          </span>
        </div>
      ))}
    </div>
  )
}

export default function EngineCostFigure() {
  return (
    <Figure
      eyebrow="Run time by cell model · one cell, one cycle, seconds"
      caption={
        <>
          The same cell on the same cycle. Each step up in detail takes longer, so the model can
          be picked to fit the question.
        </>
      }
    >
      <EngineCostDrawing />
    </Figure>
  )
}
