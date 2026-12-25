import Figure from './Figure'

/**
 * The 12 × 16 pack from the sensor-placement study, with the two chosen
 * cells filled in.
 *
 * Positions are the ones on the conference poster (R10C3 and R3C15), with
 * row 1 at the top and the air inlet on the left, as the poster draws them.
 * Sensors differ from the other cells by fill and size as well as color.
 */

const ROWS = 12
const COLUMNS = 16
const PITCH = 10
const RADIUS = 3.6

const SENSORS = [
  { row: 10, column: 3 },
  { row: 3, column: 15 },
]

const cells = Array.from({ length: ROWS * COLUMNS }, (_, index) => ({
  row: Math.floor(index / COLUMNS) + 1,
  column: (index % COLUMNS) + 1,
}))

function isSensor(cell: { row: number; column: number }) {
  return SENSORS.some(({ row, column }) => row === cell.row && column === cell.column)
}

/** The drawing alone, without eyebrow or caption. The home page uses it too. */
export function SensorLayoutDrawing() {
  return (
    <div>
      <svg
        className="block h-auto w-full"
        viewBox={`0 0 ${COLUMNS * PITCH} ${ROWS * PITCH}`}
        role="img"
        aria-label="A pack of 192 cells in 12 rows and 16 columns. Two are measured: one at the lower left, near the air inlet, and one at the upper right, near the outlet."
      >
        {cells.map((cell) => {
          const sensor = isSensor(cell)
          return (
            <circle
              key={`${cell.row}-${cell.column}`}
              cx={(cell.column - 0.5) * PITCH}
              cy={(cell.row - 0.5) * PITCH}
              r={sensor ? RADIUS + 0.9 : RADIUS}
              className={sensor ? 'fill-brand-accent' : 'fill-none stroke-brand-muted'}
              strokeWidth={sensor ? undefined : 1}
              vectorEffect="non-scaling-stroke"
            />
          )
        })}
      </svg>
      <div className="mt-3 flex items-center gap-3 font-mono text-[0.625rem] text-brand-muted">
        <span>air in</span>
        <span className="h-px flex-1 bg-brand-border" aria-hidden="true" />
        <span>air out</span>
      </div>
    </div>
  )
}

export default function SensorLayoutFigure() {
  return (
    <Figure
      eyebrow="Sensor positions · 192 cells, 12 in series, 16 in parallel"
      caption={
        <>
          The two filled cells are measured, one toward the air inlet and one toward the outlet.
          The temperature of the other 190 is estimated from those two readings. The inlet and
          outlet labels apply to the runs with uneven airflow.
        </>
      }
    >
      <SensorLayoutDrawing />
    </Figure>
  )
}
