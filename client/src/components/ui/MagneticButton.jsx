import { useRef, useState } from 'react'
import { useMotionPreferences } from '../../hooks/useMotionPreferences'

export function MagneticButton({
  children,
  className = '',
  variant = 'primary',
  href,
  download,
  target,
  rel,
  onClick,
  type = 'button',
  ariaLabel,
}) {
  const ref = useRef(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const { useLightweight } = useMotionPreferences()

  const handleMouseMove = (e) => {
    if (useLightweight || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const relX = e.clientX - (rect.left + rect.width / 2)
    const relY = e.clientY - (rect.top + rect.height / 2)
    setOffset({ x: relX * 0.2, y: relY * 0.2 })
  }

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 })
  }

  const variantClasses = {
    primary:
      'bg-gradient-to-r from-[#b91c1c] via-[#dc2626] to-[#ff2432] text-white shadow-[0_0_30px_rgba(255,36,50,0.35)] hover:shadow-[0_0_44px_rgba(255,36,50,0.62)] border border-[#ff6b74]/50',
    secondary:
      'bg-[#0b0a0e]/85 text-[#f3f4f6] border border-white/25 hover:border-[#ff2432] hover:bg-[#ff2432]/14 backdrop-blur-md',
    ghost:
      'bg-transparent text-[#c4cad4] border border-white/15 hover:border-[#ff2432]/70 hover:text-white',
  }

  const sharedClasses = `relative inline-flex items-center justify-center gap-2.5 overflow-hidden px-6 py-3.5 text-xs font-mono-tech font-medium tracking-[0.2em] uppercase transition-all duration-300 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2432] ${variantClasses[variant] || variantClasses.primary} ${className}`

  const style = useLightweight
    ? undefined
    : {
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)'
            : 'transform 0.12s ease-out',
      }

  const content = (
    <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
  )

  if (href) {
    return (
      <a
        ref={ref}
        href={href}
        download={download}
        target={target}
        rel={rel}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        aria-label={ariaLabel}
        style={style}
        className={sharedClasses}
      >
        {content}
      </a>
    )
  }

  return (
    <button
      ref={ref}
      type={type}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label={ariaLabel}
      style={style}
      className={sharedClasses}
    >
      {content}
    </button>
  )
}

