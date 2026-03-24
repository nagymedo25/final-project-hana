import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useSounds } from '../hooks/useSounds'

export default function DangerMode() {
    const navigate = useNavigate()
    const [phase, setPhase] = useState('warning') // warning | unlocked
    const { playDanger, stopDanger, playClick, stopMusic } = useSounds()

    useEffect(() => {
        stopMusic()
        playDanger()
        return () => stopDanger()
    }, [])

    const handleUnderstand = () => {
        playClick()
        stopDanger()
        setPhase('unlocked')
        setTimeout(() => navigate('/'), 2000)
    }

    return (
        <motion.div
            className="mobile-screen flex flex-col items-center justify-center overflow-hidden relative"
            style={{ background: '#000' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
        >
            {/* Red vignette border */}
            <motion.div
                className="absolute inset-0 pointer-events-none z-50"
                animate={{
                    boxShadow: [
                        'inset 0 0 80px rgba(239,68,68,0.5), inset 0 0 200px rgba(239,68,68,0.2)',
                        'inset 0 0 120px rgba(239,68,68,0.8), inset 0 0 250px rgba(239,68,68,0.4)',
                        'inset 0 0 80px rgba(239,68,68,0.5), inset 0 0 200px rgba(239,68,68,0.2)',
                    ],
                }}
                transition={{ duration: 1.5, repeat: Infinity }}
            />

            {/* Scanlines */}
            <div
                className="absolute inset-0 pointer-events-none z-40 opacity-10"
                style={{
                    backgroundImage:
                        'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(239,68,68,0.1) 2px, rgba(239,68,68,0.1) 4px)',
                }}
            />

            {/* Floating red particles */}
            {Array.from({ length: 15 }).map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute rounded-full pointer-events-none"
                    style={{
                        width: 2 + Math.random() * 4,
                        height: 2 + Math.random() * 4,
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        background: '#ef4444',
                        boxShadow: '0 0 8px #ef4444',
                    }}
                    animate={{ opacity: [0, 0.8, 0], scale: [0, 1.5, 0] }}
                    transition={{
                        duration: 1.5 + Math.random() * 2,
                        delay: Math.random() * 3,
                        repeat: Infinity,
                    }}
                />
            ))}

            <AnimatePresence mode="wait">
                {phase === 'unlocked' ? (
                    <motion.div
                        key="unlocked"
                        className="flex flex-col items-center gap-4 px-8 text-center z-10"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: 'spring', stiffness: 120 }}
                    >
                        <motion.div
                            className="text-6xl"
                            animate={{ rotate: [0, 10, -10, 0] }}
                            transition={{ duration: 0.5, repeat: 2 }}
                        >
                            ✅
                        </motion.div>
                        <p
                            className="text-green-400 text-xl font-bold"
                            style={{ textShadow: '0 0 20px rgba(74,222,128,0.8)' }}
                        >
                            Returning...
                        </p>
                    </motion.div>
                ) : (
                    <motion.div
                        key="danger"
                        className="flex flex-col items-center gap-6 px-6 text-center z-10 w-full"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        {/* WARNING header */}
                        <motion.div className="flex flex-col items-center gap-1">
                            <motion.div
                                className="text-5xl"
                                animate={{ rotate: [0, -5, 5, 0] }}
                                transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 1.5 }}
                            >
                                ⚠️
                            </motion.div>
                            <h1
                                className="text-4xl font-black tracking-widest mt-1"
                                style={{
                                    color: '#ef4444',
                                    fontFamily: "'Cairo', sans-serif",
                                    animation: 'dangerPulse 1.5s ease-in-out infinite',
                                }}
                            >
                                WARNING
                            </h1>
                            <div className="text-red-500 text-xs tracking-widest font-bold opacity-70" style={{ letterSpacing: '0.3em' }}>
                                ─── ALERT ───
                            </div>
                        </motion.div>

                        <div className="w-full h-px bg-gradient-to-r from-transparent via-red-500 to-transparent opacity-60" />

                        {/* Message */}
                        <motion.div
                            className="rounded-2xl p-5 w-full"
                            style={{
                                background: 'rgba(239,68,68,0.08)',
                                border: '1px solid rgba(239,68,68,0.3)',
                                backdropFilter: 'blur(10px)',
                            }}
                        >
                            <p className="text-white text-base leading-relaxed mb-3" style={{ fontFamily: "'Cairo', sans-serif" }}>
                                🔍 بصي و افتحي بسرعة :
                            </p>
                            <p
                                className="text-red-400 text-xl font-bold leading-relaxed"
                                style={{
                                    fontFamily: "'Playfair Display', serif",
                                    textShadow: '0 0 15px rgba(239,68,68,0.6)',
                                }}
                            >
                                "الجيب الأول ( الصغير ) في شنطتك"
                            </p>
                            <p className="text-white/60 text-sm mt-2 italic" style={{ fontFamily: "'Playfair Display', serif" }}>
                                Look in the first pocket<br />of your bag
                            </p>
                        </motion.div>

                        <div className="w-full h-px bg-gradient-to-r from-transparent via-red-500 to-transparent opacity-40" />

                        {/* BUTTON instead of input */}
                        <motion.button
                            onClick={handleUnderstand}
                            className="relative overflow-hidden w-full rounded-2xl py-4 px-8 font-bold text-white text-base"
                            style={{
                                fontFamily: "'Cairo', sans-serif",
                                background: 'rgba(239,68,68,0.12)',
                                border: '1.5px solid rgba(239,68,68,0.6)',
                                backdropFilter: 'blur(10px)',
                            }}
                            animate={{
                                borderColor: [
                                    'rgba(239,68,68,0.5)',
                                    'rgba(239,68,68,1)',
                                    'rgba(239,68,68,0.5)',
                                ],
                                boxShadow: [
                                    '0 0 15px rgba(239,68,68,0.3)',
                                    '0 0 40px rgba(239,68,68,0.7)',
                                    '0 0 15px rgba(239,68,68,0.3)',
                                ],
                            }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            whileTap={{ scale: 0.97 }}
                            whileHover={{ scale: 1.03 }}
                        >
                            <span className="relative z-10">I understand</span>
                            {/* Shimmer */}
                            <motion.div
                                className="absolute inset-0 bg-red-500/10"
                                initial={{ x: '-100%', skewX: -15 }}
                                animate={{ x: '200%' }}
                                transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 1 }}
                            />
                        </motion.button>

                        <motion.p
                            className="text-red-900 text-xs text-center"
                            animate={{ opacity: [0.4, 0.8, 0.4] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            ⚠️ CLASSIFIED MISSION ⚠️
                        </motion.p>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    )
}
