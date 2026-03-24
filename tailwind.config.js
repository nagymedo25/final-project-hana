/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                gold: {
                    300: '#fde68a',
                    400: '#fbbf24',
                    500: '#f59e0b',
                    600: '#d97706',
                },
                rose: {
                    glow: '#ff6b9d',
                },
            },
            fontFamily: {
                arabic: ['Amiri', 'serif'],
                elegant: ['Playfair Display', 'serif'],
                mono: ['Courier New', 'monospace'],
            },
            animation: {
                'spin-slow': 'spin 8s linear infinite',
                'spin-reverse': 'spin 12s linear infinite reverse',
                'float': 'float 3s ease-in-out infinite',
                'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
                'particle-float': 'particleFloat 6s ease-in-out infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                pulseGlow: {
                    '0%, 100%': { boxShadow: '0 0 20px rgba(251, 191, 36, 0.5)' },
                    '50%': { boxShadow: '0 0 60px rgba(251, 191, 36, 1)' },
                },
                particleFloat: {
                    '0%': { transform: 'translateY(100vh) rotate(0deg)', opacity: '0' },
                    '10%': { opacity: '1' },
                    '90%': { opacity: '1' },
                    '100%': { transform: 'translateY(-100px) rotate(720deg)', opacity: '0' },
                },
            },
        },
    },
    plugins: [],
}
