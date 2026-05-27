import { Field } from './components/field/Field'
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
          <div className="h-full rounded-2xl border border-dashed border-white/15 bg-white/5 data-[theme=light]:border-slate-300 data-[theme=light]:bg-slate-50" />
        </aside>

        <section className="flex min-h-screen flex-1 items-center justify-center p-4 sm:p-6 lg:p-8">
          <Field />
        </section>
      </div>
    </main>
  )
}

export default App
