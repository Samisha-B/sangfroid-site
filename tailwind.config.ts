import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        plum: '#35104F',
        midnight: '#170B1D',
        cream: '#FFFAF7',
        blush: '#FFF0E8',
        pink: '#F02D91',
        violet: '#8D4BE8',
        lavender: '#C7A5E8',
        rose: '#D8A8BB',
        ink: '#211522',
        mauve: '#765F72',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
export default config;
