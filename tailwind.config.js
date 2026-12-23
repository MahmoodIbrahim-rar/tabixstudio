/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,html}'],
  theme: {
    extend: {
      colors: {
        tab: {
          bg: '#F5F5F8',
          ink: '#151624',
          indigo: '#5555D9',
          periwinkle: '#A9A8F2',
          surface: '#FFFFFF',
          soft: '#ECECF4',
          dark: '#1C1E30',
          deep: '#0F101A'
        }
      },
      fontFamily: {
        sans: ['"Instrument Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        arabic: ['"IBM Plex Sans Arabic"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif']
      },
      borderRadius: {
        '2xl': '20px',
        '3xl': '26px'
      },
      boxShadow: {
        card: '0 16px 42px rgba(21, 22, 36, 0.08)',
        lift: '0 24px 60px rgba(21, 22, 36, 0.14)',
        stage: '0 32px 80px rgba(0, 0, 0, 0.45)'
      }
    }
  },
  plugins: []
};
