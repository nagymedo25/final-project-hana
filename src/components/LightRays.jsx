import React, { useMemo } from 'react'
import { motion } from 'framer-motion'

export default function LightRays() {
    const rays = useMemo(() => Array.from({ length: 8 }).map((_, i) => ({
        id: i,
        angle: (i * 45) + Math.random() * 20 - 10,
        opacity: 0.03 + Math.random() * 0.06,
        width: 40 + Math.random() * 80,
        duration: 4 + Math.random() * 4,
        delay: Math.random() * 4,
    })), [])

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0"
            style={{ perspective: '800px' }}
        >
            {/* Center glow */}
            <motion.div
                className="absolute rounded-full"
                style={{
                    width: 300,
                    height: 300,
                    top: '30%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    background: 'radial-gradient(circle, rgba(251,191,36,0.12) 0%, rgba(192,132,252,0.06) 40%, transparent 70%)',
                }}
                animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 5, repeat: Infinity }}
            />

            {/* Rays */}
            {rays.map((ray) => (
                <motion.div
                    key={ray.id}
                    className="absolute"
                    style={{
                        width: `${ray.width}px`,
                        height: '200%',
                        top: '-50%',
                        left: '50%',
                        transformOrigin: 'bottom center',
                        rotate: `${ray.angle}deg`,
                        background: `linear-gradient(to top, transparent 0%, rgba(251,191,36,${ray.opacity}) 40%, transparent 100%)`,
                    }}
                    animate={{
                        opacity: [ray.opacity * 0.5, ray.opacity * 2, ray.opacity * 0.5],
                        scaleX: [0.8, 1.2, 0.8],
                    }}
                    transition={{
                        duration: ray.duration,
                        delay: ray.delay,
                        repeat: Infinity,
                        ease: 'easeInOut',
                    }}
                />
            ))}

            {/* Stardust dots */}
            {Array.from({ length: 25 }).map((_, i) => (
                <motion.div
                    key={`star-${i}`}
                    className="absolute rounded-full bg-white"
                    style={{
                        width: 1 + Math.random() * 2,
                        height: 1 + Math.random() * 2,
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                    }}
                    animate={{ opacity: [0, 0.8, 0] }}
                    transition={{
                        duration: 1.5 + Math.random() * 3,
                        delay: Math.random() * 5,
                        repeat: Infinity,
                    }}
                />
            ))}
        </div>
    )
}
