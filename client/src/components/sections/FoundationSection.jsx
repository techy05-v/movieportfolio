import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { resumeData } from '../../data/resumeData'

export function FoundationSection() {
  return (
    <section
      id="foundation"
      data-chapter="foundation"
      className="relative py-28 sm:py-36 px-4 sm:px-8 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-[320px] w-[680px] bg-[#ff2432]/10 blur-[140px]"
      />

      <div className="mx-auto max-w-7xl">
        <div className="max-w-4xl mb-16 border-b border-white/12 pb-6">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.3em] text-[#ff4d57]">
            Chapter 06 // The Foundation
          </p>
          <h2 className="mt-2 font-display text-5xl sm:text-7xl lg:text-8xl leading-[0.94] text-metallic">
            ACADEMIC ORIGINS.
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#9ca3af]">
            The computer science fundamentals and disciplined academic milestones that shaped a software engineering career.
          </p>
        </div>

        {/* Sharp Editorial Timeline Grid */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-14 left-0 right-0 h-px bg-gradient-to-r from-[#ff2432]/70 via-white/20 to-[#ff2432]/20"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {resumeData.foundation.map((edu, index) => (
              <motion.div
                key={edu.year}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: index * 0.1 }}
                className="relative cinematic-glass cinematic-border-glow p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-display text-5xl sm:text-6xl text-crimson-gradient leading-none">
                      {edu.year}
                    </span>
                    <div className="bg-[#ff2432]/15 p-3 border border-[#ff2432]/40 text-[#ff6b74]">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                  </div>

                  <h3 className="font-condensed text-2xl font-semibold uppercase tracking-[0.04em] text-white leading-snug">
                    {edu.degree}
                  </h3>
                  <p className="mt-3 text-sm font-medium text-[#fecaca]">
                    {edu.institution}
                  </p>
                  <p className="mt-1 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#8d95a3]">
                    {edu.board}
                  </p>
                </div>

                <p className="mt-6 pt-5 border-t border-white/10 text-sm text-[#b4bac5] leading-relaxed">
                  {edu.note}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
