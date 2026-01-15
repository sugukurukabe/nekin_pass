import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // 年金機構風カラーパレット
      colors: {
        nenkin: {
          DEFAULT: '#003f8c',
          light: '#0055a4',
          dark: '#002d66',
          50: '#e6f0fa',
          100: '#b3d4f7',
          500: '#0066b3',
          600: '#003f8c',
          700: '#002d66',
        },
        accent: {
          orange: '#e85c00',
          'orange-light': '#ff6b1a',
          green: '#008c5a',
          'green-light': '#00a86b',
        },
      },
      // フォント
      fontFamily: {
        sans: [
          'Noto Sans JP',
          '-apple-system',
          'BlinkMacSystemFont',
          'sans-serif',
        ],
      },
      // アニメーション
      animation: {
        'count-up': 'countUp 0.6s ease forwards',
        'fade-up': 'fadeUp 0.3s ease forwards',
        'slide-up': 'slideUp 0.3s ease forwards',
      },
      keyframes: {
        countUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
