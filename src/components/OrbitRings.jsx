import React from 'react'
import { motion } from 'framer-motion'

export default function OrbitRings() {
    const rings = [
        {
            size: 240,
            duration: 7,
            color: 'rgba(251,191,36,0.6)',
            tilt: '75deg',
            delay: 0,
            border: 2.5,
            dotColor: '#fbbf24',
            dotSize: 10,
            reverse: false,
        },
        {
            size: 298,
            duration: 12,
            color: 'rgba(192,132,252,0.4)',
            tilt: '60deg',
            delay: -3,
            border: 2,
            dotColor: '#c084fc',
            dotSize: 7,
            reverse: true,
        },
        {
            size: 345,
            duration: 19,
            color: 'rgba(255,107,157,0.28)',
            tilt: '80deg',
            delay: -6,
            border: 1.5,
            dotColor: '#ff6b9d',
            dotSize: 5,
            reverse: false,
        },
    ]

    return (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {rings.map((ring, i) => (
                <motion.div
                    key={i}
                    className="absolute rounded-full"
                    style={{
                        width: ring.size,
                        height: ring.size,
                        border: `${ring.border}px solid ${ring.color}`,
                        boxShadow: `0 0 18px ${ring.color}, inset 0 0 18px ${ring.color}`,
                        rotateX: ring.tilt,
                    }}
                    animate={{ rotateZ: ring.reverse ? [360, 0] : [0, 360] }}
                    transition={{
                        duration: ring.duration,
                        delay: ring.delay,
                        repeat: Infinity,
                        ease: 'linear',
                    }}
                >
                    {/* Leading dot */}
                    <motion.div
                        className="absolute rounded-full"
                        style={{
                            width: ring.dotSize,
                            height: ring.dotSize,
                            backgroundColor: ring.dotColor,
                            boxShadow: `0 0 14px ${ring.dotColor}, 0 0 28px ${ring.dotColor}`,
                            top: -ring.dotSize / 2,
                            left: '50%',
                            transform: 'translateX(-50%)',
                        }}
                    />
                    {/* Trailing dot */}
                    <motion.div
                        className="absolute rounded-full"
                        style={{
                            width: ring.dotSize * 0.6,
                            height: ring.dotSize * 0.6,
                            backgroundColor: ring.dotColor,
                            boxShadow: `0 0 8px ${ring.dotColor}`,
                            bottom: -(ring.dotSize * 0.6) / 2,
                            left: '50%',
                            transform: 'translateX(-50%)',
                            opacity: 0.5,
                        }}
                    />
                </motion.div>
            ))}
        </div>
    )
}
