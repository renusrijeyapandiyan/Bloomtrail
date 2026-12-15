export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    fontFamily: { sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'] },
    colors: {
      ink: '#3d3731',
      brand: { 50: '#f3f6f1', 100: '#e3ebdf', 200: '#c8d8c1', 300: '#a4bd9a', 400: '#7fa174', 500: '#628859', 600: '#4d6e46', 700: '#3e5839', 800: '#334830', 900: '#2b3b29', 950: '#1f2c1f' },
      clay: { 50: '#fbf4f0', 100: '#f6e4da', 200: '#ecc8b6', 300: '#dfa68a', 400: '#cf8566', 500: '#bc6a47', 600: '#a2553a', 700: '#85452f', 800: '#6d3a2b', 900: '#5a3226', 950: '#3a221a' },
    } } },
  plugins: [],
}
