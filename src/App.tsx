import { Field } from './components/field/Field'
import { FormationSelector } from './components/formations/FormationSelector'
import { useTacticsStore } from './store/useTacticsStore'

function App() {
  const theme = useTacticsStore((state) => state.theme)

  return (
    <main
      data-theme={theme}
      className="min-h-screen bg-slate-950 text-white data-[theme=light]:bg-slate-50 data-[theme=light]:text-slate-950"
    >
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col lg:flex-row">
        <aside
          aria-label="Panel de configuracion tactica"
          className="hidden border-r border-white/10 bg-slate-900/80 p-6 data-[theme=light]:border-slate-200 data-[theme=light]:bg-white lg:block lg:w-80"
        >
          <FormationSelector />
        </aside>

        <section className="flex min-h-screen flex-1 flex-col items-center justify-center gap-4 p-4 sm:p-6 lg:p-8">
          <div className="w-full max-w-md lg:hidden">
            <FormationSelector />
          </div>
          <Field />
        </section>
      </div>
    </main>
  )
}

export default App
