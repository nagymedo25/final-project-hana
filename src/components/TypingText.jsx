import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function TypingText({ text, speed = 45, className = '', style = {} }) {
    const [displayed, setDisplayed] = useState('')
    const [done, setDone] = useState(false)

    useEffect(() => {
        let i = 0
        setDisplayed('')
        setDone(false)
        const interval = setInterval(() => {
            if (i < text.length) {
                setDisplayed(text.slice(0, i + 1))
                i++
            } else {
                setDone(true)
                clearInterval(interval)
            }
        }, speed)
        return () => clearInterval(interval)
    }, [text, speed])

    return (
        <span
            className={`${className} ${!done ? 'cursor-blink' : ''}`}
            style={style}
        >
            {displayed}
        </span>
    )
}
