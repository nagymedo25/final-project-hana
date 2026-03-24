// Web Audio API sound engine — no extra packages needed
import musicSrc from '../assets/music.mp3'

let ctx = null

// Module-level Audio instance — persists across React route changes
let musicAudio = null
let musicFadeInterval = null

function getMusicAudio() {
    if (!musicAudio) {
        musicAudio = new Audio(musicSrc)
        musicAudio.loop = true
        musicAudio.volume = 0
    }
    return musicAudio
}

function getCtx() {
    if (!ctx) {
        ctx = new (window.AudioContext || window.webkitAudioContext)()
    }
    return ctx
}

function playTone({ frequency = 440, type = 'sine', duration = 0.1, volume = 0.15, delay = 0 }) {
    try {
        const ac = getCtx()
        const osc = ac.createOscillator()
        const gain = ac.createGain()
        osc.connect(gain)
        gain.connect(ac.destination)
        osc.type = type
        osc.frequency.setValueAtTime(frequency, ac.currentTime + delay)
        gain.gain.setValueAtTime(volume, ac.currentTime + delay)
        gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + delay + duration)
        osc.start(ac.currentTime + delay)
        osc.stop(ac.currentTime + delay + duration + 0.05)
    } catch (e) { }
}

function playNoise({ duration = 0.3, volume = 0.1, delay = 0 }) {
    try {
        const ac = getCtx()
        const bufferSize = Math.floor(ac.sampleRate * duration)
        const buffer = ac.createBuffer(1, bufferSize, ac.sampleRate)
        const data = buffer.getChannelData(0)
        for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1
        const source = ac.createBufferSource()
        source.buffer = buffer
        const gain = ac.createGain()
        gain.gain.setValueAtTime(volume, ac.currentTime + delay)
        gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + delay + duration)
        source.connect(gain)
        gain.connect(ac.destination)
        source.start(ac.currentTime + delay)
    } catch (e) { }
}

// Repeating danger alarm
let dangerOsc = null
let dangerGain = null

