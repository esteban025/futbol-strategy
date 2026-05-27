function App() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col lg:flex-row">
        <aside
          aria-label="Panel de configuracion tactica"
          className="hidden border-r border-white/10 bg-slate-900/80 p-6 lg:block lg:w-80"
        >
          <div className="h-full rounded-2xl border border-dashed border-white/15 bg-white/5" />
        </aside>

        <section className="flex min-h-screen flex-1 items-center justify-center p-4 sm:p-6 lg:p-8">
          <div
            aria-label="Area reservada para la cancha tactica"
            className="aspect-2/3 w-full max-w-sm rounded-3xl border border-dashed border-emerald-300/40 bg-emerald-950/30 sm:max-w-md lg:aspect-3/2 lg:max-w-4xl"
          />
        </section>
      </div>
    </main>
  )
}

export default App
