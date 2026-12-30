import { Suspense, lazy, useState } from 'react'
import { motion } from 'framer-motion'
import { Cpu, ShieldCheck } from 'lucide-react'
import { resumeData } from '../../data/resumeData'
import { useMotionPreferences } from '../../hooks/useMotionPreferences'
import { WebGLErrorBoundary } from '../ui/WebGLErrorBoundary'

const ArsenalScene3D = lazy(() => import('../three/ArsenalScene3D'))

export function ArsenalSection() {
  const { useLightweight } = useMotionPreferences()
  const [activeCategoryId, setActiveCategoryId] = useState('all')
  const [selectedSkill, setSelectedSkill] = useState({
    id: 'languages-VB.NET',
    skill: 'VB.NET',
    categoryId: 'languages',
    categoryName: 'Programming Languages',
    accent: '#ff2432',
  })

  const visibleCategories =
    activeCategoryId === 'all'
      ? resumeData.arsenal.categories
      : resumeData.arsenal.categories.filter((c) => c.id === activeCategoryId)

  const selectedCategoryObj = resumeData.arsenal.categories.find(
    (c) => c.id === selectedSkill?.categoryId
  )

  return (
    <section
      id="arsenal"
      data-chapter="arsenal"
      className="relative py-28 sm:py-36 px-4 sm:px-8 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-0 h-[440px] w-[440px] bg-[#ff2432]/10 blur-[140px]"
      />

      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 border-b border-white/12 pb-6">
          <div className="max-w-3xl">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.3em] text-[#ff4d57]">
              Chapter 03 // The Arsenal
            </p>
            <h2 className="mt-2 font-display text-5xl sm:text-7xl lg:text-8xl leading-[0.94] text-metallic">
              HEXAGONAL TECH MATRIX.
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#9ca3af]">
              {resumeData.arsenal.subtitle}
            </p>
          </div>

          {/* Sharp Editorial Category Filters */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveCategoryId('all')}
              className={`px-3.5 py-2 text-[11px] font-mono-tech uppercase tracking-[0.16em] border transition-all cursor-pointer ${
                activeCategoryId === 'all'
                  ? 'bg-[#ff2432]/22 border-[#ff2432] text-white shadow-[0_0_20px_rgba(255,36,50,0.3)]'
                  : 'bg-white/[0.02] border-white/15 text-[#b4bac5] hover:border-white/35 hover:text-white'
              }`}
            >
              All Systems
            </button>
            {resumeData.arsenal.categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategoryId(cat.id)}
                className={`px-3.5 py-2 text-[11px] font-mono-tech uppercase tracking-[0.16em] border transition-all cursor-pointer ${
                  activeCategoryId === cat.id
                    ? 'bg-[#ff2432]/22 border-[#ff2432] text-white shadow-[0_0_20px_rgba(255,36,50,0.3)]'
                    : 'bg-white/[0.02] border-white/15 text-[#b4bac5] hover:border-white/35 hover:text-white'
                }`}
              >
                {cat.name.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* 3D Interactive Hex Matrix (Desktop) + Inspector */}
        {!useLightweight && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10 items-stretch">
            <div className="lg:col-span-8">
              <WebGLErrorBoundary
                fallback={
                  <div className="h-[460px] lg:h-[540px] border border-white/15 bg-[#060508] flex items-center justify-center font-mono-tech text-xs uppercase tracking-[0.24em] text-[#ff6b74]">
                    Interactive Skill Matrix Ready Below
                  </div>
                }
              >
                <Suspense
                  fallback={
                    <div className="h-[460px] lg:h-[540px] border border-white/15 bg-[#060508] flex items-center justify-center font-mono-tech text-xs uppercase tracking-[0.24em] text-[#ff6b74]">
                      Initializing 3D Hexagonal Matrix...
                    </div>
                  }
                >
                  <ArsenalScene3D
                    activeCategoryId={activeCategoryId}
                    selectedSkill={selectedSkill}
                    onSelectSkill={setSelectedSkill}
                  />
                </Suspense>
              </WebGLErrorBoundary>
            </div>

            {/* Active Node Telemetry Panel */}
            <div className="lg:col-span-4 cinematic-glass cinematic-border-glow p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#ff4d57]">
                    <Cpu className="h-4 w-4" />
                    Node Telemetry
                  </span>
                  <span className="h-2 w-2 bg-[#ff2432] shadow-[0_0_10px_#ff2432]" />
                </div>

                <div className="mt-6">
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#8d95a3]">
                    {selectedSkill?.categoryName}
                  </p>
                  <h3 className="mt-2 font-display text-5xl text-white leading-none">
                    {selectedSkill?.skill}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#b4bac5]">
                    {selectedCategoryObj?.description}
                  </p>
                </div>

                {selectedCategoryObj && (
                  <div className="mt-7 pt-6 border-t border-white/10">
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#8d95a3] mb-3">
                      Linked in {selectedCategoryObj.name}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedCategoryObj.skills.map((skill) => {
                        const isCurrent = selectedSkill?.skill === skill
                        return (
                          <button
                            key={skill}
                            type="button"
                            onClick={() =>
                              setSelectedSkill({
                                id: `${selectedCategoryObj.id}-${skill}`,
                                skill,
                                categoryId: selectedCategoryObj.id,
                                categoryName: selectedCategoryObj.name,
                                accent: selectedCategoryObj.accent,
                              })
                            }
                            className={`px-3 py-1.5 text-xs font-mono-tech border transition-all cursor-pointer ${
                              isCurrent
                                ? 'bg-[#ff2432]/22 border-[#ff2432] text-white'
                                : 'bg-white/[0.03] border-white/12 text-[#c4cad4] hover:border-[#ff2432]/60'
                            }`}
                          >
                            {skill}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 bg-white/[0.02] border border-white/10 p-4 text-xs text-[#8d95a3] flex items-start gap-2.5">
                <ShieldCheck className="h-4 w-4 text-[#ff2432] shrink-0 mt-0.5" />
                <span>
                  Verified résumé capabilities only—no fabricated proficiency percentages.
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Sharp Editorial Skill Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-white/12 divide-y md:divide-y-0 bg-[#08070b]/85">
          {visibleCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="p-6 border border-white/[0.08] hover:border-[#ff2432]/50 transition-colors"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <h3 className="font-display text-2xl tracking-[0.06em] text-white">
                  {category.name}
                </h3>
                <span
                  className="h-2.5 w-2.5"
                  style={{
                    backgroundColor: category.accent,
                    boxShadow: `0 0 12px ${category.accent}`,
                  }}
                />
              </div>

              <p className="text-xs leading-relaxed text-[#8d95a3] mb-5">
                {category.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => {
                  const isSelected = selectedSkill?.skill === skill
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() =>
                        setSelectedSkill({
                          id: `${category.id}-${skill}`,
                          skill,
                          categoryId: category.id,
                          categoryName: category.name,
                          accent: category.accent,
                        })
                      }
                      className={`px-3 py-1.5 text-xs font-mono-tech tracking-wide border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#ff2432]/25 border-[#ff2432] text-white shadow-[0_0_16px_rgba(255,36,50,0.28)]'
                          : 'bg-white/[0.03] border-white/12 text-[#e5e7eb] hover:border-[#ff2432]/60 hover:bg-white/[0.06]'
                      }`}
                    >
                      {skill}
                    </button>
                  )
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
