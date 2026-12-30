import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, RotateCcw, Volume2, VolumeX, X } from 'lucide-react'
import { resumeData } from '../../data/resumeData'
import { MonogramEmblem } from './MonogramEmblem'

export function CinematicHUD({
  activeChapter,
  onNavigate,
  soundEnabled,
  onToggleSound,
  onReplayIntro,
}) {
  const [drawerOpen, setDrawerOpen] = useState(false)

  const currentChapterObj =
    resumeData.chapters.find((c) => c.id === activeChapter) || resumeData.chapters[0]

  const handleLinkClick = (id) => {
    setDrawerOpen(false)
    onNavigate(id)
  }

  return (
    <>
      {/* Editorial Top Bar with Hairline Rule (inspired by Image 1) */}
      <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 pt-4 pb-3 bg-gradient-to-b from-[#050507]/95 via-[#050507]/70 to-transparent pointer-events-none">
        <div className="mx-auto max-w-7xl flex items-center justify-between gap-4 border-b border-white/12 pb-3">
          {/* Corner-Bracketed Stacked Monogram */}
          <button
            type="button"
            onClick={() => onNavigate('protagonist')}
            className="pointer-events-auto group flex items-center gap-4 cursor-pointer focus:outline-none"
            aria-label="Scroll to top"
          >
            <div className="corner-brackets flex items-center gap-2 px-2.5 py-1.5 bg-[#09080c]/90 border border-white/10">
              <MonogramEmblem className="h-7 w-9" />
              <div className="leading-[0.88] text-left">
                <span className="block font-display text-sm tracking-[0.14em] text-white">MHM</span>
                <span className="block font-display text-sm tracking-[0.14em] text-[#ff2432]">PM</span>
              </div>
            </div>
            <div className="hidden md:flex flex-col text-left">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.26em] text-[#ff4d57]">
                CH {currentChapterObj.number} // {currentChapterObj.label}
              </span>
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#9ca3af]">
                MAHIMON PM — BEYOND THE CODE
              </span>
            </div>
          </button>

          {/* Controls */}
          <div className="pointer-events-auto flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleSound}
              className={`flex items-center gap-2 px-3.5 py-2 text-[11px] font-mono-tech uppercase tracking-[0.18em] border backdrop-blur-xl transition-all cursor-pointer ${
                soundEnabled
                  ? 'bg-[#ff2432]/20 border-[#ff2432] text-white shadow-[0_0_20px_rgba(255,36,50,0.3)]'
                  : 'bg-[#09080c]/80 border-white/15 text-[#b4bac5] hover:text-white hover:border-white/35'
              }`}
              aria-label={soundEnabled ? 'Mute soundtrack' : 'Enable cinematic soundtrack'}
              title={soundEnabled ? 'Mute soundtrack' : 'Play original ambient soundtrack'}
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5 text-[#ff4d57]" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">{soundEnabled ? 'Audio On' : 'Audio Off'}</span>
            </button>

            <button
              type="button"
              onClick={onReplayIntro}
              className="hidden sm:flex items-center gap-1.5 bg-[#09080c]/80 px-3.5 py-2 text-[11px] font-mono-tech uppercase tracking-[0.18em] text-[#b4bac5] border border-white/15 backdrop-blur-xl hover:text-white hover:border-[#ff2432]/60 transition-colors cursor-pointer"
              aria-label="Replay opening sequence"
              title="Replay Opening Scene"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden lg:inline">Intro</span>
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              className="flex items-center gap-2 bg-[#09080c]/90 px-3.5 py-2 text-[11px] font-mono-tech uppercase tracking-[0.18em] text-white border border-white/20 backdrop-blur-xl hover:border-[#ff2432] transition-colors cursor-pointer"
              aria-label="Open chapter navigation"
            >
              {drawerOpen ? (
                <X className="h-4 w-4 text-[#ff2432]" />
              ) : (
                <Menu className="h-4 w-4 text-[#ff2432]" />
              )}
              <span className="hidden sm:inline">Index</span>
            </button>
          </div>
        </div>
      </header>

      {/* Left-Edge Editorial Vertical Info Strip (Desktop, inspired by Image 1) */}
      <aside
        aria-hidden="true"
        className="fixed left-5 top-1/2 -translate-y-1/2 z-40 hidden 2xl:flex flex-col items-center gap-5 text-[10px] font-mono-tech uppercase tracking-[0.28em] text-[#7c8492]"
      >
        <span className="writing-vertical">SOFTWARE ENGINEER</span>
        <span className="h-12 w-px bg-white/15" />
        <span className="writing-vertical text-[#ff4d57]">KERALA · IN</span>
      </aside>

      {/* Right-Edge Vertical Chapter Progress Rail (Desktop) */}
      <nav
        aria-label="Chapter progress"
        className="fixed right-5 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-end gap-3"
      >
        {resumeData.chapters.map((chapter) => {
          const isActive = chapter.id === activeChapter
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => onNavigate(chapter.id)}
              className="group flex items-center gap-3 py-1 cursor-pointer focus:outline-none"
              aria-label={`Jump to Chapter ${chapter.number}: ${chapter.label}`}
            >
              <span
                className={`font-mono-tech text-[10px] uppercase tracking-[0.22em] transition-all duration-300 ${
                  isActive
                    ? 'opacity-100 text-[#ff4d57] translate-x-0'
                    : 'opacity-0 translate-x-2 text-[#8d95a3] group-hover:opacity-100 group-hover:translate-x-0'
                }`}
              >
                {chapter.number} · {chapter.label}
              </span>
              <span
                className={`block transition-all duration-300 ${
                  isActive
                    ? 'h-[2px] w-7 bg-[#ff2432] shadow-[0_0_12px_#ff2432]'
                    : 'h-[2px] w-2.5 bg-white/25 group-hover:bg-[#ff4d57] group-hover:w-5'
                }`}
              />
            </button>
          )
        })}
      </nav>

      {/* Sharp Editorial Chapter Index Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-[#040406]/90 backdrop-blur-2xl flex items-center justify-center p-6"
            onClick={() => setDrawerOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 14 }}
              transition={{ duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
              className="cinematic-glass cinematic-border-glow w-full max-w-2xl p-6 sm:p-10"
            >
              <div className="flex items-center justify-between border-b border-white/12 pb-5 mb-6">
                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[#ff2432]">
                    Scene Directory
                  </p>
                  <h2 className="font-display text-4xl sm:text-5xl text-white mt-1">
                    BEYOND THE CODE
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="p-2.5 bg-white/5 border border-white/15 text-[#b4bac5] hover:text-white hover:border-[#ff2432] cursor-pointer"
                  aria-label="Close navigation"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {resumeData.chapters.map((chapter) => {
                  const isActive = chapter.id === activeChapter
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => handleLinkClick(chapter.id)}
                      className={`group flex items-center justify-between px-4 py-3.5 text-left border transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#ff2432]/15 border-[#ff2432] text-white'
                          : 'bg-white/[0.02] border-white/10 text-[#b4bac5] hover:bg-white/[0.05] hover:border-white/30 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="font-mono-tech text-xs text-[#ff2432]">
                          {chapter.number}
                        </span>
                        <span className="font-condensed text-lg uppercase tracking-[0.08em]">
                          {chapter.label}
                        </span>
                      </div>
                      <span className="text-xs font-mono-tech text-white/30 group-hover:text-[#ff4d57] transition-colors">
                        →
                      </span>
                    </button>
                  )
                })}
              </div>

              <div className="mt-6 pt-5 border-t border-white/12 flex flex-wrap items-center justify-between gap-3 text-xs font-mono-tech text-[#8d95a3]">
                <span>{resumeData.brand.location}</span>
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false)
                    onReplayIntro()
                  }}
                  className="inline-flex items-center gap-1.5 text-[#ff4d57] hover:text-white transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Replay Opening Sequence
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
