import { SectionHeader } from '../../ui/SectionHeader'
import { Switch } from '../../ui/Switch'
import { useTacticsStore } from '../../../store/useTacticsStore'

export function VisualSection() {
  const theme = useTacticsStore((state) => state.theme)
  const showNumbers = useTacticsStore((state) => state.showNumbers)
  const showPositions = useTacticsStore((state) => state.showPositions)
  const toggleTheme = useTacticsStore((state) => state.toggleTheme)
  const setShowNumbers = useTacticsStore((state) => state.setShowNumbers)
  const setShowPositions = useTacticsStore((state) => state.setShowPositions)

  return (
    <section className="sidebar-section">
      <SectionHeader title="Visual" description="Ajustes de lectura de fichas." />

      <div className="grid gap-3">
        <Switch
          checked={showPositions}
          label="Mostrar posiciones"
          onCheckedChange={setShowPositions}
        />
        <Switch
          checked={showNumbers}
          label="Mostrar numeros"
          onCheckedChange={setShowNumbers}
        />
        <Switch
          checked={theme === 'dark'}
          label="Tema oscuro"
          onCheckedChange={toggleTheme}
        />
      </div>
    </section>
  )
}
