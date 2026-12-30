/**
 * Original procedural cinematic ambient soundtrack using Web Audio API.
 * Disabled by default; starts only on explicit user toggle.
 */
class CinematicSoundtrackEngine {
  constructor() {
    this.ctx = null
    this.masterGain = null
    this.nodes = []
    this.isPlaying = false
    this.shimmerTimer = null
  }

  start() {
    if (this.isPlaying) return
    const AudioContextClass = window.AudioContext || window.webkitAudioContext
    if (!AudioContextClass) return

    if (!this.ctx) {
      this.ctx = new AudioContextClass()
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume()
    }

    const now = this.ctx.currentTime
    const masterGain = this.ctx.createGain()
    masterGain.gain.setValueAtTime(0.0001, now)
    masterGain.gain.exponentialRampToValueAtTime(0.16, now + 2.2)

    const lowpass = this.ctx.createBiquadFilter()
    lowpass.type = 'lowpass'
    lowpass.frequency.setValueAtTime(620, now)
    lowpass.Q.setValueAtTime(1.2, now)

    lowpass.connect(masterGain)
    masterGain.connect(this.ctx.destination)

    this.masterGain = masterGain
    this.nodes = [masterGain, lowpass]

    // Deep cinematic chord: A1 (55Hz), E2 (82.41Hz), A2 (110Hz), C3 (130.81Hz), E3 (164.81Hz), B3 (246.94Hz)
    const layers = [
      { freq: 55.0, type: 'sine', gain: 0.34, detune: 0 },
      { freq: 82.41, type: 'triangle', gain: 0.16, detune: -4 },
      { freq: 110.0, type: 'sawtooth', gain: 0.08, detune: 5 },
      { freq: 130.81, type: 'sine', gain: 0.12, detune: -3 },
      { freq: 164.81, type: 'triangle', gain: 0.09, detune: 4 },
      { freq: 246.94, type: 'sine', gain: 0.05, detune: 2 },
    ]

    layers.forEach((layer) => {
      const osc = this.ctx.createOscillator()
      const gain = this.ctx.createGain()
      osc.type = layer.type
      osc.frequency.setValueAtTime(layer.freq, now)
      osc.detune.setValueAtTime(layer.detune, now)
      gain.gain.setValueAtTime(layer.gain, now)

      osc.connect(gain)
      gain.connect(lowpass)
      osc.start(now)
      this.nodes.push(osc, gain)
    })

    // Subtle filter breath LFO
    const lfo = this.ctx.createOscillator()
    const lfoGain = this.ctx.createGain()
    lfo.type = 'sine'
    lfo.frequency.setValueAtTime(0.08, now)
    lfoGain.gain.setValueAtTime(240, now)
    lfo.connect(lfoGain)
    lfoGain.connect(lowpass.frequency)
    lfo.start(now)
    this.nodes.push(lfo, lfoGain)

    // Subtle occasional cinematic crystalline chime
    const chimeNotes = [329.63, 392.0, 440.0, 493.88, 523.25, 659.25]
    this.shimmerTimer = window.setInterval(() => {
      if (!this.isPlaying || !this.ctx || !this.masterGain) return
      const t = this.ctx.currentTime
      const freq = chimeNotes[Math.floor(Math.random() * chimeNotes.length)]
      const osc = this.ctx.createOscillator()
      const env = this.ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, t)
      env.gain.setValueAtTime(0.0001, t)
      env.gain.exponentialRampToValueAtTime(0.035, t + 0.8)
      env.gain.exponentialRampToValueAtTime(0.0001, t + 4.2)
      osc.connect(env)
      env.connect(this.masterGain)
      osc.start(t)
      osc.stop(t + 4.3)
    }, 4600)

    this.isPlaying = true
  }

  stop() {
    if (!this.isPlaying || !this.ctx || !this.masterGain) return
    const now = this.ctx.currentTime
    if (this.shimmerTimer) {
      window.clearInterval(this.shimmerTimer)
      this.shimmerTimer = null
    }

    try {
      this.masterGain.gain.cancelScheduledValues(now)
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now)
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.65)
    } catch {
      // Ignore audio ramp edge cases
    }

    const nodesToClean = [...this.nodes]
    this.nodes = []
    this.isPlaying = false

    window.setTimeout(() => {
      nodesToClean.forEach((node) => {
        try {
          if (typeof node.stop === 'function') node.stop()
          if (typeof node.disconnect === 'function') node.disconnect()
        } catch {
          // Already stopped
        }
      })
    }, 750)
  }

  toggle() {
    if (this.isPlaying) {
      this.stop()
      return false
    }
    this.start()
    return true
  }
}

export const soundtrackEngine = new CinematicSoundtrackEngine()
