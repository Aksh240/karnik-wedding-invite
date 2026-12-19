import { motion } from 'framer-motion'
import { ExternalLink, Home, MapPin, Phone } from 'lucide-react'
import { venueInfo } from '../data/content'

export function VenuesSection() {
  return (
    <section id="venues" className="px-4 py-14 bg-[#04120f]">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75 }}
        className="max-w-[460px] mx-auto space-y-5"
      >
        <header className="text-center space-y-2">
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold">
            Venues &amp; Stay
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-ivory">
            ॥ શુભ સ્થળ ॥
          </h2>
          <div className="gold-divider mx-auto w-24 pt-1" />
        </header>

        <div className="royal-card p-5 space-y-4">
          {/* Hotel Het Palace Showcase Photo */}
          <div className="relative overflow-hidden chamfer-sm border border-gold/35 aspect-[16/10] bg-emerald-deep">
            <img
              src="./images/hotel-het-palace.webp"
              alt="Hotel Het Palace, Trapaj"
              className="w-full h-full object-cover object-[center_42%]"
              loading="lazy"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-emerald-deep/75 via-transparent to-transparent" />
            <span className="pointer-events-none absolute bottom-2 left-3 text-[11px] font-medium tracking-wider text-gold-light uppercase">
              Trapaj · Bhavnagar
            </span>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="h-5 w-5 text-gold shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-[11px] uppercase tracking-wider text-gold">
                {venueInfo.mainVenueTitleEn}
              </p>
              <h3 className="font-serif text-xl font-semibold text-ivory">
                {venueInfo.nameGu}
              </h3>
              <p className="text-xs text-ivory/80 leading-relaxed">
                {venueInfo.addressEn}
              </p>
            </div>
          </div>

          <a
            href={venueInfo.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 chamfer-sm bg-gold px-4 py-2.5 text-xs font-semibold text-emerald-deep hover:bg-gold-light transition-colors"
          >
            <span>Open in Google Maps</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="royal-card p-5 space-y-1">
          <p className="text-[11px] uppercase tracking-wider text-gold">
            Wedding Venue · Borla
          </p>
          <p className="font-serif text-base text-ivory">
            {venueInfo.lagnaVenueHostGu}
          </p>
        </div>

        <div className="royal-card p-5 space-y-3">
          <div className="flex items-start gap-3">
            <Home className="h-4 w-4 text-gold shrink-0 mt-1" />
            <div className="space-y-1">
              <p className="text-[11px] uppercase tracking-wider text-gold">
                Host Residence · Ahmedabad
              </p>
              <p className="text-sm text-ivory/90">{venueInfo.residenceAddressGu}</p>
            </div>
          </div>

          <a
            href={`tel:${venueInfo.contactPhone}`}
            className="inline-flex items-center gap-2 chamfer-sm border border-gold/45 bg-emerald-deep px-4 py-2 text-xs font-medium text-gold-light hover:border-gold transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>Call Host · +91 93749 40203</span>
          </a>
        </div>
      </motion.div>
    </section>
  )
}
