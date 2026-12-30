import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { resumeData } from './data/resumeData'
import { useMotionPreferences } from './hooks/useMotionPreferences'
import { soundtrackEngine } from './utils/soundtrackEngine'
import { CinematicHUD } from './components/ui/CinematicHUD'
import { OpeningScene } from './sections/OpeningScene'
import { HeroProtagonist } from './sections/HeroProtagonist'
import { OriginStory } from './sections/OriginStory'
import { ArsenalSection } from './sections/ArsenalSection'
import { JourneySection } from './sections/JourneySection'
import { MissionsSection } from './sections/MissionsSection'
import { FoundationSection } from './sections/FoundationSection'
import { BeyondWorkSection } from './sections/BeyondWorkSection'
import { FinalScene } from './sections/FinalScene'

gsap.registerPlugin(ScrollTrigger)

export function App() {
  const { reducedMotion, useLightweight } = useMotionPreferences()
  const [showIntro, setShowIntro] = useState(true)
  const [activeChapter, setActiveChapter] = useState('protagonist')
  const [soundEnabled, setSoundEnabled] = useState(false)
  const lenisRef = useRef(null)
  const spotlightRef = useRef(null)

  useEffect(() => {
    if (reducedMotion || showIntro) return

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    })

    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)

    const raf = (time) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    const refreshTimeout = window.setTimeout(() => {
      ScrollTrigger.refresh()
    }, 300)

    return () => {
      window.clearTimeout(refreshTimeout)
      gsap.ticker.remove(raf)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [reducedMotion, showIntro])

  useEffect(() => {
    if (showIntro) return
    const sections = Array.from(document.querySelectorAll('section[data-chapter]'))
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const chapterId = entry.target.getAttribute('data-chapter')
            if (chapterId) setActiveChapter(chapterId)
          }
        })
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.05 }
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [showIntro])

  useEffect(() => {
    if (useLightweight) return
    const handlePointerMove = (e) => {
      if (!spotlightRef.current) return
      spotlightRef.current.style.transform = `translate3d(${e.clientX - 220}px, ${e.clientY - 220}px, 0)`
    }
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', handlePointerMove)
  }, [useLightweight])

  useEffect(() => {
    return () => {
      soundtrackEngine.stop()
    }
  }, [])

  const handleToggleSound = useCallback(() => {
    const next = soundtrackEngine.toggle()
    setSoundEnabled(next)
  }, [])

  const handleNavigate = useCallback((sectionId) => {
    const target = document.getElementById(sectionId)
    if (!target) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: 0, duration: 1.25 })
    } else {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false)
    window.scrollTo(0, 0)
  }, [])

  const handleReplayIntro = useCallback(() => {
    window.scrollTo(0, 0)
    setShowIntro(true)
  }, [])

  return (
    <div className="relative min-h-screen bg-[#050507] text-[#eceef2]">
      <div className="film-grain" aria-hidden="true" />

      {!useLightweight && (
        <div
          ref={spotlightRef}
          aria-hidden="true"
          className="pointer-events-none fixed top-0 left-0 z-30 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(255,36,50,0.09)_0%,transparent_68%)] will-change-transform transition-opacity duration-300"
        />
      )}

      <AnimatePresence>
        {showIntro && <OpeningScene onComplete={handleIntroComplete} />}
      </AnimatePresence>

      {!showIntro && (
        <CinematicHUD
          activeChapter={activeChapter}
          onNavigate={handleNavigate}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
          onReplayIntro={handleReplayIntro}
        />
      )}

      <main aria-label={`${resumeData.brand.title} — ${resumeData.brand.subtitle}`}>
        <HeroProtagonist
          onExplore={() => handleNavigate('origin')}
          onContact={() => handleNavigate('finale')}
        />

        <div className="mx-auto max-w-7xl px-8">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-white/12 to-transparent" />
        </div>

        <OriginStory />

        <div className="mx-auto max-w-7xl px-8">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-[#ff2432]/30 to-transparent" />
        </div>

        <ArsenalSection />

        <div className="mx-auto max-w-7xl px-8">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-white/12 to-transparent" />
        </div>

        <JourneySection />

        <div className="mx-auto max-w-7xl px-8">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-[#ff2432]/30 to-transparent" />
        </div>

        <MissionsSection />

        <div className="mx-auto max-w-7xl px-8">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-white/12 to-transparent" />
        </div>

        <FoundationSection />

        <div className="mx-auto max-w-7xl px-8">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-[#ff2432]/30 to-transparent" />
        </div>

        <BeyondWorkSection />

        <div className="mx-auto max-w-7xl px-8">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-[#ff2432]/35 to-transparent" />
        </div>

        <FinalScene />
      </main>
    </div>
  )
}

export default App
