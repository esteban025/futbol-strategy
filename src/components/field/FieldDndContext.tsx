import {
  DndContext,
  PointerSensor,
  TouchSensor,
  type DragEndEvent,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import type { ReactNode, RefObject } from 'react'

import { usePositionDetection } from '../../hooks/usePositionDetection'
import { useTacticsStore } from '../../store/useTacticsStore'
import type { Coords } from '../../types/field'

type FieldDndContextProps = {
  children: ReactNode
  fieldRef: RefObject<HTMLDivElement | null>
}

const clampCoord = (value: number) => Math.min(100, Math.max(0, value))

export function FieldDndContext({ children, fieldRef }: FieldDndContextProps) {
  const players = useTacticsStore((state) => state.players)
  const movePlayer = useTacticsStore((state) => state.movePlayer)
  const detectPlayerPosition = usePositionDetection()

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 4,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 120,
        tolerance: 6,
      },
    }),
  )

  const handleDragEnd = (event: DragEndEvent) => {
    const field = fieldRef.current
    const playerId = String(event.active.id)
    const player = players.find((currentPlayer) => currentPlayer.id === playerId)

    if (!field || !player) {
      return
    }

    const bounds = field.getBoundingClientRect()
    const nextCoords: Coords = {
      x: clampCoord(player.coords.x + (event.delta.x / bounds.width) * 100),
      y: clampCoord(player.coords.y + (event.delta.y / bounds.height) * 100),
    }

    movePlayer(playerId, nextCoords)
    detectPlayerPosition(playerId, nextCoords)
  }

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      {children}
    </DndContext>
  )
}
