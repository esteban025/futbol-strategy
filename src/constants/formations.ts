import type { Coords } from '../types/field'
import type { Position } from '../types/player'

export type PlayersPerTeam = 5 | 7 | 8 | 11

export type FormationSlot = {
  position: Position
  coords: Coords
}

export type FormationDefinition = {
  label: string
  playersPerTeam: PlayersPerTeam
  slots: readonly FormationSlot[]
}

export const formations = {
  '1-2-1': {
    label: '1-2-1',
    playersPerTeam: 5,
    slots: [
      { position: 'ARQ', coords: { x: 50, y: 92 } },
      { position: 'DF', coords: { x: 50, y: 74 } },
      { position: 'MC', coords: { x: 36, y: 52 } },
      { position: 'MCO', coords: { x: 64, y: 52 } },
      { position: 'DC', coords: { x: 50, y: 28 } },
    ],
  },
  '2-3-1': {
    label: '2-3-1',
    playersPerTeam: 7,
    slots: [
      { position: 'ARQ', coords: { x: 50, y: 92 } },
      { position: 'LI', coords: { x: 34, y: 76 } },
      { position: 'LD', coords: { x: 66, y: 76 } },
      { position: 'MCD', coords: { x: 28, y: 54 } },
      { position: 'MC', coords: { x: 50, y: 52 } },
      { position: 'MCO', coords: { x: 72, y: 54 } },
      { position: 'DC', coords: { x: 50, y: 26 } },
    ],
  },
  '3-2-1': {
    label: '3-2-1',
    playersPerTeam: 7,
    slots: [
      { position: 'ARQ', coords: { x: 50, y: 92 } },
      { position: 'LI', coords: { x: 28, y: 76 } },
      { position: 'DF', coords: { x: 50, y: 78 } },
      { position: 'LD', coords: { x: 72, y: 76 } },
      { position: 'MC', coords: { x: 40, y: 52 } },
      { position: 'MCO', coords: { x: 60, y: 52 } },
      { position: 'DC', coords: { x: 50, y: 26 } },
    ],
  },
  '3-1-2': {
    label: '3-1-2',
    playersPerTeam: 7,
    slots: [
      { position: 'ARQ', coords: { x: 50, y: 92 } },
      { position: 'LI', coords: { x: 28, y: 76 } },
      { position: 'DF', coords: { x: 50, y: 78 } },
      { position: 'LD', coords: { x: 72, y: 76 } },
      { position: 'MC', coords: { x: 50, y: 54 } },
      { position: 'EI', coords: { x: 38, y: 28 } },
      { position: 'ED', coords: { x: 62, y: 28 } },
    ],
  },
  '3-3-1': {
    label: '3-3-1',
    playersPerTeam: 8,
    slots: [
      { position: 'ARQ', coords: { x: 50, y: 92 } },
      { position: 'LI', coords: { x: 26, y: 76 } },
      { position: 'DF', coords: { x: 50, y: 78 } },
      { position: 'LD', coords: { x: 74, y: 76 } },
      { position: 'MCD', coords: { x: 30, y: 54 } },
      { position: 'MC', coords: { x: 50, y: 52 } },
      { position: 'MCO', coords: { x: 70, y: 54 } },
      { position: 'DC', coords: { x: 50, y: 26 } },
    ],
  },
  '4-3-3': {
    label: '4-3-3',
    playersPerTeam: 11,
    slots: [
      { position: 'ARQ', coords: { x: 50, y: 92 } },
      { position: 'LI', coords: { x: 20, y: 76 } },
      { position: 'DF', coords: { x: 40, y: 78 } },
      { position: 'DF', coords: { x: 60, y: 78 } },
      { position: 'LD', coords: { x: 80, y: 76 } },
      { position: 'MCD', coords: { x: 34, y: 56 } },
      { position: 'MC', coords: { x: 50, y: 54 } },
      { position: 'MCO', coords: { x: 66, y: 56 } },
      { position: 'EI', coords: { x: 24, y: 28 } },
      { position: 'DC', coords: { x: 50, y: 24 } },
      { position: 'ED', coords: { x: 76, y: 28 } },
    ],
  },
  '4-4-2': {
    label: '4-4-2',
    playersPerTeam: 11,
    slots: [
      { position: 'ARQ', coords: { x: 50, y: 92 } },
      { position: 'LI', coords: { x: 20, y: 76 } },
      { position: 'DF', coords: { x: 40, y: 78 } },
      { position: 'DF', coords: { x: 60, y: 78 } },
      { position: 'LD', coords: { x: 80, y: 76 } },
      { position: 'EI', coords: { x: 22, y: 54 } },
      { position: 'MCD', coords: { x: 42, y: 56 } },
      { position: 'MC', coords: { x: 58, y: 56 } },
      { position: 'ED', coords: { x: 78, y: 54 } },
      { position: 'DC', coords: { x: 42, y: 26 } },
      { position: 'DC', coords: { x: 58, y: 26 } },
    ],
  },
  '3-5-2': {
    label: '3-5-2',
    playersPerTeam: 11,
    slots: [
      { position: 'ARQ', coords: { x: 50, y: 92 } },
      { position: 'LI', coords: { x: 30, y: 78 } },
      { position: 'DF', coords: { x: 50, y: 80 } },
      { position: 'LD', coords: { x: 70, y: 78 } },
      { position: 'EI', coords: { x: 18, y: 54 } },
      { position: 'MCD', coords: { x: 36, y: 58 } },
      { position: 'MC', coords: { x: 50, y: 54 } },
      { position: 'MCO', coords: { x: 64, y: 58 } },
      { position: 'ED', coords: { x: 82, y: 54 } },
      { position: 'DC', coords: { x: 42, y: 26 } },
      { position: 'DC', coords: { x: 58, y: 26 } },
    ],
  },
} as const satisfies Record<string, FormationDefinition>

export type FormationId = keyof typeof formations

export const formationsByPlayersPerTeam = {
  5: ['1-2-1'],
  7: ['2-3-1', '3-2-1', '3-1-2'],
  8: ['3-3-1'],
  11: ['4-3-3', '4-4-2', '3-5-2'],
} as const satisfies Record<PlayersPerTeam, readonly FormationId[]>

export const defaultFormationByPlayersPerTeam = {
  5: '1-2-1',
  7: '2-3-1',
  8: '3-3-1',
  11: '4-3-3',
} as const satisfies Record<PlayersPerTeam, FormationId>
