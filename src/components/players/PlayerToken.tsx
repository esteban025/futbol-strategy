import { CSS } from '@dnd-kit/utilities'
import type { CSSProperties } from 'react'

import { positions } from '../../constants/positions'
import { useDraggablePlayer } from '../../hooks/useDraggablePlayer'
import type { Player } from '../../types/player'

type PlayerTokenProps = {
  player: Player
  showNumbers: boolean
  showPositions: boolean
}

type PlayerTokenStyle = CSSProperties & {
  '--player-color': string
  '--player-border-color': string
}

export function PlayerToken({
  player,
  showNumbers,
  showPositions,
}: PlayerTokenProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggablePlayer(player)

  const dragTransform = transform ? CSS.Translate.toString(transform) : ''
  const style: PlayerTokenStyle = {
    left: `${player.coords.x}%`,
    top: `${player.coords.y}%`,
    '--player-color': player.color,
    '--player-border-color': player.borderColor,
    transform: `translate(-50%, -50%) ${dragTransform}`,
    zIndex: isDragging ? 20 : 10,
  }

  return (
    <button
      ref={setNodeRef}
      type="button"
      className="player-token"
      style={style}
      aria-label={`${positions[player.position].fullName} ${player.number}`}
      data-dragging={isDragging}
      {...listeners}
      {...attributes}
    >
      {showNumbers ? <span className="player-token__number">{player.number}</span> : null}
      {showPositions ? (
        <span className="player-token__position">{player.position}</span>
      ) : null}
    </button>
  )
}
