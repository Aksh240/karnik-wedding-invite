import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { useState } from 'react'
import { familyDirectory, tahukoVerse } from '../data/content'
import { toGujaratiDigits } from '../utils/gujarati'

type PatrikaTab = 'snehadhin' | 'darshan' | 'dikri' | 'mosal'

const TABS: { id: PatrikaTab; label: string }[] = [
  { id: 'snehadhin', label: 'સ્નેહાધિન' },
  { id: 'darshan', label: 'દર્શનાભિલાષી' },
  { id: 'dikri', label: 'દિકરી-જમાઈ' },
  { id: 'mosal', label: 'મોસાળ · ભાણેજ' },
]

export function FamilySection() {
  const [activeTab, setActiveTab] = useState<PatrikaTab>('snehadhin')
  const [showAllSnehadhin, setShowAllSnehadhin] = useState(false)

  const visibleSnehadhin = showAllSnehadhin
    ? familyDirectory.snehAdhinMembersGu
    : familyDirectory.snehAdhinMembersGu.slice(0, 6)
  const remainingCount = familyDirectory.snehAdhinMembersGu.length - 6

  return (
    <section id="family" className="px-3 sm:px-4 py-12 sm:py-16 bg-emerald-deep">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.75 }}
        className="w-full max-w-[440px] mx-auto space-y-5"
      >
        <header className="text-center space-y-1.5">
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold">
            With Blessings &amp; Love
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-ivory">
            ॥ પરિવાર પત્રિકા ॥
          </h2>
          <div className="gold-divider mx-auto w-24 pt-1" />
        </header>

        <div className="ivory-patrika px-4 py-5 sm:p-6 space-y-4 text-center">
          <div className="space-y-1 border-b border-kumkum/20 pb-3.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-kumkum">
              ॥ નિમંત્રક ॥
            </p>
            <div className="space-y-0.5">
              {familyDirectory.nimantrakGu.map((person) => (
                <p
                  key={person}
                  className="font-serif text-[15px] sm:text-base font-semibold text-ink leading-snug"
                >
                  {person}
                </p>
              ))}
            </div>
          </div>

          <div className="space-y-1">
            <p className="text-[11px] font-bold text-emerald-royal">
              ॥ લિ. સ્નેહાધિન ॥
            </p>
            <p className="font-serif text-[13px] sm:text-sm font-semibold text-ink leading-snug text-balance">
              {familyDirectory.snehAdhinEldersGu}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Family Directory Groups"
            className="grid grid-cols-2 sm:flex sm:flex-wrap sm:justify-center gap-1.5 pt-1"
          >
            {TABS.map((tab) => {
              const isSelected = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`chamfer-sm px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer border ${
                    isSelected
                      ? 'bg-kumkum text-ivory border-kumkum shadow-xs'
                      : 'bg-ivory-soft text-ink/80 border-kumkum/20 hover:border-kumkum/50'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>

          <div className="min-h-[180px] rounded-xl bg-ivory-soft/70 border border-gold/30 px-3 py-3.5 text-center">
            <AnimatePresence mode="wait">
              {activeTab === 'snehadhin' && (
                <motion.div
                  key="snehadhin"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-2.5"
                >
                  <div className="grid grid-cols-1 gap-1 text-[13px] sm:text-sm text-ink/85 leading-snug">
                    {visibleSnehadhin.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowAllSnehadhin((v) => !v)}
                    className="inline-flex items-center gap-1 chamfer-sm border border-kumkum/35 bg-ivory px-3 py-1 text-[11px] font-semibold text-kumkum hover:bg-kumkum/5 transition-colors cursor-pointer"
                  >
                    <span>
                      {showAllSnehadhin
                        ? 'ઓછા નામ બતાવો'
                        : `બાકીના ${toGujaratiDigits(remainingCount)} સભ્યો જુઓ`}
                    </span>
                    {showAllSnehadhin ? (
                      <ChevronUp className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" />
                    )}
                  </button>
                </motion.div>
              )}

              {activeTab === 'darshan' && (
                <motion.div
                  key="darshan"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-1 text-[13px] sm:text-sm text-ink/85 leading-snug"
                >
                  <p className="text-xs font-bold text-kumkum mb-1.5">॥ દર્શનાભિલાષી ॥</p>
                  {familyDirectory.darshanabhilashiGu.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </motion.div>
              )}

              {activeTab === 'dikri' && (
                <motion.div
                  key="dikri"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-3 text-[13px] sm:text-sm text-ink/85 leading-snug"
                >
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-emerald-royal mb-1">॥ દિકરી - જમાઈ ॥</p>
                    {familyDirectory.dikriJamaiGu.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  <div className="space-y-1 pt-2 border-t border-kumkum/15">
                    <p className="text-xs font-bold text-kumkum mb-1">॥ હૃદયના તાંતણે બંધાયેલ ॥</p>
                    {familyDirectory.hridayNaTantneGu.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === 'mosal' && (
                <motion.div
                  key="mosal"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-3 text-[13px] sm:text-sm text-ink/85 leading-snug"
                >
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-kumkum mb-1">॥ મોસાળ પક્ષ ॥</p>
                    {familyDirectory.mosalPakshGu.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  <div className="space-y-1 pt-2 border-t border-kumkum/15">
                    <p className="text-xs font-bold text-emerald-royal mb-1">॥ ભાણેજ ॥</p>
                    {familyDirectory.bhanejGu.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <p className="text-xs font-medium text-ink/80 leading-relaxed">
            ॥ ફર્મ ॥ · {familyDirectory.firmGu}
          </p>

          <div className="chamfer-sm bg-ivory-soft border border-gold/45 px-3.5 py-3.5 space-y-1">
            <p className="text-xs font-bold text-kumkum">{tahukoVerse.titleGu}</p>
            <div className="font-serif text-[13px] sm:text-sm text-ink leading-relaxed">
              {tahukoVerse.linesGu.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <p className="text-xs font-bold text-emerald-royal pt-1">
              — {tahukoVerse.kidsGu}
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
