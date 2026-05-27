import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'

import { useSidebar } from '../../hooks/useSidebar'
import { Button } from '../ui/Button'
import { FormationSection } from './sections/FormationSection'
import { GeneralSection } from './sections/GeneralSection'
import { PlayersSection } from './sections/PlayersSection'
import { TeamsSection } from './sections/TeamsSection'
import { VisualSection } from './sections/VisualSection'

function SidebarContent({ onClose }: { onClose?: () => void }) {
  return (
    <div className="flex h-full min-h-0 flex-col bg-slate-900 text-white">
      <div className="flex min-h-16 items-center justify-between border-b border-white/10 px-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
            Tactica
          </p>
          <h1 className="text-lg font-bold">Configuracion</h1>
        </div>
        {onClose ? (
          <Button
            aria-label="Cerrar panel"
            className="grid w-11 place-items-center px-0"
            onClick={onClose}
            variant="ghost"
          >
            <X size={20} />
          </Button>
        ) : null}
      </div>

      <div className="grid min-h-0 flex-1 gap-4 overflow-y-auto overscroll-contain p-4">
        <TeamsSection />
        <PlayersSection />
        <FormationSection />
        <VisualSection />
        <GeneralSection />
      </div>
    </div>
  )
}

export function Sidebar() {
  const {
    isOpen,
    openSidebar,
    closeSidebar,
    handleTouchStart,
    handleTouchEnd,
  } = useSidebar()

  return (
    <>
      <aside
        aria-label="Panel de configuracion tactica"
        className="hidden h-screen max-h-screen w-80 shrink-0 overflow-hidden border-r border-white/10 bg-slate-900 lg:block"
      >
        <SidebarContent />
      </aside>

      <Button
        aria-label="Abrir panel de configuracion"
        className="fixed bottom-4 right-4 z-30 grid h-12 w-12 place-items-center rounded-full px-0 shadow-lg lg:hidden"
        onClick={openSidebar}
        variant="primary"
      >
        <Menu size={22} />
      </Button>

      <AnimatePresence>
        {isOpen ? (
          <>
            <motion.button
              aria-label="Cerrar panel de configuracion"
              className="fixed inset-0 z-40 bg-slate-950/70 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeSidebar}
              type="button"
            />
            <motion.aside
              aria-label="Panel de configuracion tactica"
              className="fixed inset-y-0 left-0 z-50 w-[85vw] max-w-sm overflow-hidden border-r border-white/10 bg-slate-900 lg:hidden"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 36 }}
              onTouchEnd={handleTouchEnd}
              onTouchStart={handleTouchStart}
            >
              <SidebarContent onClose={closeSidebar} />
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </>
  )
}
