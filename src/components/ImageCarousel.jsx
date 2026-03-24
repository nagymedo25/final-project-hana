import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import img1 from '../assets/image1.png'
import img2 from '../assets/image2.jpeg'

const IMAGES = [img1, img2]

export default function ImageCarousel() {
    const [currentIdx, setCurrentIdx] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIdx((prev) => (prev + 1) % IMAGES.length)
        }, 3000)
        return () => clearInterval(interval)
    }, [])

    return (
        <div
            className="relative rounded-full overflow-hidden flex-shrink-0"
            style={{
                width: 200,
                height: 200,
                boxShadow: `
          0 0 0 4px rgba(251,191,36,1),
          0 0 0 10px rgba(251,191,36,0.25),
          0 0 0 18px rgba(251,191,36,0.08),
          0 0 55px rgba(251,191,36,0.8),
          0 0 110px rgba(251,191,36,0.45),
          0 0 180px rgba(192,132,252,0.3)
        `,
            }}
        >
            {/* Both images always mounted — crossfade by animating opacity only, NO gap */}
            {IMAGES.map((src, i) => (
                <motion.img
                    key={src}
                    src={src}
                    alt="Hana"
                    className="absolute inset-0 w-full h-full object-cover"
                    animate={{ opacity: i === currentIdx ? 1 : 0 }}
                    transition={{ duration: 1.0, ease: 'easeInOut' }}
                />
            ))}

            {/* Inner shimmer sweep */}
            <motion.div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.18) 0%, transparent 50%)',
                    zIndex: 10,
                }}
                animate={{ opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 3, repeat: Infinity }}
            />

            {/* Rotating inner gold edge */}
            <motion.div
                className="absolute inset-0 rounded-full pointer-events-none"
                style={{ zIndex: 11 }}
                animate={{
                    boxShadow: [
                        'inset 0 0 25px rgba(251,191,36,0.35)',
                        'inset 0 0 55px rgba(251,191,36,0.7)',
                        'inset 0 0 25px rgba(251,191,36,0.35)',
                    ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
            />
        </div>
    )
}
