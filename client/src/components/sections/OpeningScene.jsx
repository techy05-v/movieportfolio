import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FastForward } from 'lucide-react'
import { resumeData } from '../../data/resumeData'
import { useMotionPreferences } from '../../hooks/useMotionPreferences'
import { MonogramEmblem } from '../ui/MonogramEmblem'

function RooftopsPanelArt() {
  return (
    <svg viewBox="0 0 360 220" className="h-full w-full object-cover" aria-hidden="true">
      <defs>
        <linearGradient id="skyRed" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3f060b" />
          <stop offset="55%" stopColor="#170407" />
          <stop offset="100%" stopColor="#050507" />
        </linearGradient>
      </defs>
      <rect width="360" height="220" fill="url(#skyRed)" />
      <circle cx="275" cy="54" r="34" fill="#ff2432" fillOpacity="0.22" />
      <circle cx="275" cy="54" r="14" fill="#ff4d57" fillOpacity="0.55" />
      <path
        d="M0 220 L0 138 L24 138 L24 106 L52 106 L52 144 L78 144 L78 86 L112 86 L112 132 L144 132 L144 74 L176 74 L176 122 L212 122 L212 96 L246 96 L246 136 L284 136 L284 82 L322 82 L322 128 L360 128 L360 220 Z"
        fill="#09070a"
        stroke="#ff2432"
        strokeOpacity="0.35"
        strokeWidth="1"
      />
      {[
        [86, 98], [96, 98], [86, 112], [152, 88], [162, 88], [152, 102],
        [292, 94], [304, 94], [292, 108], [32, 118],
      ].map(([x, y], i) => (
        <rect key={i} x={x} y={y} width="6" height="4" fill="#ff4d57" fillOpacity={0.75} />
      ))}
      <polygon points="0,220 0,168 150,154 195,220" fill="#040406" />
      <line x1="146" y1="74" x2="146" y2="48" stroke="#ff4d57" strokeWidth="1.5" />
      <circle cx="146" cy="46" r="2.5" fill="#ff2432" />
    </svg>
  )
}

function TypingPanelArt() {
  return (
    <svg viewBox="0 0 360 220" className="h-full w-full object-cover" aria-hidden="true">
      <defs>
        <radialGradient id="kbGlow" cx="50%" cy="62%" r="55%">
          <stop offset="0%" stopColor="#ff2432" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#060508" stopOpacity="1" />
        </radialGradient>
      </defs>
      <rect width="360" height="220" fill="url(#kbGlow)" />
      <g opacity="0.5" fill="#ff6b74">
        <rect x="28" y="26" width="96" height="3" />
        <rect x="28" y="38" width="142" height="3" fillOpacity="0.6" />
        <rect x="44" y="50" width="84" height="3" />
        <rect x="210" y="30" width="110" height="3" fillOpacity="0.5" />
        <rect x="228" y="42" width="76" height="3" />
      </g>
      <polygon points="48,175 312,175 344,214 16,214" fill="#0c0a0e" stroke="#ff2432" strokeOpacity="0.55" strokeWidth="1.2" />
      {Array.from({ length: 10 }).map((_, col) => (
        <g key={col}>
          <rect x={60 + col * 24} y="182" width="18" height="8" fill="#18141a" stroke="#ff2432" strokeOpacity="0.55" strokeWidth="0.7" />
          <rect x={52 + col * 25} y="195" width="20" height="9" fill="#18141a" stroke="#ff4d57" strokeOpacity="0.45" strokeWidth="0.7" />
        </g>
      ))}
      <path
        d="M52,132 C76,126 108,136 128,156 L142,178 L124,180 L112,162 L96,178 L82,176 L92,158 L64,166 Z"
        fill="#050507"
        stroke="#e5e7eb"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      <path
        d="M308,132 C284,126 252,136 232,156 L218,178 L236,180 L248,162 L264,178 L278,176 L268,158 L296,166 Z"
        fill="#050507"
        stroke="#e5e7eb"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
    </svg>
  )
}

