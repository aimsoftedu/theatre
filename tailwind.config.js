/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: 'var(--color-primary, #0F2347)',
          azure: 'var(--color-accent, #0099FF)',
          coral: '#FF7058',
          surface: 'var(--color-surface, #FFFFFF)',
          canvas: 'var(--color-background, #F8FAFC)',
          ink: 'var(--color-text, #0F172A)',
        },
      },
      fontFamily: {
        display: ['var(--font-heading, "Plus Jakarta Sans")', 'system-ui', 'sans-serif'],
        sans: ['var(--font-body, "Inter")', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        pill: '0 8px 30px rgba(15, 35, 71, 0.08)',
        card: '0 16px 40px -12px rgba(15, 35, 71, 0.08)',
        glow: '0 12px 32px -6px rgba(0, 153, 255, 0.35)',
      },
    },
  },
  plugins: [],
};
