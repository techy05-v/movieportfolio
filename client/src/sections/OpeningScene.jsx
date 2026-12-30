import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FastForward } from 'lucide-react'
import { resumeData } from '../data/resumeData'
import { useMotionPreferences } from '../hooks/useMotionPreferences'

export function OpeningScene({ onComplete }) {
  const { reducedMotion } = useMotionPreferences()
  const [step, setStep] = useState(0)

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        onComplete()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onComplete])

  useEffect(() => {
    if (reducedMotion) {
      const quickTimer = window.setTimeout(() => onComplete(), 1400)
      return () => window.clearTimeout(quickTimer)
    }

    const timings = [
      { delay: 1650, next: 1 },
      { delay: 3300, next: 2 },
      { delay: 4950, next: 3 },
      { delay: 7300, next: 4 },
    ]

    const timers = timings.map(({ delay, next }) =>
      window.setTimeout(() => {
        if (next === 4) {
          onComplete()
        } else {
          setStep(next)
        }
      }, delay)
    )

    return () => timers.forEach((t) => window.clearTimeout(t))
  }, [onComplete, reducedMotion])

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#050507] px-6 text-center select-none"
      role="dialog"
      aria-modal="true"
      aria-label="Opening sequence"
    >
      {/* Subtle Ambient Crimson Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[680px] bg-[radial-gradient(ellipse_at_center,rgba(255,36,50,0.16)_0%,transparent_70%)] blur-3xl"
      />

      {/* Minimal Centered Sequential Reveal */}
      <div className="relative z-10 max-w-4xl w-full flex flex-col items-center justify-center min-h-[220px]">
        <AnimatePresence mode="wait">
          {step < 3 ? (
            <motion.div
              key={`line-${step}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-3"
            >
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.34em] text-[#ff4d57]">
                0{step + 1} / 03
              </p>
              <h1 className="font-display text-4xl sm:text-6xl md:text-7xl tracking-[0.06em] text-metallic leading-none">
                {resumeData.introLines[step]}
              </h1>
            </motion.div>
          ) : (
            <motion.div
              key="title-reveal"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4"
            >
              <div className="mx-auto h-px w-36 bg-gradient-to-r from-transparent via-[#ff2432] to-transparent" />
              <h1 className="font-display text-6xl sm:text-8xl md:text-9xl tracking-[0.1em] text-metallic leading-none">
                {resumeData.brand.title}
              </h1>
              <p className="font-mono-tech text-xs sm:text-sm uppercase tracking-[0.42em] text-[#ff4d57]">
                {resumeData.brand.role}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Progress & Skip Intro */}
      <div className="absolute bottom-12 left-0 right-0 z-20 flex flex-col items-center gap-4">
        <div className="flex items-center gap-2" aria-hidden="true">
          {[0, 1, 2, 3].map((dot) => (
            <span
              key={dot}
              className={`h-[2px] transition-all duration-400 ${
                step === dot
                  ? 'w-10 bg-[#ff2432]'
                  : step > dot
                  ? 'w-4 bg-white/40'
                  : 'w-2 bg-white/15'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={onComplete}
          className="group inline-flex items-center gap-2 bg-black/70 px-5 py-2 text-[11px] font-mono-tech uppercase tracking-[0.22em] text-[#d1d5db] border border-white/15 transition-all hover:border-[#ff2432] hover:text-white cursor-pointer"
        >
          <span>Skip Intro</span>
          <FastForward className="h-3.5 w-3.5 text-[#ff2432] transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>
    </motion.div>
  )
}
