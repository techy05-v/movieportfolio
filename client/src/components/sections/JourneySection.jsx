import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Calendar, CheckCircle2, Layers3, Terminal } from 'lucide-react'
import { resumeData } from '../../data/resumeData'
import { useMotionPreferences } from '../../hooks/useMotionPreferences'

gsap.registerPlugin(ScrollTrigger)

function CompanyVisual({ theme }) {
  if (theme === 'enterprise-grid') {
    return (
      <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-[#060508] border border-white/15 p-5 flex flex-col justify-between holo-scanlines hex-grid-bg">
        <svg
          viewBox="0 0 420 180"
          className="absolute inset-0 h-full w-full opacity-80"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="anvinCrimson" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#991b1b" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#ff2432" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#ff5742" stopOpacity="0.25" />
            </linearGradient>
          </defs>
          {[30, 70, 110, 150].map((y) => (
            <line key={y} x1="0" y1={y} x2="420" y2={y} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          ))}
          {[60, 140, 220, 300, 380].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="180" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          ))}
          <path d="M 45 125 Q 130 45 210 90 T 375 60" fill="none" stroke="url(#anvinCrimson)" strokeWidth="2.5" />
          <path d="M 45 140 Q 150 115 240 120 T 375 110" fill="none" stroke="#ff2432" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="4 4" />
          {[
            [45, 125],
            [140, 78],
            [210, 90],
            [300, 82],
            [375, 60],
          ].map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="10" fill="#ff2432" fillOpacity="0.18" />
              <circle cx={cx} cy={cy} r="3.5" fill="#ff4d57" />
            </g>
          ))}
        </svg>
        <div className="relative z-10 flex items-center justify-between text-[10px] font-mono-tech uppercase tracking-[0.22em] text-[#ff6b74]">
          <span className="inline-flex items-center gap-1.5">
            <Terminal className="h-3.5 w-3.5" />
            Enterprise Web & SQL Pipeline
          </span>
          <span className="bg-[#ff2432]/15 px-2.5 py-0.5 border border-[#ff2432]/40">
            ASP.NET MVC · C# · VB.NET
          </span>
        </div>
        <div className="relative z-10 grid grid-cols-3 gap-2 text-[10px] font-mono-tech text-[#c4cad4]">
          <div className="bg-black/70 border border-white/12 px-2.5 py-2">MVC Services</div>
          <div className="bg-black/70 border border-white/12 px-2.5 py-2">SQL Tuning</div>
          <div className="bg-black/70 border border-white/12 px-2.5 py-2">IIS Deployment</div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-[#060508] border border-white/15 p-5 flex flex-col justify-between holo-scanlines hex-grid-bg">
      <svg
        viewBox="0 0 420 180"
        className="absolute inset-0 h-full w-full opacity-80"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="agromisRed" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ff2432" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#060508" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="210" cy="90" r="78" fill="url(#agromisRed)" />
        <polygon
          points="210,32 260,61 260,119 210,148 160,119 160,61"
          fill="none"
          stroke="#ff2432"
          strokeOpacity="0.55"
          strokeWidth="1.5"
        />
        <polygon
          points="210,56 239,73 239,107 210,124 181,107 181,73"
          fill="none"
          stroke="#ff6b74"
          strokeOpacity="0.55"
          strokeDasharray="3 4"
        />
        <line x1="70" y1="90" x2="160" y2="90" stroke="#ff2432" strokeOpacity="0.5" strokeWidth="1.5" />
        <line x1="260" y1="90" x2="350" y2="90" stroke="#ff2432" strokeOpacity="0.5" strokeWidth="1.5" />
        <circle cx="210" cy="90" r="6" fill="#ff2432" />
        <circle cx="70" cy="90" r="4" fill="#fca5a5" />
        <circle cx="350" cy="90" r="4" fill="#fca5a5" />
      </svg>
      <div className="relative z-10 flex items-center justify-between text-[10px] font-mono-tech uppercase tracking-[0.22em] text-[#ff6b74]">
        <span className="inline-flex items-center gap-1.5">
          <Layers3 className="h-3.5 w-3.5" />
          Agromis Core Ecosystem
        </span>
        <span className="bg-[#ff2432]/15 px-2.5 py-0.5 border border-[#ff2432]/40">
          VB.NET · SQL Server
        </span>
      </div>
      <div className="relative z-10 grid grid-cols-3 gap-2 text-[10px] font-mono-tech text-[#c4cad4]">
        <div className="bg-black/70 border border-white/12 px-2.5 py-2">Coffee Mgmt</div>
        <div className="bg-black/70 border border-white/12 px-2.5 py-2">Incentives</div>
        <div className="bg-black/70 border border-white/12 px-2.5 py-2">Excel Import</div>
      </div>
    </div>
  )
}

