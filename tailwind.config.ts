import type { Config } from 'tailwindcss';
import animate from 'tailwindcss-animate';

const config: Config = {
  darkMode: 'class',
  // components/ui (kit shadcn) no se usa en el sitio. Añada su ruta aquí si incorpora alguno.
  content: ['./components/site/**/*.tsx', './app/**/*.tsx'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-archivo)', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      colors: {
        background: 'var(--bg)',
        foreground: 'var(--ink)',
        card: {
          DEFAULT: 'var(--panel)',
          foreground: 'var(--ink)',
        },
        popover: {
          DEFAULT: 'var(--panel)',
          foreground: 'var(--ink)',
        },
        primary: {
          DEFAULT: 'var(--ink)',
          foreground: 'var(--bg)',
        },
        secondary: {
          DEFAULT: 'var(--panel-2)',
          foreground: 'var(--ink)',
        },
        muted: {
          DEFAULT: 'var(--panel-2)',
          foreground: 'var(--ink-2)',
        },
        accent: {
          DEFAULT: 'var(--panel-2)',
          foreground: 'var(--ink)',
        },
        destructive: {
          DEFAULT: 'var(--sec)',
          foreground: 'var(--bg)',
        },
        border: 'var(--line)',
        input: 'var(--line)',
        ring: 'var(--ink)',
        chart: {
          '1': 'var(--net)',
          '2': 'var(--sec)',
          '3': 'var(--ai)',
          '4': 'var(--dev)',
          '5': 'var(--data)',
        },
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0',
          },
          to: {
            height: 'var(--radix-accordion-content-height)',
          },
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)',
          },
          to: {
            height: '0',
          },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [animate],
};
export default config;
