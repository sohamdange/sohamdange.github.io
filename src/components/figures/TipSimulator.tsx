'use client'

import { useId, useState } from 'react'

export interface SimulatorFrame {
  gapNm: number
  /** Separation in units of the free amplitude, zc*. */
  separation: number
  /** Steady-state amplitude as a fraction of free swing. */
  amplitude: number
  /** SVG polyline points, y already flipped so velocity runs up. */
  points: string
}

/** Half-width of the plot, in units of the free amplitude. */
const EXTENT = 1.45

/**
 * The slider and plot. Holds no physics: `TipSimulatorFigure` solves every frame.
 * Text sits in divs because `.article-prose p` would override its color and spacing.
 */
export default function TipSimulator({
  frames,
  initialGapNm,
}: {
  frames: SimulatorFrame[]
  initialGapNm: number
}) {
  const id = useId()
  const [gapNm, setGapNm] = useState(initialGapNm)
  const frame = frames.find((f) => f.gapNm === gapNm) ?? frames[0]

  const percent = Math.round(frame.amplitude * 100)
  const touching = frame.separation < 1
  const surfaceWidth = Math.max(0, EXTENT - frame.separation)

  return (
    <div className="grid items-center gap-8 sm:grid-cols-2">
      <div className="relative aspect-square w-full">
        <svg
          viewBox={`${-EXTENT} ${-EXTENT} ${2 * EXTENT} ${2 * EXTENT}`}
          className="absolute inset-0 h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x={-EXTENT}
            y={-EXTENT}
            width={surfaceWidth}
            height={2 * EXTENT}
            className="fill-brand-surface"
          />
          <path
            d={`M ${-EXTENT} 0 H ${EXTENT} M 0 ${-EXTENT} V ${EXTENT}`}
            className="stroke-brand-border"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <circle
            r="1"
            className="stroke-brand-muted"
            strokeWidth="1"
            strokeDasharray="3 4"
            vectorEffect="non-scaling-stroke"
          />
          {surfaceWidth > 0 && (
            <path
              d={`M ${-frame.separation} ${-EXTENT} V ${EXTENT}`}
              className="stroke-brand-text"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
          )}
          <polygon
            points={frame.points}
            className="stroke-brand-accent"
            strokeWidth="2"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <div
          aria-hidden="true"
          className="absolute inset-0 font-mono text-[0.625rem] text-brand-muted"
        >
          {surfaceWidth > 0.5 && <span className="absolute left-1.5 top-1">surface</span>}
          <span className="absolute left-1/2 top-1 ml-1.5">velocity</span>
          <span className="absolute bottom-1/2 right-0">position</span>
        </div>
      </div>

      <div>
        <div className="mb-1 flex items-baseline justify-between gap-4 text-sm">
          <label htmlFor={id} className="text-brand-text">
            Height above the surface
          </label>
          <span className="shrink-0 font-mono text-xs text-brand-muted tabular-nums">
            {gapNm} nm
          </span>
        </div>
        <input
          id={id}
          type="range"
          min={frames[0].gapNm}
          max={frames[frames.length - 1].gapNm}
          step={1}
          value={gapNm}
          aria-valuetext={`${gapNm} nanometres, swing ${percent}% of free`}
          onChange={(event) => setGapNm(Number(event.target.value))}
          className="m-0 h-11 w-full cursor-pointer accent-brand-accent hover:accent-brand-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-accent active:accent-brand-accent-hover"
        />

        <div className="mt-6 font-display text-5xl leading-none tracking-display text-brand-accent tabular-nums">
          {percent}%
        </div>
        <div className="mt-3 text-sm leading-reading text-brand-text sm:min-h-[4.5rem]">
          of its free swing.{' '}
          {touching
            ? 'The tip hits the surface on every cycle.'
            : 'The tip no longer reaches the surface.'}
        </div>
      </div>
    </div>
  )
}
