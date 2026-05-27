import { formations, type FormationId } from '../constants/formations'
import type { Coords } from '../types/field'
import type { Player, TeamSide } from '../types/player'

const mirrorCoords = (coords: Coords): Coords => ({
  x: 100 - coords.x,
  y: 100 - coords.y,
})

export function applyFormation(
  team: TeamSide,
  formationId: FormationId,
  players: Player[],
): Player[] {
  const slots = formations[formationId].slots
  let teamPlayerIndex = 0

  return players.map((player) => {
    if (player.team !== team) {
      return player
    }

    const slot = slots[teamPlayerIndex]
    teamPlayerIndex += 1

    if (!slot) {
      return player
    }

    return {
      ...player,
      position: slot.position,
      coords: team === 'rival' ? mirrorCoords(slot.coords) : { ...slot.coords },
    }
  })
}
