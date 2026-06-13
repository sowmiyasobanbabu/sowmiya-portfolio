/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif']
      },
      colors: {
        void: '#05070f',
        ink: '#111827',
        plasma: '#67e8f9',
        mint: '#7dd3fc',
        ember: '#fb7185',
        limepulse: '#bef264'
      },
      boxShadow: {
        glow: '0 0 32px rgba(103, 232, 249, 0.28)',
        ember: '0 0 32px rgba(251, 113, 133, 0.24)'
      },
      backgroundImage: {
        'radial-grid': 'radial-gradient(circle at 25% 25%, rgba(103,232,249,.18), transparent 28%), radial-gradient(circle at 80% 10%, rgba(251,113,133,.15), transparent 30%), linear-gradient(135deg, #05070f 0%, #0f172a 45%, #111827 100%)'
      }
    }
  },
  plugins: []
};
