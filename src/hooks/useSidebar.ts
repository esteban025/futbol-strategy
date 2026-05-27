import { useCallback, useState, type TouchEvent } from 'react'

const SWIPE_CLOSE_THRESHOLD = 60

export function useSidebar() {
  const [isOpen, setIsOpen] = useState(false)
  const [touchStartX, setTouchStartX] = useState<number | null>(null)

  const openSidebar = useCallback(() => setIsOpen(true), [])
  const closeSidebar = useCallback(() => setIsOpen(false), [])
  const toggleSidebar = useCallback(() => setIsOpen((current) => !current), [])

  const handleTouchStart = useCallback((event: TouchEvent) => {
    setTouchStartX(event.touches[0]?.clientX ?? null)
  }, [])

  const handleTouchEnd = useCallback(
    (event: TouchEvent) => {
      if (touchStartX === null) {
        return
      }

      const touchEndX = event.changedTouches[0]?.clientX ?? touchStartX

      if (touchStartX - touchEndX > SWIPE_CLOSE_THRESHOLD) {
        closeSidebar()
      }

      setTouchStartX(null)
    },
    [closeSidebar, touchStartX],
  )

  return {
    isOpen,
    openSidebar,
    closeSidebar,
    toggleSidebar,
    handleTouchStart,
    handleTouchEnd,
  }
}
