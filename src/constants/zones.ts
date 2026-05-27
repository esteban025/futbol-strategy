import type { Position } from '../types/player'

export type FieldZone = {
  xMin: number
  xMax: number
  yMin: number
  yMax: number
  position: Position
}

export const localFieldZones = [
  { xMin: 0, xMax: 33.34, yMin: 65, yMax: 100, position: 'LI' },
  { xMin: 33.34, xMax: 66.67, yMin: 65, yMax: 100, position: 'DF' },
  { xMin: 66.67, xMax: 100, yMin: 65, yMax: 100, position: 'LD' },
  { xMin: 0, xMax: 33.34, yMin: 35, yMax: 65, position: 'MCD' },
  { xMin: 33.34, xMax: 66.67, yMin: 35, yMax: 65, position: 'MC' },
  { xMin: 66.67, xMax: 100, yMin: 35, yMax: 65, position: 'MCO' },
  { xMin: 0, xMax: 33.34, yMin: 0, yMax: 35, position: 'EI' },
  { xMin: 33.34, xMax: 66.67, yMin: 0, yMax: 35, position: 'DC' },
  { xMin: 66.67, xMax: 100, yMin: 0, yMax: 35, position: 'ED' },
] as const satisfies readonly FieldZone[]
