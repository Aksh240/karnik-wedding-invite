import { AnimatePresence, motion, useScroll } from 'framer-motion'
import { useEffect, useState } from 'react'

const links = [
  { id: 'events', label: 'પ્રસંગો' },
  { id: 'venues', label: 'સ્થળ' },
  { id: 'family', label: 'પરિવાર' },
]

export function FloatingNav() {
  const { scrollY } = useScroll()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    return scrollY.on('change', (y) => {
      setVisible(y > 320)
    })
  }, [scrollY])

  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 50, opacity: 0 }}
          transition={{ duration: 0.28 }}
          aria-label="Quick Navigation"
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1 chamfer-sm border border-gold/55 bg-emerald-deep/95 px-2.5 py-1.5 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.6)]"
        >
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="h-7 w-7 rounded-full text-gold text-xs font-sacred hover:bg-gold/15 cursor-pointer"
            title="Top"
          >
            શ્રી
          </button>
          <span className="h-3.5 w-px bg-gold/30" />
          {links.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              className="rounded-full px-3 py-1 text-xs font-medium text-ivory/85 hover:bg-gold/20 hover:text-gold-light transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </motion.nav>
      )}
    </AnimatePresence>
  )
}
