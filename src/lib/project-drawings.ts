import type { ComponentType } from 'react'
import { RigLayoutDrawing } from '@/components/figures/RigLayoutFigure'
import { SensorLayoutDrawing } from '@/components/figures/SensorLayoutFigure'
import { SolverErrorDrawing } from '@/components/figures/SolverErrorFigure'

/**
 * Drawings a project may name in `homeFigure`.
 *
 * The same drawings the write-ups use, without eyebrow or caption, so the
 * home page can never show a different version of a figure than the article.
 */
const drawings: Record<string, ComponentType> = {
  RigLayout: RigLayoutDrawing,
  SensorLayout: SensorLayoutDrawing,
  SolverError: SolverErrorDrawing,
}

/** Throws on an unknown name, so a typo in frontmatter fails the build. */
export function getDrawing(name: string): ComponentType {
  const drawing = drawings[name]
  if (!drawing) throw new Error(`Unknown project drawing "${name}"`)
  return drawing
}
