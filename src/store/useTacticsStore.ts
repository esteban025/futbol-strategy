import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

import {
  defaultFormationByPlayersPerTeam,
  formations,
  type FormationId,
  type PlayersPerTeam,
} from '../constants/formations'
import type { Coords } from '../types/field'
import type { Player, Position, TeamSide } from '../types/player'
import type { Team } from '../types/team'
import { applyFormation } from '../utils/applyFormation'
import {
  clearPersistedTacticsState,
  migrateTacticsState,
  TACTICS_STORAGE_KEY,
  TACTICS_STORAGE_VERSION,
  type PersistedTacticsState,
} from '../utils/storage'

export type Theme = 'light' | 'dark'

export type TeamsState = Record<TeamSide, Team>
export type FormationState = Record<TeamSide, FormationId>

export type TacticsState = {
  teams: TeamsState
  players: Player[]
  formation: FormationState
  playersPerTeam: PlayersPerTeam
  theme: Theme
  showNumbers: boolean
  showPositions: boolean
}

export type TacticsActions = {
  movePlayer: (playerId: string, coords: Coords) => void
  setPlayerPosition: (playerId: string, position: Position) => void
  setFormation: (team: TeamSide, formationId: FormationId) => void
  setTeam: (team: TeamSide, partial: Partial<Team>) => void
  setPlayer: (
    playerId: string,
    partial: Partial<Pick<Player, 'number' | 'color' | 'borderColor'>>,
  ) => void
  setPlayersPerTeam: (playersPerTeam: PlayersPerTeam) => void
  resetField: () => void
  resetAll: () => void
  resetTotal: () => void
  toggleTheme: () => void
  setShowNumbers: (showNumbers: boolean) => void
  setShowPositions: (showPositions: boolean) => void
}

export type TacticsStore = TacticsState & TacticsActions

const DEFAULT_PLAYERS_PER_TEAM: PlayersPerTeam = 7

const defaultTeams: TeamsState = {
  local: {
    name: 'Local',
    color: '#10b981',
    borderColor: '#ecfdf5',
  },
  rival: {
    name: 'Rival',
    color: '#f43f5e',
    borderColor: '#fff1f2',
  },
}

const createDefaultFormation = (
  playersPerTeam: PlayersPerTeam,
): FormationState => {
  const formationId = defaultFormationByPlayersPerTeam[playersPerTeam]

  return {
    local: formationId,
    rival: formationId,
  }
}

const mirrorCoords = (coords: Coords): Coords => ({
  x: 100 - coords.x,
  y: 100 - coords.y,
})

const createPlayersForTeam = (
  team: TeamSide,
  formationId: FormationId,
  teamConfig: Team,
): Player[] => {
  const slots = formations[formationId].slots

  return slots.map((slot, index) => ({
    id: `${team}-${index + 1}`,
    team,
    number: index + 1,
    position: slot.position,
    coords: team === 'rival' ? mirrorCoords(slot.coords) : { ...slot.coords },
    color: teamConfig.color,
    borderColor: teamConfig.borderColor,
  }))
}

const createPlayers = (
  teams: TeamsState,
  formation: FormationState,
): Player[] => [
  ...createPlayersForTeam('local', formation.local, teams.local),
  ...createPlayersForTeam('rival', formation.rival, teams.rival),
]

const createInitialState = (): TacticsState => {
  const formation = createDefaultFormation(DEFAULT_PLAYERS_PER_TEAM)

  return {
    teams: defaultTeams,
    players: createPlayers(defaultTeams, formation),
    formation,
    playersPerTeam: DEFAULT_PLAYERS_PER_TEAM,
    theme: 'dark',
    showNumbers: true,
    showPositions: true,
  }
}

export const useTacticsStore = create<TacticsStore>()(
  persist(
    (set) => ({
      ...createInitialState(),

      movePlayer: (playerId, coords) => {
        set((state) => ({
          players: state.players.map((player) =>
            player.id === playerId
              ? { ...player, coords: { ...coords } }
              : player,
          ),
        }))
      },

      setPlayerPosition: (playerId, position) => {
        set((state) => ({
          players: state.players.map((player) =>
            player.id === playerId ? { ...player, position } : player,
          ),
        }))
      },

      setFormation: (team, formationId) => {
        set((state) => ({
          formation: {
            ...state.formation,
            [team]: formationId,
          },
          players: applyFormation(team, formationId, state.players),
        }))
      },

      setTeam: (team, partial) => {
        set((state) => {
          const nextTeam = {
            ...state.teams[team],
            ...partial,
          }

          return {
            teams: {
              ...state.teams,
              [team]: nextTeam,
            },
            players: state.players.map((player) =>
              player.team === team
                ? {
                    ...player,
                    color: partial.color ?? player.color,
                    borderColor: partial.borderColor ?? player.borderColor,
                  }
                : player,
            ),
          }
        })
      },

      setPlayer: (playerId, partial) => {
        set((state) => ({
          players: state.players.map((player) =>
            player.id === playerId
              ? {
                  ...player,
                  ...partial,
                }
              : player,
          ),
        }))
      },

      setPlayersPerTeam: (playersPerTeam) => {
        set((state) => {
          const formation = createDefaultFormation(playersPerTeam)

          return {
            playersPerTeam,
            formation,
            players: createPlayers(state.teams, formation),
          }
        })
      },

      resetField: () => {
        set((state) => ({
          players: createPlayers(state.teams, state.formation),
        }))
      },

      resetAll: () => {
        set(createInitialState())
      },

      resetTotal: () => {
        set(createInitialState())
        clearPersistedTacticsState()
      },

      toggleTheme: () => {
        set((state) => ({
          theme: state.theme === 'dark' ? 'light' : 'dark',
        }))
      },

      setShowNumbers: (showNumbers) => {
        set({ showNumbers })
      },

      setShowPositions: (showPositions) => {
        set({ showPositions })
      },
    }),
    {
      name: TACTICS_STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      version: TACTICS_STORAGE_VERSION,
      migrate: migrateTacticsState,
      partialize: (state): PersistedTacticsState => ({
        teams: state.teams,
        players: state.players,
        formation: state.formation,
        playersPerTeam: state.playersPerTeam,
        theme: state.theme,
        showNumbers: state.showNumbers,
        showPositions: state.showPositions,
      }),
    },
  ),
)