function ServerRacksPanelArt() {
  return (
    <svg viewBox="0 0 360 220" className="h-full w-full object-cover" aria-hidden="true">
      <rect width="360" height="220" fill="#060508" />
      <defs>
        <linearGradient id="rackGlow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ff2432" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#7f1d1d" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {[28, 102, 176, 250].map((x, idx) => (
        <g key={x}>
          <rect x={x} y="18" width="60" height="184" fill="#0c0a0f" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
          <rect x={x + 26} y="28" width="8" height="164" fill="url(#rackGlow)" />
          {[40, 62, 84, 106, 128, 150, 172].map((y) => (
            <g key={y}>
              <line x1={x + 6} y1={y} x2={x + 54} y2={y} stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
              <circle cx={x + 12} cy={y - 6} r="1.8" fill={idx % 2 === 0 ? '#ff2432' : '#fca5a5'} />
              <circle cx={x + 48} cy={y - 6} r="1.8" fill="#ff2432" fillOpacity="0.7" />
            </g>
          ))}
        </g>
      ))}
    </svg>
  )
}

export function OpeningScene({ onComplete }) {
  const { reducedMotion } = useMotionPreferences()
  const [phase, setPhase] = useState(0)

  const sparks = useMemo(
    () =>
      Array.from({ length: 30 }).map((_, i) => ({
        id: i,
        left: `${(i * 31 + 7) % 96}%`,
        top: `${(i * 47 + 11) % 88}%`,
        size: i % 3 === 0 ? 3 : 2,
        duration: 3.5 + (i % 4),
        delay: (i % 5) * 0.25,
      })),
    []
  )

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
      const quickTimer = window.setTimeout(() => onComplete(), 1600)
      return () => window.clearTimeout(quickTimer)
    }

    const timings = [
      { delay: 2700, next: 1 },
      { delay: 5200, next: 2 },
      { delay: 7300, next: 3 },
      { delay: 10200, next: 4 },
    ]

    const timers = timings.map(({ delay, next }) =>
      window.setTimeout(() => {
        if (next === 4) {
          onComplete()
        } else {
          setPhase(next)
        }
      }, delay)
    )

    return () => timers.forEach((t) => window.clearTimeout(t))
  }, [onComplete, reducedMotion])

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#050102] select-none"
      role="dialog"
      aria-modal="true"
      aria-label="Mahimon PM blockbuster studio ident opening sequence"
    >
      {/* Deep Crimson Smoke & Atmospheric Field */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(230,25,34,0.28)_0%,rgba(74,4,8,0.45)_38%,#050102_76%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hex-grid-bg opacity-55"
      />

      {/* Glowing Sparks / Embers */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {sparks.map((s) => (
          <motion.span
            key={s.id}
            style={{ left: s.left, top: s.top, width: s.size, height: s.size }}
            animate={{
              opacity: [0.1, 0.9, 0.1],
              y: [0, -34, -60],
              x: [0, s.id % 2 === 0 ? 12 : -12],
            }}
            transition={{
              duration: s.duration,
              repeat: Infinity,
              delay: s.delay,
              ease: 'easeOut',
            }}
            className="absolute bg-[#ff4d57] shadow-[0_0_10px_#ff2432]"
          />
        ))}
      </div>

      {/* Widescreen 16:9 Letterbox Bars */}
      <div className="pointer-events-none absolute top-0 left-0 right-0 h-12 sm:h-16 bg-black z-30 border-b border-white/10 flex items-center justify-between px-6 sm:px-10">
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.28em] text-[#8d95a3]">
          STUDIO IDENT // 16:9 ANAMORPHIC
        </span>
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.28em] text-[#ff4d57]">
          SEQ 0{phase + 1} / 04
        </span>
      </div>
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-12 sm:h-16 bg-black z-30 border-t border-white/10" />

      {/* Main 16:9 Stage */}
      <div className="relative z-20 w-full max-w-6xl px-4 sm:px-10 flex flex-col items-center justify-center min-h-[380px]">
        <AnimatePresence mode="wait">
          {/* FRAMES 1–3: Angular Graphic-Novel Panels */}
          {phase === 0 && (
            <motion.div
              key="phase-panels"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, x: -90, skewX: -12, scale: 1.08 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="w-full"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
                {[
                  {
                    art: <RooftopsPanelArt />,
                    caption: resumeData.introLines[0],
                    tag: '01 // VISION',
                    delay: 0.08,
                  },
                  {
                    art: <TypingPanelArt />,
                    caption: resumeData.introLines[1],
                    tag: '02 // CRAFT',
                    delay: 0.32,
                  },
                  {
                    art: <ServerRacksPanelArt />,
                    caption: resumeData.introLines[2],
                    tag: '03 // ARCHITECTURE',
                    delay: 0.56,
                  },
                ].map((panel) => (
                  <motion.div
                    key={panel.tag}
                    initial={{ opacity: 0, x: 70, y: 28, skewX: -8 }}
                    animate={{ opacity: 1, x: 0, y: 0, skewX: -5 }}
                    transition={{
                      duration: 0.72,
                      delay: panel.delay,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="relative overflow-hidden border border-[#ff2432]/55 bg-[#08060a] shadow-[0_0_38px_rgba(255,36,50,0.22)]"
                  >
                    <div className="h-44 sm:h-56 w-full overflow-hidden">
                      {panel.art}
                    </div>
                    <div className="border-t border-white/12 bg-black/85 px-4 py-3 text-left">
                      <p className="font-mono-tech text-[10px] uppercase tracking-[0.26em] text-[#ff4d57]">
                        {panel.tag}
                      </p>
                      <p className="mt-1 font-display text-xl sm:text-2xl tracking-[0.06em] text-white leading-tight">
                        {panel.caption}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* FRAMES 4–6: Diagonal Streak + Metallic Shards Converge into Sculpted Chrome-Crimson M Emblem */}
          {phase === 1 && (
            <motion.div
              key="phase-emblem"
              initial={{ opacity: 0, scale: 1.25 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.72, filter: 'blur(6px)' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex flex-col items-center justify-center"
            >
              <motion.div
                initial={{ x: '-120%', opacity: 0 }}
                animate={{ x: '120%', opacity: [0, 0.9, 0] }}
                transition={{ duration: 1.1, ease: 'easeInOut' }}
                className="pointer-events-none absolute h-1 w-[560px] -rotate-18 bg-gradient-to-r from-transparent via-[#ff2432] to-transparent blur-[1px]"
              />
              <motion.div
                initial={{ x: '120%', opacity: 0 }}
                animate={{ x: '-120%', opacity: [0, 0.7, 0] }}
                transition={{ duration: 1.1, delay: 0.15, ease: 'easeInOut' }}
                className="pointer-events-none absolute h-0.5 w-[520px] rotate-18 bg-gradient-to-r from-transparent via-white to-transparent"
              />
              <motion.div
                initial={{ scale: 0.3, opacity: 0.9 }}
                animate={{ scale: 2.3, opacity: 0 }}
                transition={{ duration: 1.4, delay: 0.45, ease: 'easeOut' }}
                className="pointer-events-none absolute h-44 w-44 rounded-full border border-[#ff2432]"
              />

              <MonogramEmblem animated className="h-40 w-48 sm:h-52 sm:w-64" />

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="mt-5 font-mono-tech text-[11px] uppercase tracking-[0.42em] text-[#ff6b74]"
              >
                ORIGINAL PRODUCTION
              </motion.p>
            </motion.div>
          )}

          {/* FRAMES 7–12: Wide Dramatic Zoom-Out Title Card matching Red-Metal Studio Ident */}
          {phase >= 2 && (
            <motion.div
              key="phase-titlecard"
              initial={{ opacity: 0, scale: 1.38, filter: 'blur(12px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex flex-col items-center text-center w-full py-6"
            >
              {/* Cinematic Spotlight Sweep */}
              <motion.div
                initial={{ x: '-90%', opacity: 0 }}
                animate={{ x: '90%', opacity: [0, 0.85, 0] }}
                transition={{ duration: 1.8, delay: 0.25, ease: 'easeInOut' }}
                className="pointer-events-none absolute inset-y-0 w-48 -skew-x-20 bg-gradient-to-r from-transparent via-[#ff4d57]/35 to-transparent blur-xl"
              />

              {/* Sculpted Chrome-Crimson M Emblem perched directly above wordmark */}
              <motion.div
                initial={{ opacity: 0, y: -16, scale: 0.88 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="mb-3"
              >
                <MonogramEmblem className="h-28 w-36 sm:h-36 sm:w-44" />
              </motion.div>

              {/* Giant Dimensional Brushed-Metal Wordmark */}
              <h1
                className="font-display text-6xl sm:text-8xl md:text-[7.2rem] lg:text-[8.5rem] tracking-[0.11em] leading-none text-metallic"
                style={{
                  textShadow:
                    '0 2px 0 rgba(160,166,178,0.65), 0 4px 0 rgba(55,58,66,0.9), 0 12px 32px rgba(255,36,50,0.42)',
                }}
              >
                {resumeData.brand.title}
              </h1>

              {/* Frames 10–12: Wide-Tracked Silver Subtitle + Horizontal Glowing Crimson Optical Lens Flare */}
              <motion.div
                initial={{ opacity: 0, y: 12, letterSpacing: '0.58em' }}
                animate={{
                  opacity: phase >= 3 ? 1 : 0,
                  y: phase >= 3 ? 0 : 12,
                  letterSpacing: phase >= 3 ? '0.46em' : '0.58em',
                }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                className="mt-4 flex flex-col items-center gap-3 w-full max-w-xl"
              >
                <p className="font-mono-tech text-xs sm:text-base md:text-lg uppercase text-[#c8cdd6]">
                  {resumeData.brand.role}
                </p>
                <div className="relative flex items-center justify-center w-full h-5" aria-hidden="true">
                  <div className="h-[2px] w-72 sm:w-96 bg-gradient-to-r from-transparent via-[#ff2432] to-transparent shadow-[0_0_24px_#ff2432]" />
                  <div className="absolute h-2.5 w-24 rounded-full bg-[#ff4d57] blur-md opacity-90" />
                  <div className="absolute h-1 w-10 rounded-full bg-white blur-[1px] opacity-90" />
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Progress & Skip Intro */}
      <div className="absolute bottom-16 sm:bottom-20 left-0 right-0 z-30 flex flex-col items-center gap-4">
        <div className="flex items-center gap-2.5" aria-hidden="true">
          {[0, 1, 2, 3].map((dot) => (
            <span
              key={dot}
              className={`h-[2px] transition-all duration-500 ${
                phase === dot
                  ? 'w-12 bg-[#ff2432] shadow-[0_0_12px_#ff2432]'
                  : phase > dot
                  ? 'w-5 bg-white/45'
                  : 'w-2.5 bg-white/15'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={onComplete}
          className="group inline-flex items-center gap-2.5 bg-black/80 px-5 py-2.5 text-[11px] font-mono-tech uppercase tracking-[0.24em] text-[#d1d5db] border border-white/20 backdrop-blur-md transition-all hover:bg-[#ff2432]/20 hover:border-[#ff2432] hover:text-white cursor-pointer"
        >
          <span>Skip Intro</span>
          <FastForward className="h-3.5 w-3.5 text-[#ff2432] transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>
    </motion.div>
  )
}
