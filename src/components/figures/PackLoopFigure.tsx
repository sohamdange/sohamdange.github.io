import Figure from './Figure'

/**
 * What the pack model and the cell models exchange at every time step.
 *
 * Two boxes and two labelled arrows. Any cell engine can fill the right-hand
 * box, which is the design decision the figure exists to show.
 */

function Arrow({ label, back = false }: { label: string; back?: boolean }) {
  const line = <span className="h-px flex-1 bg-brand-accent" />
  const head = (
    <svg viewBox="0 0 6 8" className="h-2 w-1.5 fill-brand-accent">
      <path d={back ? 'M6 0 0 4l6 4Z' : 'M0 0l6 4-6 4Z'} />
    </svg>
  )
  return (
    <div>
      <p className="mb-1.5 text-center text-xs text-brand-text">{label}</p>
      <div className="flex items-center" aria-hidden="true">
        {back ? head : line}
        {back ? line : head}
      </div>
    </div>
  )
}

function Box({ title, lines }: { title: string; lines: string[] }) {
  return (
    <div className="border border-brand-border bg-brand-surface px-5 py-4">
      <p className="mb-2 text-sm font-medium text-brand-text">{title}</p>
      <ul className="space-y-1 text-xs leading-relaxed text-brand-muted">
        {lines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </div>
  )
}

export default function PackLoopFigure() {
  return (
    <Figure
      eyebrow="One time step · pack model and cell model"
      caption={
        <>
          The pack decides how much current each cell carries and how warm it is. The cell model
          answers with its voltage and the heat it makes, and the pack uses those for the next
          step. Any of the five models can sit in the cell box.
        </>
      }
    >
      <div className="grid items-center gap-5 sm:grid-cols-[1fr_9.5rem_1fr]">
        <Box
          title="Pack model"
          lines={['Shares current between parallel cells', 'Moves heat between neighbours', 'Sheds heat to air or coolant']}
        />
        <div className="space-y-5">
          <Arrow label="current, temperature" />
          <Arrow label="voltage, heat" back />
        </div>
        <Box
          title="Cell model, for every cell"
          lines={['Circuit: RC or Thevenin', 'Electrochemical: SPM, SPMe or DFN', 'Optional ageing on the electrochemical models']}
        />
      </div>
    </Figure>
  )
}
