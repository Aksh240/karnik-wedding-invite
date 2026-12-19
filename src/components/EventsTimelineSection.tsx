import { motion } from 'framer-motion'
import { CalendarPlus, Clock, MapPin, UserCheck } from 'lucide-react'
import { ceremonies, type CeremonyPin } from '../data/content'
import { downloadIcsEvent } from '../utils/calendar'

const day1Events = ceremonies.filter((c) => ['mandap', 'geet', 'garba'].includes(c.id))
const day2Order = ['jaan', 'hastmelap', 'satkar', 'bhojan']
const day2Events = day2Order
  .map((id) => ceremonies.find((c) => c.id === id))
  .filter((c): c is CeremonyPin => Boolean(c))

function CeremonyCard({ event, index }: { event: CeremonyPin; index: number }) {
  function handleCalendar() {
    downloadIcsEvent({
      title: `${event.titleGu} (${event.titleEn})`,
      description: event.verseGu,
      location: event.venueGu,
      startIsoCompact: event.calendarStart,
      endIsoCompact: event.calendarEnd,
      filename: `karnik-pratibha-${event.id}`,
    })
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75, delay: index * 0.08 }}
      className="relative pl-6"
    >
      <span className="absolute left-[-5px] top-6 h-2.5 w-2.5 rotate-45 bg-gold ring-4 ring-emerald-deep" />

      <div className="royal-card p-5 space-y-2.5">
        <div>
          <span className="text-[11px] font-medium text-gold uppercase tracking-wider">
            {event.dayLabelEn}
          </span>
          <h3 className="font-display text-2xl text-ivory mt-0.5">
            {event.titleGu}
          </h3>
        </div>

        <div className="space-y-1.5 pt-2 text-xs text-ivory/85 border-t border-gold/15">
          <div className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 text-gold shrink-0" />
            <span className="font-medium">{event.timeGu}</span>
          </div>

          <div className="flex items-start gap-2">
            <MapPin className="h-3.5 w-3.5 text-gold shrink-0 mt-0.5" />
            <span className="text-ivory/80">{event.venueGu}</span>
          </div>

          {event.hostGu && (
            <div className="flex items-start gap-2">
              <UserCheck className="h-3.5 w-3.5 text-gold-light shrink-0 mt-0.5" />
              <span className="text-gold-light/90">{event.hostGu}</span>
            </div>
          )}
        </div>

        <div className="pt-2 flex items-center justify-between gap-2">
          <span className="chamfer-sm border border-gold/25 bg-emerald-deep/75 px-3 py-1 text-[11px] text-ivory/75">
            {event.dressCodeEn}
          </span>

          <button
            type="button"
            onClick={handleCalendar}
            className="inline-flex items-center gap-1.5 chamfer-sm border border-gold/45 bg-gold/10 px-3 py-1 text-[11px] font-medium text-gold-light hover:bg-gold/25 transition-colors cursor-pointer"
          >
            <CalendarPlus className="h-3 w-3" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </motion.article>
  )
}

export function EventsTimelineSection() {
  return (
    <section
      id="events"
      className="px-4 py-14 bg-gradient-to-b from-emerald-deep via-[#08221d] to-emerald-deep"
    >
      <div className="max-w-[460px] mx-auto space-y-9">
        <header className="text-center space-y-2">
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold">
            Wedding Itinerary
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-ivory">
            ॥ માંગલિક પ્રસંગો ॥
          </h2>
          <div className="gold-divider mx-auto w-24 pt-1" />
        </header>

        <div className="space-y-4">
          <div className="chamfer-sm border border-gold/35 bg-emerald-royal/85 px-4 py-2.5 text-center">
            <p className="font-serif text-base font-semibold text-gold-light">
              Day 1 · Monday, 1st Feb 2027 (સોમવાર)
            </p>
          </div>

          <div className="relative border-l border-gold/40 ml-2 space-y-4">
            {day1Events.map((ev, i) => (
              <CeremonyCard key={ev.id} event={ev} index={i} />
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="chamfer-sm border border-gold/35 bg-emerald-royal/85 px-4 py-2.5 text-center">
            <p className="font-serif text-base font-semibold text-gold-light">
              Day 2 · Tuesday, 2nd Feb 2027 (મંગળવાર)
            </p>
          </div>

          <div className="relative border-l border-gold/40 ml-2 space-y-4">
            {day2Events.map((ev, i) => (
              <CeremonyCard key={ev.id} event={ev} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
