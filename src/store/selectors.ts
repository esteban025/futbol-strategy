import type { TacticsState } from './useTacticsStore'
import type { TeamSide } from '../types/player'

export const selectPlayersByTeam =
  (team: TeamSide) =>
  (state: TacticsState) =>
    state.players.filter((player) => player.team === team)
