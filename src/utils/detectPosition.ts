import { localFieldZones } from '../constants/zones'
import type { Coords } from '../types/field'
import type { Position, TeamSide } from '../types/player'

const toLocalPerspective = (coords: Coords, team: TeamSide): Coords =>
  team === 'local'
    ? coords
    : {
        x: 100 - coords.x,
        y: 100 - coords.y,
      }

const isInsideRange = (value: number, min: number, max: number) =>
  value >= min && (max === 100 ? value <= max : value < max)

export function detectPosition(coords: Coords, team: TeamSide): Position {
  const localCoords = toLocalPerspective(coords, team)
  const zone = localFieldZones.find(
    ({ xMin, xMax, yMin, yMax }) =>
      isInsideRange(localCoords.x, xMin, xMax) &&
      isInsideRange(localCoords.y, yMin, yMax),
  )

  return zone?.position ?? 'MC'
}
