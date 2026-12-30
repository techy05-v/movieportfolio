import { motion } from 'framer-motion'

/**
 * Sculpted brushed-steel & glowing crimson "M" studio monogram emblem.
 * Supports animated shard convergence mode (for OpeningScene) or static crisp HUD icon mode.
 */
export function MonogramEmblem({ className = 'h-36 w-44', animated = false }) {
  const facets = [
    // Left outer brushed-steel leg (flared outward with angled bottom cut)
    {
      d: 'M36 22 L76 58 L62 162 L24 142 Z',
      fill: 'url(#steelLeft)',
      stroke: 'url(#chromeEdge)',
      initial: { x: -110, y: 70, rotate: -14 },
    },
    // Right outer brushed-steel leg (flared outward with bright upper-right specular highlight)
    {
      d: 'M204 22 L164 58 L178 162 L216 142 Z',
      fill: 'url(#steelRight)',
      stroke: 'url(#chromeEdge)',
      initial: { x: 110, y: 70, rotate: 14 },
    },
    // Left inner glowing crimson V-facet
    {
      d: 'M36 22 L120 88 L120 132 L68 78 Z',
      fill: 'url(#crimsonInnerLeft)',
      stroke: '#ff6b74',
      initial: { x: -65, y: -95, rotate: 18 },
    },
    // Right inner glowing crimson V-facet
    {
      d: 'M204 22 L120 88 L120 132 L172 78 Z',
      fill: 'url(#crimsonInnerRight)',
      stroke: '#ffffff',
      initial: { x: 65, y: -95, rotate: -18 },
    },
    // Bright specular bevel highlight along upper-right blade edge
    {
      d: 'M204 22 L120 88 L120 96 L196 34 Z',
      fill: 'url(#specularGlint)',
      stroke: 'none',
      initial: { x: 40, y: -60, rotate: 0 },
    },
    // Red lower-inner rim glow accents
    {
      d: 'M68 148 L74 166 L62 162 Z',
      fill: '#ff2432',
      stroke: 'none',
      initial: { x: -30, y: 50, rotate: 0 },
    },
    {
      d: 'M172 148 L166 166 L178 162 Z',
      fill: '#ff2432',
      stroke: 'none',
      initial: { x: 30, y: 50, rotate: 0 },
    },
  ]

  return (
    <svg
      viewBox="0 0 240 185"
      className={`drop-shadow-[0_0_34px_rgba(255,36,50,0.6)] ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="steelLeft" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#d4d7de" />
          <stop offset="42%" stopColor="#6c717c" />
          <stop offset="78%" stopColor="#2c2d33" />
          <stop offset="100%" stopColor="#5c1017" />
        </linearGradient>
        <linearGradient id="steelRight" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="32%" stopColor="#b9bec8" />
          <stop offset="70%" stopColor="#3c3e47" />
          <stop offset="100%" stopColor="#6e1119" />
        </linearGradient>
        <linearGradient id="crimsonInnerLeft" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ff4d57" />
          <stop offset="48%" stopColor="#e11d2a" />
          <stop offset="100%" stopColor="#5b050b" />
        </linearGradient>
        <linearGradient id="crimsonInnerRight" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ff8a90" />
          <stop offset="35%" stopColor="#ff2432" />
          <stop offset="100%" stopColor="#8c0a12" />
        </linearGradient>
        <linearGradient id="chromeEdge" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#ff2432" stopOpacity="0.45" />
        </linearGradient>
        <linearGradient id="specularGlint" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.2" />
          <stop offset="55%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.1" />
        </linearGradient>
      </defs>

      {facets.map((facet, idx) =>
        animated ? (
          <motion.path
            key={idx}
            d={facet.d}
            fill={facet.fill}
            stroke={facet.stroke}
            strokeWidth={facet.stroke === 'none' ? 0 : 1.1}
            initial={{
              opacity: 0,
              x: facet.initial.x,
              y: facet.initial.y,
              rotate: facet.initial.rotate,
              scale: 0.72,
            }}
            animate={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }}
            transition={{
              duration: 0.85,
              delay: idx * 0.06,
              ease: [0.16, 1, 0.3, 1],
            }}
          />
        ) : (
          <path
            key={idx}
            d={facet.d}
            fill={facet.fill}
            stroke={facet.stroke}
            strokeWidth={facet.stroke === 'none' ? 0 : 1.1}
          />
        )
      )}
    </svg>
  )
}
