import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import { useSounds } from '../hooks/useSounds'

// Cinematic phases:
// 0-150ms  : white flash
// 150-350ms: gold burst overlay
// 200ms+   : GSAP particles wave 1 + wave 2
// 500ms+   : dark vortex portal opens
// 900ms+   : four ripple rings expand outward
// 1400ms+  : purple-gold magical world fades in
// 1900ms   : onComplete → navigate

export default function ExplosionOverlay({ onComplete }) {
    const particlesRef = useRef([])
    const wave2Ref = useRef([])
    const { playExplosion, playMusic } = useSounds()

    const colors = [
        '#fbbf24', '#f59e0b', '#fde68a',
        '#ff6b9d', '#c084fc', '#818cf8',
        '#fff', '#fed7aa', '#a78bfa', '#fcd34d',
    ]

    useEffect(() => {
        playExplosion()
        playMusic()

        // Wave 1 — immediate radial burst
        particlesRef.current.forEach((p) => {
            if (!p) return
            const angle = Math.random() * Math.PI * 2
            const dist = 120 + Math.random() * 380
            const size = 5 + Math.random() * 18
            gsap.set(p, { x: 0, y: 0, scale: 1, opacity: 1, width: size, height: size })
            gsap.to(p, {
                x: Math.cos(angle) * dist,
                y: Math.sin(angle) * dist,
                scale: 0,
                opacity: 0,
                duration: 1.0 + Math.random() * 0.6,
                ease: 'expo.out',
                delay: Math.random() * 0.08,
            })
        })

        // Wave 2 — slightly delayed, tighter burst
        wave2Ref.current.forEach((p) => {
            if (!p) return
            const angle = Math.random() * Math.PI * 2
            const dist = 80 + Math.random() * 260
            const size = 3 + Math.random() * 10
            gsap.set(p, { x: 0, y: 0, scale: 1, opacity: 0.9, width: size, height: size })
            gsap.to(p, {
                x: Math.cos(angle) * dist,
                y: Math.sin(angle) * dist,
                scale: 0,
                opacity: 0,
                duration: 0.9 + Math.random() * 0.4,
                ease: 'power3.out',
                delay: 0.18 + Math.random() * 0.12,
            })
        })

        const timer = setTimeout(onComplete, 1900)
        return () => clearTimeout(timer)
    }, [])

    const rippleDelays = [0.85, 1.0, 1.15, 1.3]

    return (
        <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.05 }}
        >
            {/* Phase 1 — White flash */}
            <motion.div
                className="absolute inset-0 bg-white z-10"
                initial={{ opacity: 1 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
            />

            {/* Phase 2 — Gold radial burst fade */}
            <motion.div
                className="absolute inset-0 z-10"
                style={{
                    background: 'radial-gradient(ellipse at center, #fbbf24 0%, rgba(251,191,36,0.4) 30%, transparent 70%)',
                }}
                initial={{ opacity: 0.95 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 0.45, delay: 0.12, ease: 'easeOut' }}
            />

            {/* Phase 3 — Dark vortex portal opening (circular mask expanding) */}
            <motion.div
                className="absolute inset-0 z-20"
                style={{
                    background: 'radial-gradient(ellipse at center, #1a0533 0%, #0d0020 45%, #000 100%)',
                }}
                initial={{ scale: 0, opacity: 0, borderRadius: '100%' }}
                animate={{ scale: 3, opacity: 1, borderRadius: '0%' }}
                transition={{ duration: 0.7, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            />

            {/* Phase 4 — Ripple rings expanding from center */}
            {rippleDelays.map((d, i) => (
                <motion.div
                    key={`ripple-${i}`}
                    className="absolute rounded-full z-30 pointer-events-none"
                    style={{
                        border: `${2 - i * 0.3}px solid ${i % 2 === 0 ? 'rgba(251,191,36,0.7)' : 'rgba(192,132,252,0.5)'}`,
                        boxShadow: `0 0 20px ${i % 2 === 0 ? 'rgba(251,191,36,0.4)' : 'rgba(192,132,252,0.3)'}`,
                    }}
                    initial={{ width: 30, height: 30, opacity: 0.9 }}
                    animate={{ width: 700, height: 700, opacity: 0 }}
                    transition={{ duration: 0.7, delay: d, ease: 'easeOut' }}
                />
            ))}

            {/* Phase 5 — Magical world glow rising */}
            <motion.div
                className="absolute inset-0 z-25 pointer-events-none"
                style={{
                    background: 'radial-gradient(ellipse at 50% 60%, rgba(192,132,252,0.35) 0%, rgba(251,191,36,0.15) 35%, transparent 70%)',
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 1.0 }}
            />

            {/* GSAP particles container */}
            <div className="relative flex items-center justify-center z-40">
                {/* Wave 1 — 90 particles */}
                {Array.from({ length: 90 }).map((_, i) => (
                    <div
                        key={`w1-${i}`}
                        ref={(el) => (particlesRef.current[i] = el)}
                        className="explosion-particle absolute"
                        style={{
                            backgroundColor: colors[i % colors.length],
                            borderRadius: i % 4 === 0 ? '2px' : '50%',
                            boxShadow: `0 0 ${6 + (i % 5) * 3}px ${colors[i % colors.length]}`,
                        }}
                    />
                ))}

                {/* Wave 2 — 60 particles */}
                {Array.from({ length: 60 }).map((_, i) => (
                    <div
                        key={`w2-${i}`}
                        ref={(el) => (wave2Ref.current[i] = el)}
                        className="explosion-particle absolute"
                        style={{
                            backgroundColor: colors[(i + 3) % colors.length],
                            borderRadius: '50%',
                            boxShadow: `0 0 8px ${colors[(i + 3) % colors.length]}`,
                        }}
                    />
                ))}

                {/* Center flash — huge radial glow */}
                <motion.div
                    className="absolute rounded-full pointer-events-none z-10"
                    style={{
                        background: 'radial-gradient(circle, #fff 0%, #fbbf24 20%, #c084fc 50%, transparent 72%)',
                    }}
                    initial={{ width: 40, height: 40, opacity: 1 }}
                    animate={{ width: 650, height: 650, opacity: 0 }}
                    transition={{ duration: 0.55, ease: 'easeOut' }}
                />

                {/* Secondary gold ring burst */}
                <motion.div
                    className="absolute rounded-full pointer-events-none border-4 border-yellow-400"
                    initial={{ width: 40, height: 40, opacity: 1 }}
                    animate={{ width: 520, height: 520, opacity: 0 }}
                    transition={{ duration: 0.65, delay: 0.08, ease: 'easeOut' }}
                    style={{ boxShadow: '0 0 40px #fbbf24, inset 0 0 40px rgba(251,191,36,0.5)' }}
                />
            </div>

            {/* Rising sparkles — 45 pieces */}
            {Array.from({ length: 45 }).map((_, i) => (
                <motion.div
                    key={`rise-${i}`}
                    className="absolute rounded-full pointer-events-none z-35"
                    style={{
                        left: `${5 + Math.random() * 90}%`,
                        bottom: '-10px',
                        width: 2 + Math.random() * 7,
                        height: 2 + Math.random() * 7,
                        backgroundColor: colors[i % colors.length],
                        boxShadow: `0 0 10px ${colors[i % colors.length]}, 0 0 20px ${colors[i % colors.length]}`,
                    }}
                    initial={{ y: 0, opacity: 0 }}
                    animate={{ y: -(400 + Math.random() * 500), opacity: [0, 1, 1, 0] }}
                    transition={{
                        duration: 1.1 + Math.random() * 0.7,
                        delay: 0.1 + Math.random() * 0.55,
                        ease: 'easeOut',
                    }}
                />
            ))}
        </motion.div>
    )
}
