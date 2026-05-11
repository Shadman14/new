/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Cormorant Garamond', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      colors: {
        cream: 'var(--color-cream)',
        ivory: 'var(--color-ivory)',
        gold: 'var(--color-gold)',
        charcoal: 'var(--color-charcoal)',
        muted: 'var(--color-muted)',
      },
      boxShadow: {
        prestige: '0 22px 60px rgba(184, 150, 46, 0.14)',
        soft: '0 18px 44px rgba(26, 26, 26, 0.08)',
      },
    },
  },
  plugins: [],
};
