import { Volume2, VolumeX } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

const AUDIO_SRC = './audio/laal-ishq.mp3'
const LOOP_START_SEC = 60 // 1:00
const LOOP_END_SEC = 120  // 2:00
const BASE_VOLUME = 0.55
const FADE_SEC = 1.5

/**
 * Plays a clean 1:00–2:00 excerpt of Laal Ishq (Instrumental) in a smooth
 * cross-faded loop, with automatic fallback to a gentle Web Audio Tanpura drone.
 */
export function AudioToggle({ compact = false }: { compact?: boolean }) {
  const { t } = useTranslation()
  const [playing, setPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const ctxRef = useRef<AudioContext | null>(null)
  const masterGainRef = useRef<GainNode | null>(null)

  async function startSynthFallback() {
    if (!ctxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      const ctx = new AudioCtx()
      const master = ctx.createGain()
      master.gain.setValueAtTime(0.001, ctx.currentTime)
      master.connect(ctx.destination)

      const freqs = [138.59, 207.65, 277.18]
      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator()
        const oscGain = ctx.createGain()
        osc.type = idx === 1 ? 'triangle' : 'sine'
        osc.frequency.setValueAtTime(freq, ctx.currentTime)
        oscGain.gain.setValueAtTime(idx === 0 ? 0.25 : 0.12, ctx.currentTime)
        osc.connect(oscGain)
        oscGain.connect(master)
        osc.start()
      })

      ctxRef.current = ctx
      masterGainRef.current = master
    }

    if (ctxRef.current.state === 'suspended') {
      await ctxRef.current.resume()
    }
    if (masterGainRef.current && ctxRef.current) {
      masterGainRef.current.gain.cancelScheduledValues(ctxRef.current.currentTime)
      masterGainRef.current.gain.linearRampToValueAtTime(0.14, ctxRef.current.currentTime + 0.8)
    }
  }

  function stopSynthFallback() {
    if (ctxRef.current && masterGainRef.current) {
      masterGainRef.current.gain.cancelScheduledValues(ctxRef.current.currentTime)
      masterGainRef.current.gain.linearRampToValueAtTime(0.0001, ctxRef.current.currentTime + 0.4)
      setTimeout(() => {
        if (ctxRef.current && ctxRef.current.state === 'running') {
          void ctxRef.current.suspend()
        }
      }, 420)
    }
  }

  async function toggleAudio(forcePlay?: boolean) {
    const shouldPlay = forcePlay ?? !playing

    if (shouldPlay) {
      const audio = audioRef.current
      if (audio) {
        try {
          if (audio.currentTime < LOOP_START_SEC || audio.currentTime >= LOOP_END_SEC) {
            audio.currentTime = LOOP_START_SEC
          }
          audio.volume = BASE_VOLUME
          await audio.play()
          setPlaying(true)
          return
        } catch {
          // Fallback to Web Audio Tanpura drone
        }
      }

      try {
        await startSynthFallback()
        setPlaying(true)
      } catch {
        setPlaying(false)
      }
    } else {
      if (audioRef.current) {
        audioRef.current.pause()
      }
      stopSynthFallback()
      setPlaying(false)
    }
  }

  useEffect(() => {
    const audioEl = audioRef.current

    const handleTimeUpdate = () => {
      if (!audioEl || audioEl.paused) return
      const now = audioEl.currentTime

      if (now >= LOOP_END_SEC || now < LOOP_START_SEC - 0.5) {
        audioEl.currentTime = LOOP_START_SEC
        audioEl.volume = 0.05
        return
      }

      // Smooth fade-in right after LOOP_START_SEC
      if (now < LOOP_START_SEC + FADE_SEC) {
        const ratio = Math.max(0, Math.min(1, (now - LOOP_START_SEC) / FADE_SEC))
        audioEl.volume = Math.max(0.05, ratio * BASE_VOLUME)
      } else if (now > LOOP_END_SEC - FADE_SEC) {
        // Smooth fade-out right before LOOP_END_SEC
        const ratio = Math.max(0, Math.min(1, (LOOP_END_SEC - now) / FADE_SEC))
        audioEl.volume = Math.max(0.05, ratio * BASE_VOLUME)
      } else {
        audioEl.volume = BASE_VOLUME
      }
    }

    const handleLoadedMetadata = () => {
      if (audioEl && audioEl.currentTime < LOOP_START_SEC) {
        try {
          audioEl.currentTime = LOOP_START_SEC
        } catch {
          // ignore on older browsers
        }
      }
    }

    const onStartMusic = () => {
      void toggleAudio(true)
    }

    audioEl?.addEventListener('timeupdate', handleTimeUpdate)
    audioEl?.addEventListener('loadedmetadata', handleLoadedMetadata)
    window.addEventListener('kankotri:start-music', onStartMusic)

    return () => {
      audioEl?.removeEventListener('timeupdate', handleTimeUpdate)
      audioEl?.removeEventListener('loadedmetadata', handleLoadedMetadata)
      window.removeEventListener('kankotri:start-music', onStartMusic)
      audioEl?.pause()
      if (ctxRef.current) {
        void ctxRef.current.close()
        ctxRef.current = null
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <>
      <audio ref={audioRef} src={AUDIO_SRC} preload="none" />
      <button
        type="button"
        onClick={() => void toggleAudio()}
        aria-label={playing ? t('audio.pause') : t('audio.play')}
        title={playing ? t('audio.pause') : t('audio.play')}
        className={`inline-flex items-center gap-2 rounded-full border border-gold/45 bg-emerald-deep/90 text-gold-light backdrop-blur-md transition-colors hover:border-gold cursor-pointer shadow-lg ${
          compact ? 'p-2.5 text-xs' : 'px-3.5 py-2 text-xs font-medium'
        }`}
      >
        {playing ? (
          <Volume2 className="h-4 w-4 text-gold" />
        ) : (
          <VolumeX className="h-4 w-4 text-ivory/70" />
        )}
        {!compact && <span>{playing ? t('audio.pause') : t('audio.play')}</span>}
      </button>
    </>
  )
}
