import '../../styles/field.css'

import { useRef } from 'react'

import { PlayersLayer } from '../players/PlayersLayer'
import { FieldDndContext } from './FieldDndContext'
import { FieldLines } from './FieldLines'

export function Field() {
  const fieldRef = useRef<HTMLDivElement>(null)

  return (
    <FieldDndContext fieldRef={fieldRef}>
      <div
        ref={fieldRef}
        className="field-shell"
        aria-label="Cancha tactica 2D"
      >
        <svg
          className="field-svg"
          role="img"
          viewBox="0 0 100 150"
          preserveAspectRatio="xMidYMid meet"
          aria-labelledby="field-title field-description"
        >
          <title id="field-title">Cancha tactica 2D</title>
          <desc id="field-description">
            Cancha de futbol en vista superior con linea central, circulo
            central, areas, puntos penales, arcos y bandas laterales.
          </desc>
          <rect className="field-background" width="100" height="150" rx="3" />
          <FieldLines />
        </svg>
        <PlayersLayer />
      </div>
    </FieldDndContext>
  )
}
