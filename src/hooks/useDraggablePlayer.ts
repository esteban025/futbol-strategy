import { useDraggable } from '@dnd-kit/core'

import type { Player } from '../types/player'

export function useDraggablePlayer(player: Player) {
  return useDraggable({
    id: player.id,
    data: {
      player,
    },
  })
}
