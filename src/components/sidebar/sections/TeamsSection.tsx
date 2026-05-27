import { ColorPicker } from '../../ui/ColorPicker'
import { SectionHeader } from '../../ui/SectionHeader'
import { useTacticsStore } from '../../../store/useTacticsStore'
import type { TeamSide } from '../../../types/player'

const teamLabels: Record<TeamSide, string> = {
  local: 'Equipo local',
  rival: 'Equipo rival',
}

export function TeamsSection() {
  const teams = useTacticsStore((state) => state.teams)
  const setTeam = useTacticsStore((state) => state.setTeam)

  return (
    <section className="sidebar-section">
      <SectionHeader
        title="Equipos"
        description="Personaliza nombre y colores principales."
      />

      <div className="grid gap-5">
        {(['local', 'rival'] as const).map((team) => (
          <div key={team} className="grid gap-3 rounded-2xl bg-white/5 p-3">
            <label className="grid gap-2 text-sm">
              <span className="font-medium">{teamLabels[team]}</span>
              <input
                className="min-h-11 rounded-xl border border-white/10 bg-slate-950/70 px-3 text-white outline-none focus:border-emerald-300"
                value={teams[team].name}
                onChange={(event) => setTeam(team, { name: event.target.value })}
              />
            </label>
            <ColorPicker
              label="Color principal"
              value={teams[team].color}
              onChange={(color) => setTeam(team, { color })}
            />
            <ColorPicker
              label="Color de borde"
              value={teams[team].borderColor}
              onChange={(borderColor) => setTeam(team, { borderColor })}
            />
          </div>
        ))}
      </div>
    </section>
  )
}
