import { motion } from 'framer-motion'
import { Car, Compass, Globe2, Music } from 'lucide-react'
import { resumeData } from '../../data/resumeData'

const INTEREST_ICONS = {
  music: Music,
  driving: Car,
  travelling: Compass,
}

function AtmosphericVisual({ type }) {
  if (type === 'music') {
    return (
      <svg viewBox="0 0 600 280" className="absolute inset-0 h-full w-full object-cover opacity-75" aria-hidden="true">
        <defs>
          <linearGradient id="musicRed" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#991b1b" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#ff2432" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#fca5a5" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <path d="M0 170 Q 75 90 150 165 T 300 155 T 450 135 T 600 160" fill="none" stroke="url(#musicRed)" strokeWidth="2.5" />
        <path d="M0 195 Q 90 130 180 185 T 360 175 T 540 160 T 600 180" fill="none" stroke="#ff2432" strokeOpacity="0.38" strokeWidth="1.5" />
        {Array.from({ length: 28 }).map((_, idx) => {
          const h = 18 + Math.abs(Math.sin(idx * 0.55)) * 74
          return (
            <rect
              key={idx}
              x={22 + idx * 20}
              y={190 - h / 2}
              width="3.5"
              height={h}
              fill="#ff2432"
              fillOpacity={0.14 + (idx % 3) * 0.08}
            />
          )
        })}
      </svg>
    )
  }

  if (type === 'driving') {
    return (
      <svg viewBox="0 0 600 280" className="absolute inset-0 h-full w-full object-cover opacity-80" aria-hidden="true">
        <defs>
          <radialGradient id="roadRed" cx="50%" cy="42%" r="48%">
            <stop offset="0%" stopColor="#ff2432" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#050507" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="600" height="280" fill="url(#roadRed)" />
        <line x1="0" y1="126" x2="600" y2="126" stroke="#fca5a5" strokeOpacity="0.35" strokeWidth="1" />
        <line x1="300" y1="126" x2="70" y2="280" stroke="#ff2432" strokeOpacity="0.7" strokeWidth="2" />
        <line x1="300" y1="126" x2="530" y2="280" stroke="#ff2432" strokeOpacity="0.7" strokeWidth="2" />
        <line x1="300" y1="126" x2="300" y2="280" stroke="#e5e7eb" strokeOpacity="0.55" strokeWidth="2" strokeDasharray="10 12" />
        <line x1="300" y1="126" x2="0" y2="230" stroke="#b91c1c" strokeOpacity="0.3" strokeWidth="1" />
        <line x1="300" y1="126" x2="600" y2="230" stroke="#b91c1c" strokeOpacity="0.3" strokeWidth="1" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 600 280" className="absolute inset-0 h-full w-full object-cover opacity-80" aria-hidden="true">
      <defs>
        <linearGradient id="mountainRed" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ff2432" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#050507" stopOpacity="0.96" />
        </linearGradient>
      </defs>
      <circle cx="440" cy="76" r="34" fill="#ff2432" fillOpacity="0.18" />
      <circle cx="440" cy="76" r="14" fill="#fecaca" fillOpacity="0.5" />
      <path d="M 0 230 L 120 135 L 220 190 L 345 98 L 470 185 L 600 120 L 600 280 L 0 280 Z" fill="url(#mountainRed)" />
      <path d="M 0 230 L 120 135 L 220 190 L 345 98 L 470 185 L 600 120" fill="none" stroke="#ff6b74" strokeOpacity="0.55" strokeWidth="1.6" />
    </svg>
  )
}

export function BeyondWorkSection() {
  return (
    <section
      id="beyond"
      data-chapter="beyond"
      className="relative py-28 sm:py-36 px-4 sm:px-8 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-4xl mb-14 border-b border-white/12 pb-6">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.3em] text-[#ff4d57]">
            Chapter 07 // Beyond Work
          </p>
          <h2 className="mt-2 font-display text-5xl sm:text-7xl lg:text-8xl leading-[0.94] text-metallic">
            LIFE BEYOND THE TERMINAL.
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#9ca3af]">
            The rhythms, journeys, and languages that fuel creativity away from the keyboard.
          </p>
        </div>

        {/* Full-Width Sharp Editorial Panels */}
        <div className="space-y-5">
          {resumeData.beyondWork.interests.map((interest, idx) => {
            const Icon = INTEREST_ICONS[interest.id] || Compass
            return (
              <motion.div
                key={interest.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, delay: idx * 0.08 }}
                className="group relative min-h-[210px] sm:min-h-[240px] w-full overflow-hidden border border-white/12 bg-[#070609] p-7 sm:p-10 flex flex-col justify-end transition-colors hover:border-[#ff2432]/65"
              >
                <AtmosphericVisual type={interest.visual} />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050507]/96 via-[#050507]/65 to-transparent" />

                <div className="relative z-10 max-w-2xl">
                  <div className="inline-flex items-center gap-2 bg-white/[0.05] px-3.5 py-1.5 border border-white/12 text-[11px] font-mono-tech uppercase tracking-[0.22em] text-[#ff6b74] mb-3">
                    <Icon className="h-3.5 w-3.5" />
                    {interest.subtitle}
                  </div>
                  <h3 className="font-display text-5xl sm:text-6xl text-white tracking-[0.04em] leading-none">
                    {interest.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-[#b4bac5] leading-relaxed">
                    {interest.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Languages Known Banner */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="mt-10 cinematic-glass cinematic-border-glow p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4">
            <div className="bg-[#ff2432]/15 p-3.5 border border-[#ff2432]/40 text-[#ff6b74]">
              <Globe2 className="h-6 w-6" />
            </div>
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.26em] text-[#ff4d57]">
                Communication
              </p>
              <h3 className="font-display text-3xl sm:text-4xl text-white leading-none mt-1">
                LANGUAGES KNOWN
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {resumeData.beyondWork.languages.map((lang) => (
              <div
                key={lang.name}
                className="flex items-center gap-3 bg-white/[0.03] px-5 py-3 border border-white/12"
              >
                <span className="font-condensed text-lg uppercase tracking-[0.06em] text-white">
                  {lang.name}
                </span>
                <span className="font-mono-tech text-xs text-[#ff6b74]">
                  {lang.script}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
