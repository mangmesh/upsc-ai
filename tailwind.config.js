/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          900: '#0f1b33',
          700: '#1B2B49'
        },
        indigo: '#4C63F0',
        success: '#2BC48C',
        warning: '#F2A93B',
        danger: '#E04646',
        bg: {
          100: 'var(--bg-100)',
          200: 'var(--bg-200)'
        },
        card: 'var(--card-bg)'
      },
      boxShadow: {
        'soft-1': '0 6px 18px rgba(15,20,30,0.06)',
        'soft-2': '0 10px 30px rgba(15,20,30,0.08)'
      },
      borderRadius: {
        'md': '12px',
        'sm': '8px'
      },
      spacing: {
        '4.5': '18px'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        mono: ['JetBrains Mono', 'monospace']
      },
      transitionTimingFunction: {
        'soft': 'cubic-bezier(.2,.9,.2,1)'
      }
    },
  },
  plugins: [],
}
