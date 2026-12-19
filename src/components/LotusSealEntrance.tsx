import { motion } from 'framer-motion'
import { useState } from 'react'
import { coupleProfile } from '../data/content'
import { getGuestGreeting } from '../utils/greeting'
import { KPMonogram } from './KPMonogram'

interface LotusSealEntranceProps {
  onOpened: () => void
}

const SPARKLES = Array.from({ length: 14 }, (_, i) => {
  const angle = (i / 14) * Math.PI * 2
  const dist = 90 + (i % 3) * 45
  return {
    id: i,
    tx: Math.cos(angle) * dist,
    ty: Math.sin(angle) * dist,
    size: i % 2 === 0 ? 6 : 4,
    delay: (i % 4) * 0.04,
  }
})

export function LotusSealEntrance({ onOpened }: LotusSealEntranceProps) {
  const guest = getGuestGreeting('આપ સૌ સ્નેહીજનો')
  const [opening, setOpening] = useState(false)

  function handleOpen() {
    if (opening) return
    setOpening(true)
    window.dispatchEvent(new CustomEvent('kankotri:start-music'))
    setTimeout(() => {
      onOpened()
    }, 2400)
  }

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden select-none"
      style={{ perspective: '1400px' }}
    >
      {/* Left Royal Emerald Haveli Door */}
      <motion.div
        initial={false}
        animate={opening ? { x: '-102%', rotateY: 72 } : { x: '0%', rotateY: 0 }}
        transition={{ duration: 2.0, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: 'left center', backfaceVisibility: 'hidden' }}
        className={`absolute inset-y-0 left-0 w-[calc(50%+1px)] bg-gradient-to-r from-[#04120f] via-emerald-deep to-emerald-royal shadow-[inset_-12px_0_30px_rgba(0,0,0,0.45)] overflow-hidden ${
          opening ? 'border-r border-gold/55' : ''
        }`}
      >
        <div className="pointer-events-none absolute inset-y-6 left-3 right-0 rounded-l-3xl border-y border-l border-gold/25" />
        <div className="pointer-events-none absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 w-[340px] h-[340px] rounded-full border border-gold/20 opacity-45" />
      </motion.div>

      {/* Right Royal Emerald Haveli Door */}
      <motion.div
        initial={false}
        animate={opening ? { x: '102%', rotateY: -72 } : { x: '0%', rotateY: 0 }}
        transition={{ duration: 2.0, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: 'right center', backfaceVisibility: 'hidden' }}
        className={`absolute inset-y-0 right-0 w-[calc(50%+1px)] bg-gradient-to-l from-[#04120f] via-emerald-deep to-emerald-royal shadow-[inset_12px_0_30px_rgba(0,0,0,0.45)] overflow-hidden ${
          opening ? 'border-l border-gold/55' : ''
        }`}
      >
        <div className="pointer-events-none absolute inset-y-6 right-3 left-0 rounded-r-3xl border-y border-r border-gold/25" />
        <div className="pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 w-[340px] h-[340px] rounded-full border border-gold/20 opacity-45" />
      </motion.div>

      {opening && (
        <motion.div
          initial={{ scaleY: 0, opacity: 0.9 }}
          animate={{ scaleY: 1, opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-1.5 bg-gradient-to-b from-transparent via-gold-light to-transparent shadow-[0_0_28px_rgba(205,228,218,0.95)]"
        />
      )}

      <div className="relative z-10 h-full w-full flex items-center justify-center px-4 py-6">
        <motion.svg
          viewBox="0 0 400 400"
          initial={false}
          animate={
            opening
              ? { scale: 1.35, opacity: 0, rotate: 45 }
              : { rotate: 360, opacity: 0.08 }
          }
          transition={
            opening
              ? { duration: 1.1, ease: 'easeOut' }
              : { duration: 140, repeat: Infinity, ease: 'linear' }
          }
          className="pointer-events-none absolute w-[460px] h-[460px] text-gold"
          aria-hidden="true"
        >
          <circle cx="200" cy="200" r="180" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="6 6" />
          <circle cx="200" cy="200" r="135" fill="none" stroke="currentColor" strokeWidth="1" />
          {Array.from({ length: 12 }).map((_, i) => (
            <ellipse
              key={i}
              cx="200"
              cy="70"
              rx="16"
              ry="45"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              transform={`rotate(${i * 30} 200 200)`}
            />
          ))}
        </motion.svg>

        <motion.div
          initial={false}
          animate={
            opening
              ? { opacity: 0, scale: 0.92, y: -10 }
              : { opacity: 1, scale: 1, y: 0 }
          }
          transition={{ duration: 0.65, delay: opening ? 0.12 : 0, ease: 'easeOut' }}
          className="relative w-full max-w-[390px] chamfer-card border border-gold/45 bg-emerald-deep p-6 sm:p-8 text-center shadow-[0_24px_70px_rgba(0,0,0,0.65)]"
        >
          <div className="space-y-4">
            <p className="font-sacred text-sm text-gold tracking-wide">
              ॥ શ્રી ગણેશાય નમઃ ॥
            </p>

            <div className="space-y-0.5">
              <p className="text-[11px] uppercase tracking-[0.22em] text-ivory/65">
                Cordially Inviting
              </p>
              <p className="font-serif text-lg sm:text-xl text-gold-light">
                {guest.name}
              </p>
            </div>

            <div className="mx-auto w-24 h-24 chamfer-sm p-1 bg-gradient-to-tr from-gold via-gold-light to-gold/50 shadow-[0_0_24px_rgba(212,175,55,0.35)]">
              <img
                src="./images/couple-portrait.jpg"
                alt="Karnik & Pratibha"
                className="w-full h-full chamfer-sm object-cover object-top"
              />
            </div>

            <div className="space-y-1">
              <p className="text-[11px] uppercase tracking-[0.25em] text-gold/85">
                Shubh Vivah
              </p>
              <h1 className="font-display text-4xl sm:text-5xl text-ivory leading-tight">
                {coupleProfile.groom.shortGu}{' '}
                <span className="font-serif text-gold text-3xl">&amp;</span>{' '}
                {coupleProfile.bride.shortGu}
              </h1>
            </div>

            <p className="text-xs text-ivory/75 tracking-wider">
              Tuesday, 2nd February 2027
            </p>

            <div className="pt-2 flex flex-col items-center gap-3">
              <div className="relative">
                {opening &&
                  SPARKLES.map((sp) => (
                    <motion.span
                      key={sp.id}
                      initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                      animate={{ x: sp.tx, y: sp.ty, scale: 0, opacity: 0 }}
                      transition={{ duration: 1.2, delay: sp.delay, ease: 'easeOut' }}
                      style={{ width: sp.size, height: sp.size }}
                      className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-light shadow-[0_0_10px_#cde4da]"
                    />
                  ))}

                <motion.button
                  type="button"
                  onClick={handleOpen}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.92 }}
                  animate={opening ? { rotate: 90, scale: 0.85 } : { rotate: 0, scale: 1 }}
                  transition={{ duration: 0.6 }}
                  className="relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-emerald-royal via-emerald-deep to-[#04120f] shadow-[0_0_32px_rgba(212,175,55,0.35)] cursor-pointer focus:outline-none"
                  aria-label="Open Wedding Invitation"
                >
                  <motion.span
                    animate={{ scale: [1, 1.24, 1], opacity: [0.55, 0, 0.55] }}
                    transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                    className="pointer-events-none absolute inset-0 rounded-full border border-gold/70"
                  />
                  <KPMonogram size={88} showTapHint />
                </motion.button>
              </div>

              <button
                type="button"
                onClick={handleOpen}
                className="chamfer-sm border border-gold/50 bg-gold/15 px-6 py-2 text-xs font-medium text-gold-light hover:bg-gold/25 transition-colors cursor-pointer"
              >
                નિમંત્રણ ખોલો
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
