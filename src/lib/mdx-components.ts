import CycleDynamicsFigure from '@/components/figures/CycleDynamicsFigure'
import EngineCostFigure from '@/components/figures/EngineCostFigure'
import ForceLawFigure from '@/components/figures/ForceLawFigure'
import MechanismMountFigure from '@/components/figures/MechanismMountFigure'
import PackLoopFigure from '@/components/figures/PackLoopFigure'
import PumpMechanismFigure from '@/components/figures/PumpMechanismFigure'
import RigLayoutFigure from '@/components/figures/RigLayoutFigure'
import SensorLayoutFigure from '@/components/figures/SensorLayoutFigure'
import SolverErrorFigure from '@/components/figures/SolverErrorFigure'
import SweepRangeFigure from '@/components/figures/SweepRangeFigure'
import TransientDecayFigure from '@/components/figures/TransientDecayFigure'

/**
 * Components an .mdx file may use by name.
 *
 * Keep this map small and additive: a figure belongs here only when it is
 * built from data the write-up actually reports. Anything one-off stays
 * prose — the point of the map is that content authors never import.
 */
export const mdxComponents = {
  CycleDynamicsFigure,
  EngineCostFigure,
  ForceLawFigure,
  MechanismMountFigure,
  PackLoopFigure,
  PumpMechanismFigure,
  RigLayoutFigure,
  SensorLayoutFigure,
  SolverErrorFigure,
  SweepRangeFigure,
  TransientDecayFigure,
}
