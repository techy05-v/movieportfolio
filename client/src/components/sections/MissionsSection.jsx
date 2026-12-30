import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight, CheckCircle2, Film, X } from 'lucide-react'
import { resumeData } from '../../data/resumeData'
import { useMotionPreferences } from '../../hooks/useMotionPreferences'

gsap.registerPlugin(ScrollTrigger)

function MissionPosterArt({ artType }) {
  const configs = {
    enterprise: {
      gradient: 'from-[#2a070c] via-[#0d080b] to-[#050507]',
      svg: (
        <svg viewBox="0 0 360 220" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="entRed" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff2432" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#7f1d1d" stopOpacity="0.15" />
            </linearGradient>
          </defs>
          {/* Three monolith server silhouettes */}
          <rect x="82" y="34" width="48" height="156" fill="#0d0a0d" stroke="#ff2432" strokeOpacity="0.45" />
          <rect x="103" y="48" width="6" height="128" fill="#ff2432" fillOpacity="0.85" />
          <rect x="150" y="20" width="60" height="170" fill="#100b0e" stroke="url(#entRed)" strokeWidth="1.4" />
          <rect x="176" y="36" width="8" height="138" fill="#ff2432" />
          <rect x="230" y="34" width="48" height="156" fill="#0d0a0d" stroke="#ff2432" strokeOpacity="0.45" />
          <rect x="251" y="48" width="6" height="128" fill="#ff2432" fillOpacity="0.85" />
          <ellipse cx="180" cy="190" rx="125" ry="14" fill="none" stroke="#ff2432" strokeOpacity="0.55" />
        </svg>
      ),
    },
    agromis: {
      gradient: 'from-[#28080c] via-[#0c080a] to-[#050507]',
      svg: (
        <svg viewBox="0 0 360 220" className="h-full w-full" aria-hidden="true">
          <polygon points="180,26 254,68 254,152 180,194 106,152 106,68" fill="#ff2432" fillOpacity="0.08" stroke="#ff2432" strokeOpacity="0.7" strokeWidth="1.5" />
          <polygon points="180,54 228,82 228,138 180,166 132,138 132,82" fill="none" stroke="#fca5a5" strokeOpacity="0.45" strokeDasharray="4 4" />
          <line x1="180" y1="26" x2="180" y2="194" stroke="#ff2432" strokeOpacity="0.25" />
          <line x1="106" y1="68" x2="254" y2="152" stroke="#ff2432" strokeOpacity="0.25" />
          <line x1="254" y1="68" x2="106" y2="152" stroke="#ff2432" strokeOpacity="0.25" />
          <circle cx="180" cy="110" r="8" fill="#ff2432" />
        </svg>
      ),
    },
    coffee: {
      gradient: 'from-[#24090c] via-[#0d090b] to-[#050507]',
      svg: (
        <svg viewBox="0 0 360 220" className="h-full w-full" aria-hidden="true">
          {[42, 82, 122, 162].map((r, i) => (
            <ellipse
              key={i}
              cx="180"
              cy="115"
              rx={r}
              ry={r * 0.44}
              fill="none"
              stroke={i % 2 === 0 ? '#ff2432' : '#d4d4d8'}
              strokeOpacity={0.5 - i * 0.08}
              strokeWidth="1.3"
            />
          ))}
          <path d="M 110 158 Q 180 38 250 158" fill="none" stroke="#ff4d57" strokeWidth="2" />
          <circle cx="180" cy="96" r="6" fill="#fecaca" />
        </svg>
      ),
    },
    incentive: {
      gradient: 'from-[#2b080e] via-[#0b070a] to-[#050507]',
      svg: (
        <svg viewBox="0 0 360 220" className="h-full w-full" aria-hidden="true">
          <path d="M 48 164 L 112 132 L 166 144 L 230 84 L 312 52" fill="none" stroke="#ff2432" strokeWidth="2.5" />
          <path d="M 48 164 L 112 132 L 166 144 L 230 84 L 312 52 L 312 178 L 48 178 Z" fill="#ff2432" fillOpacity="0.14" />
          {[
            [112, 132],
            [166, 144],
            [230, 84],
            [312, 52],
          ].map(([cx, cy], idx) => (
            <rect key={idx} x={cx - 4} y={cy - 4} width="8" height="8" fill="#ff6b74" />
          ))}
        </svg>
      ),
    },
    excel: {
      gradient: 'from-[#26070c] via-[#0c080a] to-[#050507]',
      svg: (
        <svg viewBox="0 0 360 220" className="h-full w-full" aria-hidden="true">
          <rect x="44" y="54" width="96" height="112" fill="#ff2432" fillOpacity="0.1" stroke="#fca5a5" strokeOpacity="0.45" />
          {[82, 110, 138].map((y) => (
            <line key={y} x1="44" y1={y} x2="140" y2={y} stroke="#fca5a5" strokeOpacity="0.28" />
          ))}
          <line x1="92" y1="54" x2="92" y2="166" stroke="#fca5a5" strokeOpacity="0.28" />

          <path d="M 152 110 L 210 110" stroke="#ff2432" strokeWidth="2.2" strokeDasharray="5 4" />
          <polygon points="212,104 224,110 212,116" fill="#ff2432" />

          <ellipse cx="274" cy="74" rx="42" ry="14" fill="#ff2432" fillOpacity="0.24" stroke="#ff4d57" strokeOpacity="0.75" />
          <path d="M 232 74 L 232 146 A 42 14 0 0 0 316 146 L 316 74" fill="#ff2432" fillOpacity="0.08" stroke="#ff4d57" strokeOpacity="0.6" />
          <ellipse cx="274" cy="110" rx="42" ry="14" fill="none" stroke="#ff4d57" strokeOpacity="0.35" />
        </svg>
      ),
    },
  }

  const art = configs[artType] || configs.enterprise

  return (
    <div
      className={`relative h-52 sm:h-60 w-full overflow-hidden bg-gradient-to-br ${art.gradient} border border-white/12`}
    >
      {art.svg}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070609] via-transparent to-transparent" />
    </div>
  )
}

