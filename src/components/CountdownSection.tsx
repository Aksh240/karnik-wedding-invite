import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { weddingMeta } from '../data/content'
import { toGujaratiDigits } from '../utils/gujarati'

function getTimeLeft() {
  const diff = new Date(weddingMeta.targetDateIso).getTime() - Date.now()
  if (diff <= 0) {
    return { done: true, days: 0, hours: 0, mins: 0, secs: 0 }
  }
  return {
    done: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    mins: Math.floor((diff / (1000 * 60)) % 60),
    secs: Math.floor((diff / 1000) % 60),
  }
}

export function CountdownSection() {
  const [time, setTime] = useState(getTimeLeft)

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft()), 1000)
    return () => clearInterval(id)
  }, [])

  const items = [
    { val: time.days, label: 'Days' },
    { val: time.hours, label: 'Hours' },
    { val: time.mins, label: 'Mins' },
    { val: time.secs, label: 'Secs' },
  ]

  return (
    <section className="px-4 py-10 bg-[#04120f] border-y border-gold/20">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="max-w-[460px] mx-auto text-center space-y-4"
      >
        <div className="space-y-1">
          <p className="text-[11px] uppercase tracking-[0.26em] text-gold">
            Counting Down To
          </p>
          <h2 className="font-serif text-2xl text-ivory">હસ્ત મેળાપ</h2>
        </div>

        {time.done ? (
          <p className="font-display text-2xl text-gold-light">
            આજે શુભ લગ્ન છે!
          </p>
        ) : (
          <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
            {items.map((item) => (
              <div
                key={item.label}
                className="chamfer-sm border border-gold/35 bg-emerald-royal/75 py-3 px-2 backdrop-blur-xs"
              >
                <p className="font-display text-2xl sm:text-3xl text-gold-light">
                  {toGujaratiDigits(item.val, true)}
                </p>
                <p className="text-[10px] uppercase tracking-wider text-ivory/75 mt-0.5">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </section>
  )
}
