import { useState } from 'react'
import { AudioToggle } from './components/AudioToggle'
import { CountdownSection } from './components/CountdownSection'
import { EventsTimelineSection } from './components/EventsTimelineSection'
import { FamilySection } from './components/FamilySection'
import { FloatingNav } from './components/FloatingNav'
import { GoldDustCanvas } from './components/GoldDustCanvas'
import { HeroSection } from './components/HeroSection'
import { KPMonogram } from './components/KPMonogram'
import { LotusSealEntrance } from './components/LotusSealEntrance'
import { ScrollProgress } from './components/ScrollProgress'
import { VenuesSection } from './components/VenuesSection'
import { coupleProfile, weddingMeta } from './data/content'

export default function App() {
  const [showEntrance, setShowEntrance] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true
    const params = new URLSearchParams(window.location.search)
    return params.get('skip') !== '1'
  })

  return (
    <div
      className={`relative min-h-svh bg-emerald-deep text-ivory ${
        showEntrance ? 'h-svh overflow-hidden' : ''
      }`}
    >
      <ScrollProgress />
      <GoldDustCanvas />

      <HeroSection />
      <CountdownSection />
      <EventsTimelineSection />
      <VenuesSection />
      <FamilySection />

      <footer className="border-t border-gold/25 bg-emerald-deep px-4 pt-12 pb-24 text-center space-y-3">
        <KPMonogram size={68} className="mx-auto" />
        <p className="font-display text-2xl text-gold-light">
          {coupleProfile.groom.shortGu} &amp; {coupleProfile.bride.shortGu}
        </p>
        <p className="text-xs text-ivory/75">
          {coupleProfile.groom.nameEn} &amp; {coupleProfile.bride.nameEn} · {weddingMeta.weddingDayEn}
        </p>
        <p className="font-sacred text-xs text-gold/80">॥ શુભમ્ ભવતુ ॥</p>
      </footer>

      <FloatingNav />

      <div className="fixed bottom-4 right-4 z-40">
        <AudioToggle compact />
      </div>

      {showEntrance && <LotusSealEntrance onOpened={() => setShowEntrance(false)} />}
    </div>
  )
}
