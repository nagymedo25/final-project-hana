import React, { useMemo, useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const FLOWER_EMOJIS = ['🌸', '🌺', '✿', '🌼', '🌹', '💮', '🌷', '✾', '❀', '💛', '⭐', '✨']

export default function FallingFlowers() {
    const [flowers, setFlowers] = useState([])

    useEffect(() => {
        const initialFlowers = Array.from({ length: 12 }).map((_, i) => createFlower(i))
        setFlowers(initialFlowers)

        const interval = setInterval(() => {
            setFlowers((prev) => {
                const newFlower = createFlower(Date.now())
                // Keep max 20 flowers
                const updated = [...prev, newFlower]
                return updated.length > 20 ? updated.slice(updated.length - 20) : updated
            })
        }, 600)

        return () => clearInterval(interval)
    }, [])

    function createFlower(id) {
        return {
            id,
            emoji: FLOWER_EMOJIS[Math.floor(Math.random() * FLOWER_EMOJIS.length)],
            x: 5 + Math.random() * 90, // % from left
            size: 0.8 + Math.random() * 1.2,
            duration: 4 + Math.random() * 5,
            delay: Math.random() * 0.5,
            sway: -30 + Math.random() * 60, // horizontal sway in px
            rotation: Math.random() * 360,
        }
    }

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
            {flowers.map((flower) => (
                <motion.div
                    key={flower.id}
                    className="absolute"
                    style={{
                        left: `${flower.x}%`,
                        fontSize: `${flower.size * 18}px`,
                        top: '-40px',
                    }}
                    initial={{ y: -40, x: 0, rotate: 0, opacity: 1 }}
                    animate={{
                        y: '110vh',
                        x: flower.sway,
                        rotate: flower.rotation,
                        opacity: [1, 1, 0.8, 0],
                    }}
                    transition={{
                        duration: flower.duration,
                        delay: flower.delay,
                        ease: 'linear',
                    }}
                    onAnimationComplete={() => {
                        setFlowers((prev) => prev.filter((f) => f.id !== flower.id))
                    }}
                />
            ))}
        </div>
    )
}
