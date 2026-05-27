import type { Coords } from './field'

export type TeamSide = 'local' | 'rival'

export type Position =
  | 'ARQ'
  | 'DF'
  | 'LD'
  | 'LI'
  | 'MC'
  | 'MCD'
  | 'MCO'
  | 'DC'
  | 'EI'
  | 'ED'

export type Player = {
  id: string
  team: TeamSide
  number: number
  position: Position
  coords: Coords
  color: string
  borderColor: string
}
