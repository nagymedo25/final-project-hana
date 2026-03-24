import React, { useState } from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import TrapPage from './pages/TrapPage'
import WorldScene from './pages/WorldScene'
import MessagePage from './pages/MessagePage'
import DangerMode from './pages/DangerMode'

export default function App() {
    return (
        <div className="mobile-screen bg-black">
            <AnimatePresence mode="wait">
                <Routes>
                    <Route path="/" element={<TrapPage />} />
                    <Route path="/world" element={<WorldScene />} />
                    <Route path="/message" element={<MessagePage />} />
                    <Route path="/danger" element={<DangerMode />} />
                </Routes>
            </AnimatePresence>
        </div>
    )
}
