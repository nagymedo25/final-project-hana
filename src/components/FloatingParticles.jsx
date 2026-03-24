import React, { useMemo } from 'react'
import { motion } from 'framer-motion'

const COLORS = [
    '#fbbf24', '#f59e0b', '#fde68a',
    '#ff6b9d', '#c084fc', '#818cf8',
    '#38bdf8', '#34d399', '#fff',
]

export default function FloatingParticles({ count = 30 }) {
    const particles = useMemo(() => {
        return Array.from({ length: count }).map((_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: 1.5 + Math.random() * 4,
            color: COLORS[i % COLORS.length],
            duration: 4 + Math.random() * 6,
            delay: Math.random() * 5,
            amplitude: 15 + Math.random() * 30,
        }))
    }, [count])

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
            {particles.map((p) => (
                <motion.div
                    key={p.id}
                    className="absolute rounded-full"
                    style={{
                        left: `${p.x}%`,
                        top: `${p.y}%`,
                        width: p.size,
                        height: p.size,
                        backgroundColor: p.color,
                        boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
                    }}
                    animate={{
                        y: [-p.amplitude / 2, p.amplitude / 2, -p.amplitude / 2],
                        x: [-p.amplitude / 3, p.amplitude / 3, -p.amplitude / 3],
                        opacity: [0.2, 0.9, 0.2],
                        scale: [0.8, 1.3, 0.8],
                    }}
                    transition={{
                        duration: p.duration,
                        delay: p.delay,
                        repeat: Infinity,
                        ease: 'easeInOut',
                    }}
                />
            ))}
        </div>
    )
}
