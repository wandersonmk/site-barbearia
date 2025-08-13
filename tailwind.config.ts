import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './app/**/*.{js,ts,vue}',
    './components/**/*.{js,ts,vue}',
    './pages/**/*.{js,ts,vue}',
    './layouts/**/*.{js,ts,vue}',
    './plugins/**/*.{js,ts}',
    './app.vue',
    './error.vue'
  ],
  theme: {
    extend: {
      colors: {
        // Semânticas principais
        background: '#0b0b0b', // preto profundo para fundo
        foreground: '#fafafa', // texto principal claro

        card: '#12100f',
        'card-foreground': '#f5f5f5',

        muted: '#161515',
        'muted-foreground': '#a3a3a3',

        border: '#2a2726',
        input: '#2a2726',
        ring: '#d4af37', // dourado para foco

        // Ações e destaques
        primary: {
          DEFAULT: '#d4af37', // dourado principal
          foreground: '#171307'
        },
        secondary: {
          DEFAULT: '#6b4e3d', // marrom café
          foreground: '#fff7ed'
        },
        accent: {
          DEFAULT: '#b08d57', // dourado mais discreto (bronze)
          foreground: '#1b1610'
        },

        // Úteis
        white: '#ffffff',
        black: '#0b0b0b',
        brown: {
          50: '#f5efea',
          100: '#e9ddd3',
          200: '#d3bba8',
          300: '#be997c',
          400: '#a8775f',
          500: '#6b4e3d', // base marrom
          600: '#573f32',
          700: '#433127',
          800: '#2f221c',
          900: '#1b1310',
          950: '#110b08'
        },
        gold: {
          50: '#fffbeb',
          100: '#fdf3c6',
          200: '#f7e08b',
          300: '#edc95b',
          400: '#e1b844',
          500: '#d4af37', // ouro clássico
          600: '#b8932a',
          700: '#8f7121',
          800: '#6b5319',
          900: '#4c3a12',
          950: '#2a200a'
        }
      },
      container: {
        center: true,
        padding: {
          DEFAULT: '1rem',
          sm: '1.5rem',
          lg: '2rem',
          xl: '2rem',
          '2xl': '2.5rem'
        },
        screens: {
          '2xl': '1280px'
        }
      }
    }
  },
  plugins: []
}

export default config


