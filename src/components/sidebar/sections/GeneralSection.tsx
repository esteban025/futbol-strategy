import { Button } from '../../ui/Button'
import { SectionHeader } from '../../ui/SectionHeader'
import { useTacticsStore } from '../../../store/useTacticsStore'

export function GeneralSection() {
  const resetField = useTacticsStore((state) => state.resetField)
  const resetAll = useTacticsStore((state) => state.resetAll)
  const resetTotal = useTacticsStore((state) => state.resetTotal)

  return (
    <section className="sidebar-section">
      <SectionHeader
        title="General"
        description="Acciones rapidas para volver a un punto conocido."
      />

      <div className="grid gap-3">
        <Button onClick={resetField}>Reiniciar cancha</Button>
        <Button variant="danger" onClick={resetAll}>
          Reset tactico
        </Button>
        <Button variant="danger" onClick={resetTotal}>
          Reset total
        </Button>
        <p className="rounded-xl border border-white/10 bg-white/5 p-3 text-xs leading-5 text-white/65">
          Configuracion de jugadores disponible en la seccion Jugadores.
        </p>
      </div>
    </section>
  )
}