export function JourneySection() {
  const sectionRef = useRef(null)
  const beamRef = useRef(null)
  const { reducedMotion } = useMotionPreferences()

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return

    const ctx = gsap.context(() => {
      if (beamRef.current) {
        gsap.fromTo(
          beamRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 60%',
              end: 'bottom 75%',
              scrub: 0.6,
            },
          }
        )
      }

      gsap.utils.toArray('.journey-chapter').forEach((card) => {
        gsap.from(card, {
          y: 44,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 78%',
            once: true,
          },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      id="journey"
      data-chapter="journey"
      ref={sectionRef}
      className="relative py-28 sm:py-36 px-4 sm:px-8 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="max-w-4xl mb-16 border-b border-white/12 pb-6">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.3em] text-[#ff4d57]">
            Chapter 04 // The Journey
          </p>
          <h2 className="mt-2 font-display text-5xl sm:text-7xl lg:text-8xl leading-[0.94] text-metallic">
            CAREER CHRONICLE.
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#9ca3af]">
            Every role has been a chapter in building dependable production software and sharpening architectural craft.
          </p>
        </div>

        {/* Scroll-controlled Timeline */}
        <div className="relative pl-6 sm:pl-12">
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-4 top-2 bottom-2 w-px bg-white/12"
          />
          <div
            ref={beamRef}
            aria-hidden="true"
            className="absolute left-2 sm:left-4 top-2 bottom-2 w-px origin-top bg-gradient-to-b from-[#ff2432] via-[#dc2626] to-[#ff6b74] shadow-[0_0_16px_#ff2432]"
          />

          <div className="space-y-12 sm:space-y-16">
            {resumeData.journey.map((job) => (
              <article
                key={job.id}
                className="journey-chapter relative cinematic-glass cinematic-border-glow p-6 sm:p-10"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] sm:-left-[41px] top-10 h-3.5 w-3.5 bg-[#050507] border-2 border-[#ff2432] shadow-[0_0_18px_#ff2432]"
                />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                  <div className="lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <span className="font-mono-tech text-[11px] uppercase tracking-[0.26em] text-[#ff4d57]">
                        {job.act}
                      </span>
                      <span className="bg-white/[0.04] px-3 py-1 text-[11px] font-mono-tech text-[#d1d5db] border border-white/12 inline-flex items-center gap-1.5">
                        <Calendar className="h-3 w-3 text-[#ff2432]" />
                        {job.period}
                      </span>
                    </div>

                    <h3 className="font-display text-4xl sm:text-5xl text-white tracking-[0.05em] leading-none">
                      {job.company}
                    </h3>
                    <p className="mt-2 font-mono-tech text-xs uppercase tracking-[0.22em] text-[#ff6b74]">
                      {job.role} // {job.status}
                    </p>

                    <p className="mt-5 text-base leading-relaxed text-[#b4bac5]">
                      {job.summary}
                    </p>

                    <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {job.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#e5e7eb] leading-relaxed"
                        >
                          <CheckCircle2 className="h-4 w-4 text-[#ff2432] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-5 space-y-5">
                    <CompanyVisual theme={job.visualTheme} />

                    <div>
                      <p className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#8d95a3] mb-2.5">
                        Core Technologies Deployed
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {job.stack.map((tech) => (
                          <span
                            key={tech}
                            className="bg-[#ff2432]/12 px-3 py-1 text-xs font-mono-tech text-[#fecaca] border border-[#ff2432]/35"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
