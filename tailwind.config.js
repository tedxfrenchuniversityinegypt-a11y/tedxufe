/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Official TEDx palette. Use `tedx-red` ONLY for accents / CTAs.
        tedx: {
          red: '#E62B1E',
          'red-dark': '#B71F15',
          black: '#000000',
          ink: '#0A0A0A',
          card: '#111111',
          'card-light': '#171717',
          muted: '#5F636B',
        },
        // French tricolore blue. `blue` is the official flag shade — used for the
        // logo and for text/links on the light theme. `blue-light` is kept for
        // subtle borders and rules.
        fr: {
          blue: '#002395',
          'blue-light': '#5B7CFA',
          red: '#EF4135',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 60px -22px rgba(230, 43, 30, 0.35)',
        card: '0 24px 60px -38px rgba(0, 0, 0, 0.22)',
      },
      backgroundImage: {
        'red-glow':
          'radial-gradient(ellipse at center, rgba(230,43,30,0.10) 0%, rgba(230,43,30,0.03) 35%, transparent 70%)',
      },
    },
  },
  plugins: [],
}
