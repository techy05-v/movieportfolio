import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Mail,
  Phone,
  Send,
} from 'lucide-react'
import { resumeData } from '../../data/resumeData'
import { MagneticButton } from '../ui/MagneticButton'
import { MonogramEmblem } from '../ui/MonogramEmblem'

export function FinalScene() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [status, setStatus] = useState({ type: 'idle', text: '' })
  const [copied, setCopied] = useState(false)
  const [showPhone, setShowPhone] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(resumeData.brand.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${resumeData.brand.email}`
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({
        type: 'error',
        text: 'Please complete your name, email address, and message before transmitting.',
      })
      return
    }

    const subject = encodeURIComponent(
      formData.subject.trim() || `Portfolio Inquiry from ${formData.name.trim()}`
    )
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    )

    window.location.href = `mailto:${resumeData.brand.email}?subject=${subject}&body=${body}`
    setStatus({
      type: 'success',
      text: `Your email client has been prepared to message ${resumeData.brand.email}. Thank you for reaching out.`,
    })
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  const { linkedin, github } = resumeData.brand.socials

  return (
    <section
      id="finale"
      data-chapter="finale"
      className="relative pt-28 sm:pt-36 pb-20 px-4 sm:px-8 overflow-hidden hex-grid-bg"
    >
      {/* Volumetric Crimson Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[480px] w-[820px] bg-[radial-gradient(ellipse_at_center,rgba(255,36,50,0.22)_0%,transparent_68%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Massive Cinematic Heading */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-5xl mx-auto mb-16"
        >
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.34em] text-[#ff4d57]">
            Final Scene // Let&apos;s Create the Future
          </p>
          <h2 className="mt-3 font-display text-6xl sm:text-8xl lg:text-[6.2rem] leading-[0.92] text-metallic">
            THE NEXT GREAT STORY{' '}
            <span className="text-crimson-gradient">STARTS HERE.</span>
          </h2>
          <p className="mt-5 max-w-2xl mx-auto text-base sm:text-lg text-[#b4bac5]">
            {resumeData.finale.subtext}
          </p>
        </motion.div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Channels */}
          <div className="lg:col-span-5 space-y-5">
            <div className="cinematic-glass cinematic-border-glow p-6 sm:p-8 space-y-6">
              <div className="border-b border-white/12 pb-4">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.26em] text-[#ff4d57]">
                  Direct Transmission
                </p>
                <h3 className="mt-1 font-display text-3xl text-white">
                  CONNECT WITH MAHIMON PM
                </h3>
              </div>

              {/* Email */}
              <div className="bg-white/[0.03] border border-white/12 p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="bg-[#ff2432]/15 p-2.5 text-[#ff6b74] border border-[#ff2432]/35">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#8d95a3]">
                      Email
                    </p>
                    <a
                      href={`mailto:${resumeData.brand.email}`}
                      className="block truncate text-sm sm:text-base font-medium text-white hover:text-[#ff6b74] transition-colors"
                    >
                      {resumeData.brand.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="shrink-0 bg-white/5 px-3 py-2 text-[11px] font-mono-tech uppercase text-[#d1d5db] border border-white/15 hover:border-[#ff2432] hover:text-white transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                  aria-label="Copy email address"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-[#ff4d57]" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>

              {/* Optional Phone Contact */}
              <div className="bg-white/[0.03] border border-white/12 p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="bg-[#ff2432]/15 p-2.5 text-[#ff6b74] border border-[#ff2432]/35">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#8d95a3]">
                      Phone (Optional Contact)
                    </p>
                    {showPhone ? (
                      <a
                        href={`tel:${resumeData.brand.phone.replace(/\s+/g, '')}`}
                        className="text-sm sm:text-base font-medium text-white hover:text-[#ff6b74] transition-colors"
                      >
                        {resumeData.brand.phone}
                      </a>
                    ) : (
                      <p className="text-xs text-[#9ca3af]">Click to reveal résumé phone number</p>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowPhone((prev) => !prev)}
                  className="shrink-0 bg-white/5 px-3 py-2 text-[11px] font-mono-tech uppercase text-[#d1d5db] border border-white/15 hover:border-[#ff2432] hover:text-white transition-colors cursor-pointer"
                >
                  {showPhone ? 'Hide' : 'Reveal'}
                </button>
              </div>

              {/* Résumé Download */}
              <div className="pt-2">
                <MagneticButton
                  variant="primary"
                  href={resumeData.brand.resumePdfPath}
                  download="Mahimon_PM_Resume.pdf"
                  className="w-full"
                >
                  <Download className="h-4 w-4" />
                  Download Résumé (PDF)
                </MagneticButton>
              </div>

              {(linkedin || github) && (
                <div className="pt-4 border-t border-white/12 flex flex-wrap gap-3">
                  {linkedin && (
                    <a
                      href={linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 bg-white/[0.04] px-4 py-2 text-xs font-mono-tech uppercase tracking-[0.16em] text-[#d1d5db] border border-white/15 hover:border-[#ff2432] hover:text-white"
                    >
                      LinkedIn <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {github && (
                    <a
                      href={github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 bg-white/[0.04] px-4 py-2 text-xs font-mono-tech uppercase tracking-[0.16em] text-[#d1d5db] border border-white/15 hover:border-[#ff2432] hover:text-white"
                    >
                      GitHub <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Professional Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="cinematic-glass cinematic-border-glow p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#9ca3af] mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full bg-[#050507] px-4 py-3.5 text-sm text-white placeholder-[#5e6573] border border-white/15 focus:border-[#ff2432] focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#9ca3af] mb-2"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full bg-[#050507] px-4 py-3.5 text-sm text-white placeholder-[#5e6573] border border-white/15 focus:border-[#ff2432] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#9ca3af] mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Opportunity, Collaboration, or Project Inquiry"
                  className="w-full bg-[#050507] px-4 py-3.5 text-sm text-white placeholder-[#5e6573] border border-white/15 focus:border-[#ff2432] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#9ca3af] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share details about the role, project, or conversation..."
                  className="w-full bg-[#050507] px-4 py-3.5 text-sm text-white placeholder-[#5e6573] border border-white/15 focus:border-[#ff2432] focus:outline-none transition-colors resize-none"
                />
              </div>

              {status.type !== 'idle' && (
                <div
                  role="status"
                  className={`px-4 py-3 text-xs sm:text-sm border ${
                    status.type === 'success'
                      ? 'bg-[#ff2432]/12 border-[#ff2432]/50 text-[#fecaca]'
                      : 'bg-amber-500/12 border-amber-400/50 text-amber-200'
                  }`}
                >
                  {status.text}
                </div>
              )}

              <MagneticButton type="submit" variant="primary" className="w-full sm:w-auto">
                <Send className="h-4 w-4" />
                Send Message
              </MagneticButton>
            </form>
          </div>
        </div>

        {/* Cinematic End Credits Animation */}
        <footer className="mt-28 pt-16 border-t border-white/12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-3 flex flex-col items-center"
          >
            <MonogramEmblem className="h-20 w-24 mb-2" />
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.44em] text-[#ff4d57]">
              {resumeData.finale.credits[0]}
            </p>
            <p className="font-display text-5xl sm:text-7xl tracking-[0.14em] text-metallic leading-none">
              {resumeData.finale.credits[1]}
            </p>
            <p className="font-mono-tech text-xs sm:text-sm uppercase tracking-[0.4em] text-[#c8cdd6]">
              {resumeData.finale.credits[2]}
            </p>
            {/* Signature Horizontal Glowing Crimson Optical Lens Flare */}
            <div className="relative flex items-center justify-center w-full max-w-md h-5 mt-1" aria-hidden="true">
              <div className="h-[2px] w-64 bg-gradient-to-r from-transparent via-[#ff2432] to-transparent shadow-[0_0_20px_#ff2432]" />
              <div className="absolute h-2 w-20 rounded-full bg-[#ff4d57] blur-md opacity-85" />
              <div className="absolute h-0.5 w-8 rounded-full bg-white blur-[1px] opacity-90" />
            </div>
            <p className="pt-2 font-mono-tech text-[11px] text-[#6e7684]">
              {resumeData.brand.location} // {resumeData.brand.email}
            </p>
          </motion.div>
        </footer>
      </div>
    </section>
  )
}
