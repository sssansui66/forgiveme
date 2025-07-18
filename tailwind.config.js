/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // 扩展动画效果
      animation: {
        'bounce-light': 'bounce 0.5s ease-in-out',
        'pulse-glow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'panda-blink': 'panda-blink 3s infinite',
        'heart-beat': 'heart-beat 1.5s infinite',
        'card-shake': 'card-shake 0.6s ease-in-out',
        'countdown-breathe': 'countdown-breathe 1s infinite',
      },
      // 扩展字体家族
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'handwritten': ['Poppins', 'cursive'],
      },
      // 扩展背景模糊效果
      backdropBlur: {
        xs: '2px',
      },
      // 扩展盒子阴影
      boxShadow: {
        'glow': '0 0 20px rgba(255, 105, 180, 0.6)',
        'glow-lg': '0 0 40px rgba(255, 105, 180, 0.4)',
      }
    },
  },
  plugins: [],
} 