import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { gsap } from 'gsap'
import FloatingParticles from '../components/FloatingParticles'
import OrbitRings from '../components/OrbitRings'
import ImageCarousel from '../components/ImageCarousel'
import TypingText from '../components/TypingText'
import LightRays from '../components/LightRays'
import { useSounds } from '../hooks/useSounds'

export default function WorldScene() {
    const navigate = useNavigate()
    const { playImageDescend, playMagical } = useSounds()
    const containerRef = useRef(null)
    const [showImage, setShowImage] = useState(false)
    const [showName, setShowName] = useState(false)
    const [showCta, setShowCta] = useState(false)
    const [showArrivalBurst, setShowArrivalBurst] = useState(false)
    const [impactFlash, setImpactFlash] = useState(false)

    useEffect(() => {
        const t1 = setTimeout(() => {
            setShowImage(true)
            playImageDescend()
            // Screen shake during descent (royal tremor)
            gsap.to(containerRef.current, {
                x: () => gsap.utils.random(-5, 5),
                y: () => gsap.utils.random(-4, 4),
                duration: 0.06,
                repeat: 22,
                yoyo: true,
                ease: 'none',
                delay: 0.4,
                onComplete: () => gsap.set(containerRef.current, { x: 0, y: 0 }),
            })
            // Impact shake + flash when image lands
            setTimeout(() => {
                setShowArrivalBurst(true)
                setImpactFlash(true)
                setTimeout(() => setImpactFlash(false), 400)
                gsap.to(containerRef.current, {
                    x: () => gsap.utils.random(-8, 8),
                    y: () => gsap.utils.random(-6, 6),
                    duration: 0.04,
                    repeat: 8,
                    yoyo: true,
                    ease: 'none',
                    onComplete: () => gsap.set(containerRef.current, { x: 0, y: 0 }),
                })
            }, 1750)
        }, 600)
        const t2 = setTimeout(() => setShowName(true), 2200)
        const t3 = setTimeout(() => setShowCta(true), 4200)
        return () => {
            clearTimeout(t1)
            clearTimeout(t2)
            clearTimeout(t3)
        }
    }, [])

    const burstColors = ['#fbbf24', '#fde68a', '#c084fc', '#ff6b9d', '#fff', '#f59e0b']

    return (
        <motion.div
            ref={containerRef}
            className="mobile-screen magical-bg flex flex-col items-center overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.8 }}
        >
            <LightRays />
            <FloatingParticles count={35} />

            {/* Impact flash on landing */}
            <AnimatePresence>
                {impactFlash && (
                    <motion.div
                        className="absolute inset-0 z-50 pointer-events-none"
                        style={{ background: 'radial-gradient(ellipse at center, rgba(251,191,36,0.55) 0%, transparent 70%)' }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ duration: 0.4, ease: 'easeOut' }}
                    />
                )}
            </AnimatePresence>

            <div className="relative z-10 flex flex-col items-center w-full px-6 pt-14 pb-10">

                {/* Top decorative line */}
                <motion.div
                    className="flex items-center gap-3 mb-8"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                >
                    <div className="h-px w-16 bg-gradient-to-r from-transparent to-yellow-400/60" />
                    <span className="text-yellow-400/60 text-xs tracking-widest uppercase">✦ magical world ✦</span>
                    <div className="h-px w-16 bg-gradient-to-l from-transparent to-yellow-400/60" />
                </motion.div>

                {/* Image container with rings */}
                <div className="relative flex items-center justify-center mb-6" style={{ width: 360, height: 390 }}>
                    <OrbitRings />

                    {/* Golden comet trail (vertical streak during descent) */}
                    <AnimatePresence>
                        {showImage && (
                            <motion.div
                                className="absolute top-0 left-1/2 -translate-x-1/2 rounded-full pointer-events-none z-10"
                                style={{
                                    width: 4,
                                    background: 'linear-gradient(to bottom, rgba(251,191,36,0) 0%, rgba(251,191,36,0.9) 50%, rgba(255,255,255,1) 100%)',
                                }}
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 320, opacity: [0, 0.8, 0] }}
                                transition={{ duration: 1.6, ease: 'easeIn', delay: 0.1 }}
                            />
                        )}
                    </AnimatePresence>

                    {/* Image descending like a royal sun */}
                    <AnimatePresence>
                        {showImage && (
                            <motion.div
                                className="relative z-20"
                                initial={{ y: -420, opacity: 0, scale: 0.35 }}
                                animate={{ y: 0, opacity: 1, scale: 1 }}
                                transition={{
                                    type: 'spring',
                                    stiffness: 22,
                                    damping: 14,
                                    duration: 2.5,
                                }}
                            >
                                {/* Glow halo that pulses during descent */}
                                <motion.div
                                    className="absolute inset-0 rounded-full pointer-events-none -z-10"
                                    style={{
                                        background: 'radial-gradient(circle, rgba(251,191,36,0.5) 0%, transparent 70%)',
                                    }}
                                    animate={{
                                        scale: [1.2, 1.6, 1.2],
                                        opacity: [0.6, 1, 0.6],
                                    }}
                                    transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                                />
                                <ImageCarousel />
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Arrival burst particles */}
                    <AnimatePresence>
                        {showArrivalBurst && (
                            <>
                                {Array.from({ length: 18 }).map((_, i) => {
                                    const angle = (i / 18) * Math.PI * 2
                                    const dist = 70 + Math.random() * 50
                                    return (
                                        <motion.div
                                            key={`burst-${i}`}
                                            className="absolute rounded-full pointer-events-none z-30"
                                            style={{
                                                width: 3 + Math.random() * 5,
                                                height: 3 + Math.random() * 5,
                                                backgroundColor: burstColors[i % burstColors.length],
                                                boxShadow: `0 0 8px ${burstColors[i % burstColors.length]}`,
                                            }}
                                            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                                            animate={{
                                                x: Math.cos(angle) * dist,
                                                y: Math.sin(angle) * dist,
                                                opacity: 0,
                                                scale: 0,
                                            }}
                                            transition={{ duration: 0.9, ease: 'easeOut' }}
                                        />
                                    )
                                })}
                            </>
                        )}
                    </AnimatePresence>

                    {/* Ground glow under image */}
                    {showImage && (
                        <motion.div
                            className="absolute bottom-0 w-36 h-8 rounded-full blur-xl z-10"
                            style={{ background: 'rgba(251,191,36,0.35)' }}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: [0, 0.7, 0.4, 0.7] }}
                            transition={{ duration: 3, delay: 2, repeat: Infinity, repeatType: 'mirror' }}
                        />
                    )}
                </div>

                {/* Name typing */}
                <AnimatePresence>
                    {showName && (
                        <motion.div
                            className="text-center mb-3"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <TypingText
                                text="Hana Mohamed"
                                speed={45}
                                className="text-3xl font-bold gold-text"
                                style={{ fontFamily: "'Playfair Display', serif" }}
                            />
                            <motion.div
                                className="flex justify-center gap-2 mt-2"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 1.2, duration: 0.5 }}
                            >
                                {['#fbbf24', '#c084fc', '#ff6b9d', '#c084fc', '#fbbf24'].map((c, i) => (
                                    <div
                                        key={i}
                                        className="w-1.5 h-1.5 rounded-full"
                                        style={{ backgroundColor: c, boxShadow: `0 0 6px ${c}` }}
                                    />
                                ))}
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* CTA */}
                <AnimatePresence>
                    {showCta && (
                        <motion.div
                            className="flex flex-col items-center gap-5 mt-2"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7 }}
                        >
                            <p
                                className="text-center text-sm leading-relaxed px-4"
                                style={{
                                    color: 'rgba(253,230,138,0.85)',
                                    fontFamily: "'Playfair Display', serif",
                                    fontStyle: 'italic',
                                }}
                            >
                                Click to know how important<br />you are to me
                            </p>

                            <motion.button
                                onClick={() => { playMagical(); navigate('/message') }}
                                className="relative overflow-hidden rounded-full font-bold text-black px-10 py-3.5 text-sm"
                                style={{
                                    background: 'linear-gradient(135deg, #fde68a, #f59e0b, #fbbf24)',
                                    fontFamily: "'Cairo', sans-serif",
                                }}
                                whileHover={{ scale: 1.08 }}
                                whileTap={{ scale: 0.95 }}
                                animate={{
                                    boxShadow: [
                                        '0 0 25px rgba(251,191,36,0.6)',
                                        '0 0 50px rgba(251,191,36,0.95)',
                                        '0 0 25px rgba(251,191,36,0.6)',
                                    ],
                                }}
                                transition={{ duration: 2, repeat: Infinity }}
                            >
                                <span className="relative z-10">✨ اضغطي هنا ✨</span>
                                <motion.div
                                    className="absolute inset-0 bg-white/30"
                                    initial={{ x: '-100%', skewX: -20 }}
                                    animate={{ x: '200%' }}
                                    transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1.5 }}
                                />
                            </motion.button>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Bottom Arabic quote */}
                <AnimatePresence>
                    {showCta && (
                        <motion.p
                            className="text-xs text-center mt-8 leading-relaxed"
                            style={{ color: 'rgba(253,230,138,0.4)', fontFamily: "'Amiri', serif" }}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.8, duration: 1 }}
                        >
                            من النجوم إلى القمر، أنتِ أجمل
                        </motion.p>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    )
}