export function useSounds() {
    // Short button click
    const playClick = () => {
        playTone({ frequency: 520, type: 'sine', duration: 0.08, volume: 0.13 })
        playTone({ frequency: 780, type: 'sine', duration: 0.05, volume: 0.07, delay: 0.04 })
    }

    // Magical golden shimmer — for CTA button, scroll button, etc.
    const playMagical = () => {
        playTone({ frequency: 660, type: 'sine', duration: 0.15, volume: 0.1 })
        playTone({ frequency: 880, type: 'sine', duration: 0.12, volume: 0.08, delay: 0.06 })
        playTone({ frequency: 1100, type: 'sine', duration: 0.1, volume: 0.06, delay: 0.12 })
    }

    // Heavy chaos rumble
    const playChaos = () => {
        try {
            const ac = getCtx()
            const osc = ac.createOscillator()
            const gain = ac.createGain()
            osc.connect(gain)
            gain.connect(ac.destination)
            osc.type = 'sawtooth'
            osc.frequency.setValueAtTime(90, ac.currentTime)
            osc.frequency.linearRampToValueAtTime(35, ac.currentTime + 1.0)
            gain.gain.setValueAtTime(0.1, ac.currentTime)
            gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 1.1)
            osc.start(ac.currentTime)
            osc.stop(ac.currentTime + 1.2)
        } catch (e) { }
        playNoise({ duration: 0.18, volume: 0.09 })
        playNoise({ duration: 0.12, volume: 0.06, delay: 0.35 })
        playNoise({ duration: 0.1, volume: 0.05, delay: 0.65 })
        playNoise({ duration: 0.08, volume: 0.04, delay: 0.9 })
    }

    // Big explosion burst
    const playExplosion = () => {
        playNoise({ duration: 0.55, volume: 0.2 })
        playTone({ frequency: 200, type: 'sawtooth', duration: 0.5, volume: 0.12 })
        playTone({ frequency: 80, type: 'sine', duration: 0.8, volume: 0.14, delay: 0.1 })
        try {
            const ac = getCtx()
            const osc = ac.createOscillator()
            const gain = ac.createGain()
            osc.connect(gain)
            gain.connect(ac.destination)
            osc.type = 'sine'
            osc.frequency.setValueAtTime(250, ac.currentTime + 0.1)
            osc.frequency.linearRampToValueAtTime(1400, ac.currentTime + 0.9)
            gain.gain.setValueAtTime(0.08, ac.currentTime + 0.1)
            gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 1.0)
            osc.start(ac.currentTime + 0.1)
            osc.stop(ac.currentTime + 1.1)
        } catch (e) { }
    }

    // Magical descend — gentle whoosh coming down (high → low)
    const playImageDescend = () => {
        try {
            const ac = getCtx()
            // Whoosh
            const osc = ac.createOscillator()
            const gain = ac.createGain()
            osc.connect(gain)
            gain.connect(ac.destination)
            osc.type = 'sine'
            osc.frequency.setValueAtTime(1200, ac.currentTime)
            osc.frequency.exponentialRampToValueAtTime(300, ac.currentTime + 1.8)
            gain.gain.setValueAtTime(0, ac.currentTime)
            gain.gain.linearRampToValueAtTime(0.08, ac.currentTime + 0.2)
            gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 2.0)
            osc.start(ac.currentTime)
            osc.stop(ac.currentTime + 2.1)
        } catch (e) { }
        // Sparkle chimes on arrival
        playTone({ frequency: 880, type: 'sine', duration: 0.3, volume: 0.07, delay: 1.7 })
        playTone({ frequency: 1100, type: 'sine', duration: 0.25, volume: 0.06, delay: 1.85 })
        playTone({ frequency: 740, type: 'sine', duration: 0.3, volume: 0.05, delay: 1.95 })
    }

    // Very light keystroke tick
    const playTyping = () => {
        playTone({ frequency: 780 + Math.random() * 200, type: 'sine', duration: 0.03, volume: 0.04 })
    }

    // Secret/mystery button
    const playSecret = () => {
        playTone({ frequency: 320, type: 'sine', duration: 0.2, volume: 0.09 })
        playTone({ frequency: 480, type: 'sine', duration: 0.25, volume: 0.07, delay: 0.1 })
        playTone({ frequency: 640, type: 'sine', duration: 0.2, volume: 0.06, delay: 0.2 })
    }

    // Danger alarm beeps
    const playDanger = () => {
        try {
            const ac = getCtx()
            dangerOsc = ac.createOscillator()
            dangerGain = ac.createGain()
            dangerOsc.connect(dangerGain)
            dangerGain.connect(ac.destination)
            dangerOsc.type = 'square'
            dangerOsc.frequency.setValueAtTime(220, ac.currentTime)
            dangerGain.gain.setValueAtTime(0, ac.currentTime)
            const beepInterval = 0.6
            for (let i = 0; i < 20; i++) {
                const t = ac.currentTime + i * beepInterval
                dangerGain.gain.setValueAtTime(0.07, t)
                dangerGain.gain.setValueAtTime(0, t + 0.18)
            }
            dangerOsc.start(ac.currentTime)
            dangerOsc.stop(ac.currentTime + 12)
        } catch (e) { }
    }

    // Background music — fade in on explosion, fade out on danger
    const playMusic = () => {
        try {
            const audio = getMusicAudio()
            if (musicFadeInterval) clearInterval(musicFadeInterval)
            audio.volume = 0
            audio.currentTime = 0
            audio.play().catch(() => { })
            // Fade in: 0 → 0.55 over ~1.5s (30 steps of 50ms)
            let step = 0
            const target = 0.55
            const steps = 30
            musicFadeInterval = setInterval(() => {
                step++
                audio.volume = Math.min(target, (step / steps) * target)
                if (step >= steps) clearInterval(musicFadeInterval)
            }, 50)
        } catch (e) { }
    }

    const stopMusic = () => {
        try {
            const audio = getMusicAudio()
            if (musicFadeInterval) clearInterval(musicFadeInterval)
            // Fade out: current → 0 over ~1s (20 steps of 50ms)
            const startVol = audio.volume
            let step = 0
            const steps = 20
            musicFadeInterval = setInterval(() => {
                step++
                audio.volume = Math.max(0, startVol * (1 - step / steps))
                if (step >= steps) {
                    clearInterval(musicFadeInterval)
                    audio.pause()
                    audio.currentTime = 0
                }
            }, 50)
        } catch (e) { }
    }

    const stopDanger = () => {
        try {
            if (dangerGain) dangerGain.gain.setValueAtTime(0, getCtx().currentTime)
            if (dangerOsc) {
                dangerOsc.stop(getCtx().currentTime + 0.05)
                dangerOsc = null
                dangerGain = null
            }
        } catch (e) { }
    }

    return {
        playClick,
        playMagical,
        playChaos,
        playExplosion,
        playImageDescend,
        playTyping,
        playSecret,
        playDanger,
        stopDanger,
        playMusic,
        stopMusic,
    }
}
