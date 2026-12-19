import { motion } from 'framer-motion'
import { CalendarPlus, ChevronDown } from 'lucide-react'
import { coupleProfile, deitiesGu, kankotriPoetry, weddingMeta } from '../data/content'
import { downloadIcsEvent } from '../utils/calendar'
import { getGuestGreeting } from '../utils/greeting'

export function HeroSection() {
  const guest = getGuestGreeting('આપ સૌ સ્નેહીજનો')

  function handleSaveDate() {
    downloadIcsEvent({
      title: 'શુભ વિવાહ | Karnik & Pratibha Wedding',
      description: kankotriPoetry.englishSummary,
      location: 'Hotel Het Palace, Trapaj / Borla, Bhavnagar',
      startIsoCompact: '20270202T123300',
      endIsoCompact: '20270202T223000',
      filename: 'karnik-pratibha-wedding',
    })
  }

  return (
    <section
      id="hero"
      className="relative min-h-svh flex flex-col items-center justify-center px-4 pt-12 pb-16 text-center overflow-hidden bg-gradient-to-b from-emerald-royal via-emerald-deep to-[#04120f]"
    >
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[520px] h-[260px] rounded-full bg-gold/10 blur-3xl" />

      <div className="relative z-10 w-full max-w-[460px] mx-auto space-y-6">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="space-y-2"
        >
          <p className="font-sacred text-base text-gold">॥ શ્રી ગણેશાય નમઃ ॥</p>
          <div className="flex flex-wrap justify-center gap-1.5">
            {deitiesGu.map((d) => (
              <span
                key={d}
                className="chamfer-sm border border-gold/30 bg-emerald-royal/75 px-3 py-0.5 font-sacred text-[11px] text-gold-light/90"
              >
                {d}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.12, duration: 0.55 }}
          className="space-y-1"
        >
          <p className="text-[11px] uppercase tracking-[0.22em] text-ivory/65">
            Warmly Welcoming
          </p>
          <p className="font-serif text-xl sm:text-2xl text-gold-light">
            {guest.name}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="royal-card p-5 sm:p-7 space-y-5"
        >
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold">
            ॥ મંગલ પરિણય ॥
          </p>

          {/* Cut-Corner Octagonal Royal Frame for Couple Portrait */}
          <div className="relative mx-auto w-full max-w-[280px] aspect-[5/6] chamfer-card p-1.5 border border-gold/55 bg-gradient-to-b from-gold/30 via-gold/10 to-emerald-deep/85 shadow-[0_16px_40px_rgba(0,0,0,0.55)]">
            <div className="relative w-full h-full overflow-hidden chamfer-card border border-gold/35">
              <motion.img
                src="./images/couple-portrait.jpg"
                alt="Karnik & Pratibha"
                initial={{ scale: 1.06 }}
                animate={{ scale: 1 }}
                transition={{ duration: 2.4, ease: 'easeOut' }}
                className="w-full h-full object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-emerald-deep/85 via-transparent to-transparent" />
              <p className="pointer-events-none absolute bottom-2.5 inset-x-0 text-center font-serif text-xs tracking-[0.2em] text-gold-light/95 uppercase">
                Karnik &amp; Pratibha
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <h1 className="font-display text-4xl sm:text-5xl text-ivory">
                {coupleProfile.groom.nameGu}
              </h1>
              <p className="text-xs text-ivory/75 mt-1 leading-relaxed">
                {coupleProfile.groom.lineageGu}
              </p>
            </div>

            <div className="flex items-center justify-center gap-3 py-1">
              <span className="h-px w-10 bg-gold/45" />
              <span className="font-serif italic text-xl text-gold">સંગ</span>
              <span className="h-px w-10 bg-gold/45" />
            </div>

            <div>
              <h2 className="font-display text-4xl sm:text-5xl text-ivory">
                {coupleProfile.bride.nameGu}
              </h2>
              <p className="text-xs text-ivory/75 mt-1 leading-relaxed">
                {coupleProfile.bride.lineageGu}
              </p>
            </div>
          </div>

          <div className="gold-divider" />

          <div className="space-y-2 text-center">
            <p className="font-sacred text-xs text-gold-light leading-relaxed">
              {kankotriPoetry.ganeshVerseGu.join(' ')}
            </p>
            <p className="text-xs sm:text-sm text-ivory/85 leading-relaxed">
              {kankotriPoetry.invitationBodyGu}
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.32, duration: 0.5 }}
          className="space-y-4"
        >
          <p className="text-xs sm:text-sm font-medium text-gold-light tracking-wide">
            {weddingMeta.vikramSamvatGu} · {weddingMeta.weddingDayEn}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleSaveDate}
              className="inline-flex items-center gap-2 chamfer-sm bg-gold px-5 py-2.5 text-xs font-semibold text-emerald-deep hover:bg-gold-light transition-colors cursor-pointer shadow-md"
            >
              <CalendarPlus className="h-3.5 w-3.5" />
              <span>Save the Date</span>
            </button>

            <a
              href="#events"
              className="inline-flex items-center gap-1.5 chamfer-sm border border-gold/45 bg-emerald-royal/75 px-5 py-2.5 text-xs font-medium text-ivory hover:border-gold transition-colors"
            >
              <span>Events</span>
              <ChevronDown className="h-3.5 w-3.5 text-gold" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
