/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // 与 tokens.css 保持一致
        ink: {
          paper: '#ffffff',
          'paper-2': '#f5f5f4',
          'paper-3': '#e7e5e4',
          'paper-4': '#d6d3d1',
          DEFAULT: '#0a0a0a',
          2: '#292524',
          3: '#57534e',
          4: '#a8a29e',
          accent: '#2d3a32',
        },
      },
      fontFamily: {
        sans: [
          'PingFang SC',
          'Hiragino Sans GB',
          'Microsoft YaHei',
          '-apple-system',
          'system-ui',
          'sans-serif',
        ],
        serif: [
          'Source Han Serif SC',
          'Songti SC',
          'STSong',
          'Noto Serif SC',
          'Georgia',
          'serif',
        ],
        mono: ['JetBrains Mono', 'SF Mono', 'Menlo', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
};
