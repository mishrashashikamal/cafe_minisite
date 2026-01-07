/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    50: '#FFF6E9',
                    100: '#F5E6D1',
                    200: '#E8D0B3',
                    300: '#D4A373',
                    400: '#C18F5A',
                    500: '#8B5E34',
                    600: '#7A4F2E',
                    700: '#5C3B2E',
                    800: '#4A2F25',
                    900: '#2C1810',
                },
                accent: {
                    50: '#E8F5E8',
                    100: '#C8E6C8',
                    200: '#A7D7A7',
                    300: '#86C886',
                    400: '#65B965',
                    500: '#2E7D32',
                    600: '#2A6F2A',
                    700: '#266122',
                    800: '#22531A',
                    900: '#1E4512',
                },
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                heading: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
            },
            animation: {
                'fade-in': 'fadeIn 0.6s ease-out',
                'slide-up': 'slideUp 0.6s ease-out',
                'scale-in': 'scaleIn 0.3s ease-out',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                scaleIn: {
                    '0%': { transform: 'scale(0.95)', opacity: '0' },
                    '100%': { transform: 'scale(1)', opacity: '1' },
                },
            },
        },
    },
    plugins: [],
}
