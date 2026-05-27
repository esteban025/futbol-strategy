import { Select } from '../../ui/Select'
import { Button } from '../../ui/Button'
import { ColorPicker } from '../../ui/ColorPicker'
import { SectionHeader } from '../../ui/SectionHeader'
import { useTacticsStore } from '../../../store/useTacticsStore'
import type { PlayersPerTeam } from '../../../constants/formations'

const playersPerTeamOptions = [
  { label: 'Futbol 5', value: 5 },
  { label: 'Futbol 7', value: 7 },
  { label: 'Futbol 8', value: 8 },
  { label: 'Futbol 11', value: 11 },
] as const satisfies readonly { label: string; value: PlayersPerTeam }[]

export function PlayersSection() {
  const players = useTacticsStore((state) => state.players)
  const playersPerTeam = useTacticsStore((state) => state.playersPerTeam)
  const setPlayersPerTeam = useTacticsStore((state) => state.setPlayersPerTeam)
  const setPlayer = useTacticsStore((state) => state.setPlayer)
  const resetField = useTacticsStore((state) => state.resetField)

  return (
    <section className="sidebar-section">
      <SectionHeader
        title="Jugadores"
        description="Cambia modalidad, numero y colores por ficha."
      />

      <div className="grid gap-4">
        <Select
          label="Jugadores por equipo"
          options={playersPerTeamOptions}
          value={playersPerTeam}
          onChange={setPlayersPerTeam}
        />

        <Button onClick={resetField}>Reset de posiciones</Button>

        <div className="grid max-h-80 gap-3 overflow-y-auto pr-1">
          {players.map((player) => (
            <div key={player.id} className="grid gap-3 rounded-2xl bg-white/5 p-3">
              <label className="grid gap-2 text-sm">
                <span className="font-medium">
                  {player.team === 'local' ? 'Local' : 'Rival'} #{player.number}
                </span>
                <input
                  className="min-h-11 rounded-xl border border-white/10 bg-slate-950/70 px-3 text-white outline-none focus:border-emerald-300"
                  min="1"
                  type="number"
                  value={player.number}
                  onChange={(event) =>
                    setPlayer(player.id, { number: Number(event.target.value) })
                  }
                />
              </label>
              <ColorPicker
                label="Color"
                value={player.color}
                onChange={(color) => setPlayer(player.id, { color })}
              />
              <ColorPicker
                label="Borde"
                value={player.borderColor}
                onChange={(borderColor) => setPlayer(player.id, { borderColor })}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
