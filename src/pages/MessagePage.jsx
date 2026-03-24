import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import FallingFlowers from '../components/FallingFlowers'
import FloatingParticles from '../components/FloatingParticles'
import { useSounds } from '../hooks/useSounds'

const MESSAGE_LINES = [
    { text: "انا حاسس بكل اللي بتمري بيه ومش شايفك لوحدك لحظة واحدة ...", delay: 0, style: 'arabic' },
    { text: "حتى في اصعب وقت انتي اقوى مما تتخيلي بكتير ...", delay: 2000, style: 'arabic' },
    { text: "الضغط اللي حواليك مش نهاية الطريق ده جزء من حكاية نجاحك ...", delay: 4000, style: 'arabic' },
    { text: "انا جنبك مش بالكلام بس لكن بدعمي واهتمامي بكل خطوة بتخطيها ...", delay: 6000, style: 'arabic' },
    { text: "واثق انك هتعدي من ده كله وتوصلي للحلم اللي نفسك فيه ...", delay: 8000, style: 'arabic' },

    { text: "———", delay: 10000, style: 'divider' },

    { text: "I know this phase is exhausting but it will not last forever ...", delay: 11000, style: 'english' },
    { text: "You have a light inside you that nothing around you can turn off ...", delay: 13000, style: 'english' },
    { text: "Every small step you take right now truly matters ...", delay: 15000, style: 'english' },
    { text: "You are doing better than you think even if you do not feel it ...", delay: 17000, style: 'english' },
    { text: "I will always be here reminding you how strong you really are ...", delay: 19000, style: 'english' },

    { text: "———", delay: 21000, style: 'divider' },

    { text: "لو الدنيا ضاقت بيكي افتكري ان في حد شايفك عظيمة في كل حالاتك ...", delay: 22000, style: 'arabic' },
    { text: "انتي مش محتاجة تكوني مثالية علشان تبقي كفاية انك بتحاولي ...", delay: 24000, style: 'arabic' },
    { text: "كل تعبك النهاردة بيتحول لقوة هتفيدك بكرة ...", delay: 26000, style: 'arabic' },
    { text: "انا فخور بيكي حتى وانتي تعبانة لانك لسه واقفة ...", delay: 28000, style: 'arabic' },
    { text: "ومهما حصل انا هفضل ثابت جنبك مش هسيبك ...", delay: 30000, style: 'arabic' },

    { text: "———", delay: 32000, style: 'divider' },

    { text: "You are allowed to feel tired but you are not allowed to give up on yourself ...", delay: 33000, style: 'english' },
    { text: "Better days are coming and you will see why you had to stay strong ...", delay: 35000, style: 'english' },
    { text: "Your dreams are still waiting for you do not let anything take them away ...", delay: 37000, style: 'english' },
    { text: "I believe in you in a way you might not see yet ...", delay: 39000, style: 'english' },
    { text: "And I will always stand with you through everything ...", delay: 41000, style: 'english' },
];