export function MissionsSection() {
  const sectionRef = useRef(null)
  const pinRef = useRef(null)
  const trackRef = useRef(null)
  const [selectedMission, setSelectedMission] = useState(null)
  const { useLightweight } = useMotionPreferences()

  useEffect(() => {
    if (useLightweight || !pinRef.current || !trackRef.current) return

    const ctx = gsap.context(() => {
      const getScrollAmount = () => {
        if (!trackRef.current) return 0
        return Math.max(0, trackRef.current.scrollWidth - window.innerWidth + 96)
      }

      gsap.to(trackRef.current, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: pinRef.current,
          start: 'top top',
          end: () => `+=${getScrollAmount() + 200}`,
          pin: true,
          scrub: 0.9,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [useLightweight])

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') setSelectedMission(null)
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [])

  return (
    <section
      id="missions"
      data-chapter="missions"
      ref={sectionRef}
      className="relative overflow-hidden"
    >
      <div
        ref={pinRef}
        className={`relative ${
          useLightweight
            ? 'py-24 px-4 sm:px-8'
            : 'min-h-screen flex flex-col justify-center py-20'
        }`}
      >
        {/* Editorial Cinema Header */}
        <div className={`${useLightweight ? 'max-w-7xl mx-auto mb-10' : 'px-8 lg:px-16 mb-10 max-w-7xl'}`}>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/12 pb-5">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.3em] text-[#ff4d57]">
                Chapter 05 // The Missions
              </p>
              <h2 className="mt-2 font-display text-5xl sm:text-7xl lg:text-8xl leading-[0.94] text-metallic">
                FEATURED PRODUCTIONS.
              </h2>
            </div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#8d95a3] inline-flex items-center gap-2">
              <Film className="h-4 w-4 text-[#ff2432]" />
              {useLightweight ? 'Swipe or Tap Poster for Dossier' : 'Scroll to Pan · Click Poster to Expand'}
            </p>
          </div>
        </div>

        {/* Editorial Cinema Poster Track (Image 1 sharp hairline frames + rotated vertical tags) */}
        <div
          ref={trackRef}
          className={
            useLightweight
              ? 'flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory'
              : 'flex gap-6 pl-8 lg:pl-16 pr-24 will-change-transform'
          }
        >
          {resumeData.missions.map((mission) => (
            <article
              key={mission.id}
              onClick={() => setSelectedMission(mission)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setSelectedMission(mission)
                }
              }}
              className="group relative shrink-0 w-[315px] sm:w-[375px] lg:w-[415px] snap-center cinematic-glass border border-white/15 hover:border-[#ff2432] p-5 sm:p-6 flex flex-col justify-between transition-all duration-500 hover:-translate-y-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2432]"
            >
              <div>
                {/* Top Editorial Billing */}
                <div className="flex items-center justify-between text-[10px] font-mono-tech uppercase tracking-[0.24em] text-[#ff4d57] mb-4 pb-2.5 border-b border-white/10">
                  <span>{mission.code}</span>
                  <span className="text-[#8d95a3]">{mission.genre}</span>
                </div>

                {/* Poster Visual with Vertical Side Label (Image 1 signature detail) */}
                <div className="relative flex gap-3">
                  <div className="hidden sm:flex flex-col items-center justify-between py-2 text-[9px] font-mono-tech uppercase tracking-[0.26em] text-[#7c8492] border-r border-white/10 pr-2.5">
                    <span className="writing-vertical text-[#ff4d57]">{mission.code}</span>
                    <span className="writing-vertical">{mission.organization.split(' ')[0]}</span>
                  </div>
                  <div className="flex-1">
                    <MissionPosterArt artType={mission.artType} />
                  </div>
                </div>

                {/* Condensed Cinema Poster Title */}
                <div className="mt-5">
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#8d95a3]">
                    {mission.organization}
                  </p>
                  <h3 className="mt-1.5 font-display text-3xl sm:text-4xl text-white leading-[0.98] group-hover:text-[#ff6b74] transition-colors">
                    {mission.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#b4bac5]">
                    {mission.summary}
                  </p>
                </div>
              </div>

              {/* Poster Credits Footer */}
              <div className="mt-6 pt-4 border-t border-white/12">
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {mission.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="bg-white/[0.03] px-2.5 py-1 text-[10px] font-mono-tech text-[#d1d5db] border border-white/12"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono-tech uppercase tracking-[0.2em] text-[#ff4d57]">
                  <span>Open Mission Dossier</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Expandable Sharp Editorial Mission Dossier Modal */}
      <AnimatePresence>
        {selectedMission && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-[#040406]/90 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            onClick={() => setSelectedMission(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedMission.title} details`}
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
              className="cinematic-glass cinematic-border-glow w-full max-w-2xl p-6 sm:p-8 my-auto"
            >
              <div className="flex items-start justify-between gap-4 mb-5 border-b border-white/12 pb-4">
                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.26em] text-[#ff4d57]">
                    {selectedMission.code} // {selectedMission.genre}
                  </p>
                  <h3 className="mt-1.5 font-display text-4xl sm:text-5xl text-white leading-none">
                    {selectedMission.title}
                  </h3>
                  <p className="mt-1.5 font-mono-tech text-xs text-[#9ca3af]">
                    {selectedMission.organization}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedMission(null)}
                  className="p-2.5 bg-white/5 border border-white/15 text-[#b4bac5] hover:text-white hover:border-[#ff2432] cursor-pointer"
                  aria-label="Close mission dossier"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <MissionPosterArt artType={selectedMission.artType} />

              <p className="mt-5 text-base leading-relaxed text-[#e5e7eb]">
                {selectedMission.tagline} {selectedMission.summary}
              </p>

              <div className="mt-6">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#ff4d57] mb-3">
                  Key Responsibilities & Contributions
                </p>
                <ul className="space-y-2.5">
                  {selectedMission.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#d1d5db] leading-relaxed"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#ff2432] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-white/12">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#8d95a3] mb-3">
                  Technologies Used
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedMission.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="bg-[#ff2432]/15 px-3.5 py-1.5 text-xs font-mono-tech text-[#fecaca] border border-[#ff2432]/35"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
