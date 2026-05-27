import type { Position } from '../types/player'

export type PositionInfo = {
  label: Position
  fullName: string
}

export const positions: Record<Position, PositionInfo> = {
  ARQ: {
    label: 'ARQ',
    fullName: 'Arquero',
  },
  DF: {
    label: 'DF',
    fullName: 'Defensa central',
  },
  LD: {
    label: 'LD',
    fullName: 'Lateral derecho',
  },
  LI: {
    label: 'LI',
    fullName: 'Lateral izquierdo',
  },
  MC: {
    label: 'MC',
    fullName: 'Mediocampista central',
  },
  MCD: {
    label: 'MCD',
    fullName: 'Mediocampista defensivo',
  },
  MCO: {
    label: 'MCO',
    fullName: 'Mediocampista ofensivo',
  },
  DC: {
    label: 'DC',
    fullName: 'Delantero centro',
  },
  EI: {
    label: 'EI',
    fullName: 'Extremo izquierdo',
  },
  ED: {
    label: 'ED',
    fullName: 'Extremo derecho',
  },
}
