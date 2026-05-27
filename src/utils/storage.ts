import type {
  FormationState,
  TeamsState,
  Theme,
} from '../store/useTacticsStore'
import type { PlayersPerTeam } from '../constants/formations'
import type { Player } from '../types/player'

export const TACTICS_STORAGE_KEY = 'football-strategy:v1'
export const TACTICS_STORAGE_VERSION = 1

export type PersistedTacticsState = {
  teams: TeamsState
  players: Player[]
  formation: FormationState
  playersPerTeam: PlayersPerTeam
  theme: Theme
  showNumbers: boolean
  showPositions: boolean
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null

export function migrateTacticsState(
  persistedState: unknown,
  version: number,
): Partial<PersistedTacticsState> {
  if (!isRecord(persistedState) || version > TACTICS_STORAGE_VERSION) {
    return {}
  }

  return persistedState
}

export function clearPersistedTacticsState() {
  localStorage.removeItem(TACTICS_STORAGE_KEY)
}