export default function MessagePage() {
    const navigate = useNavigate()
    const { playSecret } = useSounds()
    const [visibleLines, setVisibleLines] = useState([])
    const [showButton, setShowButton] = useState(false)
    const scrollRef = useRef(null)

    useEffect(() => {
        const timers = []

        MESSAGE_LINES.forEach((line, i) => {
            const t = setTimeout(() => {
                setVisibleLines((prev) => [...prev, i])
                // Auto scroll
                if (scrollRef.current) {
                    scrollRef.current.scrollTo({
                        top: scrollRef.current.scrollHeight,
                        behavior: 'smooth',
                    })
                }
            }, line.delay)
            timers.push(t)
        })

        const btnTimer = setTimeout(() => setShowButton(true), 36000)
        timers.push(btnTimer)

        return () => timers.forEach(clearTimeout)
    }, [])

    const getLineStyle = (style) => {
        switch (style) {
            case 'arabic-big':
                return {
                    fontFamily: "'Amiri', serif",
                    fontSize: '1.6rem',
                    color: '#fbbf24',
                    textAlign: 'right',
                    direction: 'rtl',
                    fontWeight: 700,
                    textShadow: '0 0 20px rgba(251,191,36,0.5)',
                }
            case 'arabic':
                return {
                    fontFamily: "'Cairo', sans-serif",
                    fontSize: '1rem',
                    color: 'rgba(253,230,138,0.9)',
                    textAlign: 'right',
                    direction: 'rtl',
                    lineHeight: 1.8,
                }
            case 'english':
                return {
                    fontFamily: "'Playfair Display', serif",
                    fontSize: '0.95rem',
                    color: 'rgba(255,255,255,0.85)',
                    textAlign: 'left',
                    lineHeight: 1.7,
                    letterSpacing: '0.01em',
                }
            case 'english-italic':
                return {
                    fontFamily: "'Playfair Display', serif",
                    fontSize: '1rem',
                    color: 'rgba(192,132,252,0.9)',
                    fontStyle: 'italic',
                    textAlign: 'center',
                    letterSpacing: '0.02em',
                }
            case 'divider':
                return {
                    color: 'rgba(251,191,36,0.3)',
                    textAlign: 'center',
                    fontSize: '1.2rem',
                    letterSpacing: '0.5em',
                }
            case 'signature':
                return {
                    fontFamily: "'Playfair Display', serif",
                    fontSize: '1.1rem',
                    color: '#fbbf24',
                    textAlign: 'center',
                    fontStyle: 'italic',
                    fontWeight: 700,
                    textShadow: '0 0 20px rgba(251,191,36,0.6)',
                }
            default:
                return {}
        }
    }

    return (
        <motion.div
            className="mobile-screen magical-bg flex flex-col overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
        >
            {/* Background particles */}
            <FloatingParticles count={20} />

            {/* Falling flowers */}
            <FallingFlowers />

            {/* Header */}
            <div
                className="relative z-20 flex-shrink-0 px-6 pt-8 pb-4 text-center"
                style={{
                    background: 'linear-gradient(to bottom, rgba(26,5,51,0.95) 0%, transparent 100%)',
                }}
            >
                <div className="flex justify-center gap-1 mb-2">
                    {['💛', '🌙', '✨', '🌙', '💛'].map((e, i) => (
                        <motion.span
                            key={i}
                            className="text-sm"
                            animate={{ y: [0, -4, 0] }}
                            transition={{ duration: 2, delay: i * 0.2, repeat: Infinity }}
                        >
                            {e}
                        </motion.span>
                    ))}
                </div>
                <h1
                    className="text-xl font-bold gold-text"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                >
                    My Massege For You
                </h1>
            </div>

            {/* Message scroll area */}
            <div
                ref={scrollRef}
                className="relative z-10 flex-1 overflow-y-auto no-scrollbar px-6 pb-8 space-y-4"
            >
                <AnimatePresence>
                    {visibleLines.map((lineIdx) => {
                        const line = MESSAGE_LINES[lineIdx]
                        return (
                            <motion.p
                                key={lineIdx}
                                className="block"
                                style={getLineStyle(line.style)}
                                initial={{ opacity: 0, y: 15, filter: 'blur(4px)' }}
                                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                                transition={{ duration: 0.7, ease: 'easeOut' }}
                            >
                                {line.text}
                            </motion.p>
                        )
                    })}
                </AnimatePresence>

                {/* Secret button */}
                <AnimatePresence>
                    {showButton && (
                        <motion.div
                            className="flex justify-center pt-8 pb-6"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ type: 'spring', stiffness: 100, damping: 10 }}
                        >
                            <motion.button
                                onClick={() => { playSecret(); navigate('/danger') }}
                                className="relative overflow-hidden rounded-2xl py-4 px-8 text-white font-bold text-sm"
                                style={{
                                    background: 'linear-gradient(135deg, rgba(139,92,246,0.3), rgba(236,72,153,0.3))',
                                    border: '1px solid rgba(192,132,252,0.5)',
                                    backdropFilter: 'blur(10px)',
                                    fontFamily: "'Cairo', sans-serif",
                                }}
                                animate={{
                                    borderColor: [
                                        'rgba(192,132,252,0.5)',
                                        'rgba(251,191,36,0.8)',
                                        'rgba(192,132,252,0.5)',
                                    ],
                                    boxShadow: [
                                        '0 0 15px rgba(139,92,246,0.3)',
                                        '0 0 30px rgba(251,191,36,0.5)',
                                        '0 0 15px rgba(139,92,246,0.3)',
                                    ],
                                }}
                                transition={{ duration: 2.5, repeat: Infinity }}
                                whileHover={{ scale: 1.04 }}
                                whileTap={{ scale: 0.97 }}
                            >
                                <span className="block text-base">🎁 نسيت شي مهم</span>
                                <span
                                    className="block text-xs opacity-70 mt-0.5"
                                    style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic' }}
                                >
                                    I forgot something important
                                </span>
                                {/* Shimmer effect */}
                                <motion.div
                                    className="absolute inset-0 bg-white/10"
                                    initial={{ x: '-100%', skewX: -20 }}
                                    animate={{ x: '200%' }}
                                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 2 }}
                                />
                            </motion.button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    )
}
