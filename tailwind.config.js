/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
            },
            colors: {
                'gradient-start': '#f5d4c8',
                'gradient-end': '#7fb5b0',
                'accent-pink': '#ff69b4',
            },
            backgroundImage: {
                'gradient-main': 'linear-gradient(135deg, #f5d4c8 0%, #7fb5b0 100%)',
            },
        },
    },
    plugins: [],
}
