import { Suspense, lazy } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Briefcase, Compass, Download, Mail, MapPin } from 'lucide-react'
import { resumeData } from '../../data/resumeData'
import { useMotionPreferences } from '../../hooks/useMotionPreferences'
import { MagneticButton } from '../ui/MagneticButton'
import { WebGLErrorBoundary } from '../ui/WebGLErrorBoundary'

const HeroBackdrop3D = lazy(() => import('../three/HeroBackdrop3D'))

export function HeroProtagonist({ onExplore, onContact }) {
  const { useLightweight } = useMotionPreferences()

  return (
    <section
      id="protagonist"
      data-chapter="protagonist"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-16 px-4 sm:px-8"
    >
      {/* 3D Crimson Monolith Chamber on desktop, lightweight atmospheric crimson gradient on mobile */}
      {!useLightweight ? (
        <WebGLErrorBoundary
          fallback={
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_72%_35%,rgba(255,36,50,0.22)_0%,rgba(20,8,12,0.55)_42%,#050507_78%)] hex-grid-bg"
            />
          }
        >
          <Suspense
            fallback={
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(255,36,50,0.2),transparent_55%)]" />
            }
          >
            <HeroBackdrop3D />
          </Suspense>
        </WebGLErrorBoundary>
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_72%_28%,rgba(255,36,50,0.24)_0%,rgba(18,8,11,0.55)_42%,#050507_78%)] hex-grid-bg"
        />
      )}

      {/* Atmospheric Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050507]/70 via-transparent to-[#050507]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050507]/85 via-[#050507]/45 to-transparent"
      />

      {/* Foreground Editorial Content */}
      <div className="relative z-10 mx-auto max-w-7xl w-full">
        <div className="max-w-4xl">
          {/* Chapter Tag */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="inline-flex items-center gap-3 bg-[#0a090d]/85 px-4 py-2 border border-white/15 border-l-2 border-l-[#ff2432] backdrop-blur-md mb-6"
          >
            <span className="h-1.5 w-1.5 bg-[#ff2432] shadow-[0_0_10px_#ff2432]" />
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[#ff6b74]">
              Chapter 01 // The Protagonist
            </span>
          </motion.div>

          {/* Massive Condensed Cinema Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-6xl sm:text-8xl lg:text-[6.6rem] leading-[0.92] tracking-[0.04em] text-metallic"
          >
            ENGINEERING IDEAS{' '}
            <span className="text-crimson-gradient">INTO REALITY.</span>
          </motion.h1>

          {/* Protagonist Identity Strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm sm:text-base text-[#d1d5db] border-y border-white/12 py-4"
          >
            <div className="flex items-center gap-3">
              <span className="font-display text-2xl sm:text-3xl tracking-[0.08em] text-white">
                {resumeData.brand.title}
              </span>
              <span className="bg-[#ff2432]/18 px-2.5 py-1 text-[11px] font-mono-tech uppercase tracking-[0.18em] text-[#ff6b74] border border-[#ff2432]/45">
                {resumeData.brand.role}
              </span>
            </div>

            <span className="hidden sm:inline-block h-4 w-px bg-white/15" />

            <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs uppercase tracking-[0.12em] text-[#b4bac5]">
              <MapPin className="h-3.5 w-3.5 text-[#ff2432]" />
              {resumeData.brand.location}
            </span>

            <span className="hidden sm:inline-block h-4 w-px bg-white/15" />

            <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs uppercase tracking-[0.12em] text-[#b4bac5]">
              <Briefcase className="h-3.5 w-3.5 text-[#ff2432]" />
              {resumeData.brand.experience} Experience
            </span>
          </motion.div>

          {/* Narrative Summary */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#b4bac5]"
          >
            {resumeData.protagonist.focusSummary}
          </motion.p>

          {/* Animated Magnetic CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.56 }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton variant="primary" onClick={onExplore}>
              <Compass className="h-4 w-4" />
              Explore My Journey
            </MagneticButton>

            <MagneticButton
              variant="secondary"
              href={resumeData.brand.resumePdfPath}
              download="Mahimon_PM_Resume.pdf"
            >
              <Download className="h-4 w-4 text-[#ff4d57]" />
              Download Résumé
            </MagneticButton>

            <MagneticButton variant="ghost" onClick={onContact}>
              <Mail className="h-4 w-4 text-[#ff2432]" />
              Contact Me
            </MagneticButton>
          </motion.div>
        </div>

        {/* Sharp Editorial Architectural Metadata Grid */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7 }}
          className="mt-14 lg:mt-18 grid grid-cols-2 lg:grid-cols-4 border border-white/12 bg-[#070609]/80 backdrop-blur-md divide-y lg:divide-y-0 lg:divide-x divide-white/12"
        >
          {resumeData.protagonist.highlights.map((item, idx) => (
            <div key={item.label} className="px-5 py-4 sm:py-5">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#ff4d57]">
                0{idx + 1} // {item.label}
              </p>
              <p className="mt-1.5 text-sm sm:text-[15px] font-medium text-[#f3f4f6]">
                {item.value}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Prompt */}
      <motion.button
        type="button"
        onClick={onExplore}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-1.5 text-[10px] font-mono-tech uppercase tracking-[0.3em] text-[#8d95a3] hover:text-[#ff4d57] transition-colors cursor-pointer"
        aria-label="Scroll to Chapter 02"
      >
        <span>Scroll</span>
        <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#ff2432]" />
      </motion.button>
    </section>
  )
}
