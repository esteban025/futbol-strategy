import { useTacticsStore } from '../../store/useTacticsStore'
import { PlayerToken } from './PlayerToken'

export function PlayersLayer() {
  const players = useTacticsStore((state) => state.players)
  const showNumbers = useTacticsStore((state) => state.showNumbers)
  const showPositions = useTacticsStore((state) => state.showPositions)

  return (
    <div className="players-layer" aria-label="Jugadores en cancha">
      {players.map((player) => (
        <PlayerToken
          key={player.id}
          player={player}
          showNumbers={showNumbers}
          showPositions={showPositions}
        />
      ))}
    </div>
  )
}
