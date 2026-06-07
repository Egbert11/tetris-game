export type SoundEffect =
  | 'move'
  | 'rotate'
  | 'softDrop'
  | 'hardDrop'
  | 'lineClear'
  | 'pause'
  | 'resume'
  | 'restart'
  | 'gameOver'

const EFFECTS: Record<
  SoundEffect,
  {
    wave: OscillatorType
    pitches: number[]
    gap?: number
    duration: number
    gain: number
  }
> = {
  move: { wave: 'square', pitches: [260], duration: 0.03, gain: 0.045 },
  rotate: { wave: 'triangle', pitches: [420], duration: 0.045, gain: 0.05 },
  softDrop: { wave: 'square', pitches: [180], duration: 0.025, gain: 0.04 },
  hardDrop: { wave: 'square', pitches: [140, 110], gap: 0.018, duration: 0.055, gain: 0.075 },
  lineClear: { wave: 'triangle', pitches: [360, 480, 640], gap: 0.04, duration: 0.06, gain: 0.07 },
  pause: { wave: 'square', pitches: [220], duration: 0.03, gain: 0.04 },
  resume: { wave: 'square', pitches: [320], duration: 0.03, gain: 0.04 },
  restart: { wave: 'triangle', pitches: [520, 380], gap: 0.02, duration: 0.04, gain: 0.05 },
  gameOver: { wave: 'sawtooth', pitches: [160, 110, 70], gap: 0.03, duration: 0.075, gain: 0.08 },
}

export class SoundManager {
  private readonly context: AudioContext | null
  private muted = false
  private unlocked = false

  constructor() {
    const AudioCtor = window.AudioContext || (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    this.context = AudioCtor ? new AudioCtor() : null
  }

  play(effect: SoundEffect): void {
    if (!this.context || this.muted) {
      return
    }

    void this.ensureRunning().then(() => {
      if (!this.context || this.muted) {
        return
      }

      const now = this.context.currentTime
      const preset = EFFECTS[effect]
      const step = preset.gap ?? preset.duration

      for (let index = 0; index < preset.pitches.length; index += 1) {
        const oscillator = this.context.createOscillator()
        const gain = this.context.createGain()
        const start = now + index * step
        const stop = start + preset.duration

        oscillator.type = preset.wave
        oscillator.frequency.setValueAtTime(preset.pitches[index], start)
        if (effect === 'hardDrop') {
          oscillator.frequency.exponentialRampToValueAtTime(Math.max(40, preset.pitches[index] * 0.72), stop)
        } else if (effect === 'gameOver') {
          oscillator.frequency.exponentialRampToValueAtTime(Math.max(30, preset.pitches[index] * 0.55), stop)
        }

        gain.gain.setValueAtTime(0.0001, start)
        gain.gain.exponentialRampToValueAtTime(preset.gain, start + 0.004)
        gain.gain.exponentialRampToValueAtTime(0.0001, stop)

        oscillator.connect(gain)
        gain.connect(this.context.destination)
        oscillator.start(start)
        oscillator.stop(stop + 0.01)
      }
    })
  }

  mute(): void {
    this.muted = true
  }

  unmute(): void {
    this.muted = false
  }

  private async ensureRunning(): Promise<void> {
    if (!this.context || this.unlocked) {
      return
    }

    if (this.context.state === 'suspended') {
      await this.context.resume()
    }

    this.unlocked = true
  }
}
