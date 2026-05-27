import {
  formations,
  formationsByPlayersPerTeam,
  type FormationId,
} from '../../constants/formations'
import { useTacticsStore } from '../../store/useTacticsStore'
import type { TeamSide } from '../../types/player'

const teamLabels: Record<TeamSide, string> = {
  local: 'Local',
  rival: 'Rival',
}

type FormationSelectProps = {
  team: TeamSide
}

function FormationSelect({ team }: FormationSelectProps) {
  const playersPerTeam = useTacticsStore((state) => state.playersPerTeam)
  const selectedFormation = useTacticsStore((state) => state.formation[team])
  const setFormation = useTacticsStore((state) => state.setFormation)
  const availableFormations = formationsByPlayersPerTeam[playersPerTeam]

  return (
    <label className="grid gap-2 text-sm font-medium">
      <span>{teamLabels[team]}</span>
      <select
        className="min-h-11 rounded-xl border border-white/15 bg-slate-950/80 px-3 text-sm text-white outline-none transition focus:border-emerald-300 data-[theme=light]:border-slate-300 data-[theme=light]:bg-white data-[theme=light]:text-slate-950"
        value={selectedFormation}
        onChange={(event) => setFormation(team, event.target.value as FormationId)}
      >
        {availableFormations.map((formationId) => (
          <option key={formationId} value={formationId}>
            {formations[formationId].label}
          </option>
        ))}
      </select>
    </label>
  )
}

export function FormationSelector() {
  const playersPerTeam = useTacticsStore((state) => state.playersPerTeam)

  return (
    <section
      className="w-full rounded-2xl border border-white/10 bg-slate-900/85 p-4 text-white data-[theme=light]:border-slate-200 data-[theme=light]:bg-white data-[theme=light]:text-slate-950"
      aria-label="Selector de formaciones"
    >
      <div className="mb-4">
        <h2 className="text-base font-semibold">Formaciones</h2>
        <p className="text-xs text-white/60 data-[theme=light]:text-slate-500">
          Futbol {playersPerTeam}
        </p>
      </div>

      <div className="grid gap-3">
        <FormationSelect team="local" />
        <FormationSelect team="rival" />
      </div>
    </section>
  )
}
