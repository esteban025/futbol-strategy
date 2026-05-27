import { detectPosition } from '../utils/detectPosition'
import { useTacticsStore } from '../store/useTacticsStore'
import type { Coords } from '../types/field'

export function usePositionDetection() {
  const players = useTacticsStore((state) => state.players)
  const setPlayerPosition = useTacticsStore((state) => state.setPlayerPosition)

  return (playerId: string, coords: Coords) => {
    const player = players.find((currentPlayer) => currentPlayer.id === playerId)

    if (!player || player.position === 'ARQ') {
      return
    }

    const nextPosition = detectPosition(coords, player.team)

    if (nextPosition !== player.position) {
      setPlayerPosition(playerId, nextPosition)
    }
  }
}
