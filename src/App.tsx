import { Field } from './components/field/Field'
import { Sidebar } from './components/sidebar/Sidebar'
import { useTacticsStore } from './store/useTacticsStore'

function App() {
  const theme = useTacticsStore((state) => state.theme)

  return (
    <main
      data-theme={theme}
      className="min-h-screen bg-slate-950 text-white data-[theme=light]:bg-slate-50 data-[theme=light]:text-slate-950"
    >
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col lg:flex-row">
        <Sidebar />

        <section className="flex min-h-screen flex-1 items-center justify-center p-4 sm:p-6 lg:p-8">
          <Field />
        </section>
      </div>
    </main>
  )
}

export default App
