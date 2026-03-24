import React, { useRef, useState, useLayoutEffect } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import { gsap } from 'gsap'
import { AnimatePresence } from 'framer-motion'
import ExplosionOverlay from '../components/ExplosionOverlay'
import { useSounds } from '../hooks/useSounds'

export default function TrapPage() {
    const navigate = useNavigate()
    const btnRef = useRef(null)
    const pageRef = useRef(null)
    const chaosBtnRef = useRef(null)
    const initialPos = useRef({ left: 0, top: 0, width: 0, height: 0 })
    const [phase, setPhase] = useState('idle') // idle | chaos | exploding
    const { playClick, playChaos } = useSounds()

    const handleDownloadClick = () => {
        if (phase !== 'idle') return
        playClick()

        // Capture real button position before anything changes
        const rect = btnRef.current.getBoundingClientRect()
        initialPos.current = { left: rect.left, top: rect.top, width: rect.width, height: rect.height }

        setPhase('chaos')
    }

    // Run chaos AFTER chaos button portal has mounted (useLayoutEffect fires after DOM update)
    useLayoutEffect(() => {
        if (phase !== 'chaos') return

        const chaosBtn = chaosBtnRef.current
        if (!chaosBtn) return

        const { left, top } = initialPos.current
        const vw = window.innerWidth
        const vh = window.innerHeight
        const bw = chaosBtn.offsetWidth || initialPos.current.width
        const bh = chaosBtn.offsetHeight || initialPos.current.height

        // Place chaos button exactly where real button was
        gsap.set(chaosBtn, { left, top, rotation: 0, scale: 1, filter: 'blur(0px)' })

        // Screen shake on page
        gsap.to(pageRef.current, {
            x: () => gsap.utils.random(-10, 10),
            y: () => gsap.utils.random(-10, 10),
            duration: 0.04,
            repeat: 70,
            yoyo: true,
            ease: 'none',
        })
        playChaos()

        // Chaos positions using FIXED left/top — truly full-screen, all 4 edges & corners
        const positions = [
            // Right edge
            { left: vw - bw - 4, top: vh * 0.5 - bh / 2, rotation: 20, scale: 1.5, blur: 3 },
            // Top edge
            { left: vw * 0.5 - bw / 2, top: 4, rotation: -15, scale: 0.7, blur: 4 },
            // Left edge
            { left: 4, top: vh * 0.4 - bh / 2, rotation: 10, scale: 1.4, blur: 3 },
            // Bottom edge
            { left: vw * 0.6 - bw / 2, top: vh - bh - 4, rotation: -20, scale: 0.65, blur: 3 },
            // Top-right corner
            { left: vw - bw - 4, top: 4, rotation: 28, scale: 1.6, blur: 5 },
            // Bottom-left corner
            { left: 4, top: vh - bh - 4, rotation: -25, scale: 0.7, blur: 4 },
            // Top-left corner
            { left: 4, top: 4, rotation: -30, scale: 1.3, blur: 5 },
            // Bottom-right corner
            { left: vw - bw - 4, top: vh - bh - 4, rotation: 22, scale: 1.6, blur: 4 },
            // Right edge mid
            { left: vw - bw - 4, top: vh * 0.7, rotation: -12, scale: 0.75, blur: 3 },
            // Top center hard
            { left: vw * 0.3 - bw / 2, top: 4, rotation: 18, scale: 1.2, blur: 5 },
            // Bottom center hard
            { left: vw * 0.2, top: vh - bh - 4, rotation: -8, scale: 1.5, blur: 3 },
            // Left edge bottom
            { left: 4, top: vh * 0.8 - bh / 2, rotation: 25, scale: 0.8, blur: 4 },
        ]

        const tl = gsap.timeline({
            onComplete: () => {
                gsap.to(pageRef.current, { x: 0, y: 0, duration: 0.1 })
                setPhase('exploding')
            },
        })

        positions.forEach((pos) => {
            tl.to(chaosBtn, {
                left: pos.left,
                top: pos.top,
                rotation: pos.rotation,
                scale: pos.scale,
                filter: `blur(${pos.blur}px)`,
                duration: 0.17,
                ease: 'power4.inOut',
            })
        })

        // Snap back to original position before explosion
        tl.to(chaosBtn, {
            left: initialPos.current.left,
            top: initialPos.current.top,
            rotation: 0,
            scale: 1.8,
            filter: 'blur(0px)',
            duration: 0.22,
            ease: 'back.out(2)',
        })
    }, [phase])

    const btnClass =
        'font-bold py-4 px-10 rounded-xl text-base shadow-lg text-white'
    const btnStyle = {
        fontFamily: "'Cairo', sans-serif",
        background: '#1d4ed8',
        boxShadow: '0 4px 15px rgba(29, 78, 216, 0.4)',
        whiteSpace: 'nowrap',
    }

    return (
        <div
            ref={pageRef}
            className="mobile-screen trap-bg flex flex-col"
            style={{ fontFamily: "'Cairo', sans-serif" }}
        >
            {/* Header */}
            <div className="bg-blue-700 text-white px-4 py-3 flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-sm font-bold">
                    📚
                </div>
                <div>
                    <p className="text-sm font-semibold">بوابة التعلم الإلكتروني</p>
                    <p className="text-xs opacity-70">Student Portal v2.4</p>
                </div>
            </div>

            {/* Breadcrumb */}
            <div className="bg-gray-100 border-b border-gray-200 px-4 py-2 text-xs text-gray-500">
                الرئيسية &rsaquo; المواد الدراسية &rsaquo; الاعتماد الدولي &rsaquo; المهام
            </div>

            {/* Content */}
            <div className="flex-1 px-4 py-5 overflow-y-auto no-scrollbar">
                {/* Notice box */}
                <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-3 mb-4 text-xs text-yellow-800">
                    <p className="font-bold mb-1">⚠️ تنبيه هام</p>
                    <p>آخر موعد لتسليم المهمة: الأحد 6 / 4 الساعة 11:59 م</p>
                </div>

                <h1 className="text-gray-800 font-bold text-lg mb-1">
                    مهمة Final Project الاعتماد الدولي
                </h1>
                <p className="text-gray-500 text-xs mb-4">
                    International Accreditation — Final Project Submission
                </p>

                {/* Fake metadata */}
                <div className="grid grid-cols-2 gap-2 mb-5 text-xs">
                    {[
                        { label: 'المادة', value: 'الاعتماد الدولي' },
                        { label: 'الرمز', value: 'ACCR-401' },
                        { label: 'الدرجة', value: '100%' },
                        { label: 'النوع', value: 'ملف مضغوط' },
                    ].map((item) => (
                        <div key={item.label} className="bg-white border border-gray-200 rounded-lg p-2">
                            <p className="text-gray-400">{item.label}</p>
                            <p className="font-semibold text-gray-700">{item.value}</p>
                        </div>
                    ))}
                </div>

                {/* Description */}
                <div className="bg-white border border-gray-200 rounded-lg p-4 mb-5 text-xs leading-relaxed text-gray-600">
                    <h3 className="font-bold text-gray-700 mb-2">وصف المهمة:</h3>
                    <p className="mb-2">
                        يُطلب من الطالب إعداد مشروع نهائي شامل يتعلق بمعايير الاعتماد الدولي وفق متطلبات الهيئة الوطنية
                        للتقييم والاعتماد الأكاديمي. يجب أن يتضمن المشروع تحليلاً مفصلاً للمعايير الأكاديمية المعتمدة دولياً،
                        وتقييم مدى توافق المؤسسة التعليمية مع هذه المعايير.
                    </p>
                    <p className="mb-2">
                        يشمل المشروع: إعداد تقرير ذاتي للمؤسسة، تحليل نقاط القوة والضعف، وضع خطة تحسين مستدامة،
                        وتوثيق الأدلة والشواهد وفق نماذج الاعتماد الدولي المعتمدة.
                    </p>
                    <p className="text-gray-400 italic">
                        ملاحظة: يُرفع الملف المضغوط عبر البوابة الإلكترونية قبل انتهاء الموعد المحدد.
                    </p>
                </div>

                {/* Filler */}
                <div className="text-xs text-gray-400 leading-loose mb-8 space-y-1">
                    <p>المرجع: دليل الجودة والاعتماد، الإصدار الرابع</p>
                    <p>تاريخ النشر: 01/03/2026 | Downloads: 1,243</p>
                    <p>الحجم: 8.7 MB | Version 2.4.1</p>
                </div>

                {/* Real button — hidden during chaos */}
                <div className="flex justify-center mb-8" style={{ position: 'relative', zIndex: 50 }}>
                    <button
                        ref={btnRef}
                        onClick={handleDownloadClick}
                        disabled={phase !== 'idle'}
                        className={btnClass}
                        style={{ ...btnStyle, opacity: phase === 'idle' ? 1 : 0, pointerEvents: phase === 'idle' ? 'auto' : 'none' }}
                    >
                        <span className="flex items-center gap-2">
                            <span>⬇️</span>
                            <span>تحميل task الاعتماد الدولي</span>
                        </span>
                        <span className="block text-xs font-normal opacity-70 mt-0.5">
                            Download International Accreditation Task
                        </span>
                    </button>
                </div>

                {/* Footer */}
                <div className="border-t border-gray-200 pt-4 text-center text-xs text-gray-400 space-y-1">
                    <p>جميع الحقوق محفوظة © 2026 بوابة التعلم</p>
                    <p>الدعم الفني: support@elearn.edu | Version 2.4.1</p>
                </div>
            </div>

            {/* CHAOS BUTTON — rendered directly in body via portal, never clipped */}
            {phase === 'chaos' &&
                createPortal(
                    <button
                        ref={chaosBtnRef}
                        className={btnClass}
                        style={{
                            ...btnStyle,
                            position: 'fixed',
                            zIndex: 9999,
                            pointerEvents: 'none',
                            transform: 'none',
                        }}
                    >
                        <span className="flex items-center gap-2">
                            <span>⬇️</span>
                            <span>تحميل task الاعتماد الدولي</span>
                        </span>
                        <span className="block text-xs font-normal opacity-70 mt-0.5">
                            Download International Accreditation Task
                        </span>
                    </button>,
                    document.body
                )}

            {/* Explosion overlay */}
            <AnimatePresence>
                {phase === 'exploding' && (
                    <ExplosionOverlay onComplete={() => navigate('/world')} />
                )}
            </AnimatePresence>
        </div>
    )
}
