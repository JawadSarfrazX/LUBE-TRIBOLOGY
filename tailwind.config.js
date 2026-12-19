export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: { brand: { DEFAULT: '#F26B1D', soft: '#FFF0E6' }, ink: { DEFAULT: '#141414', card: '#1E1E1E', line: '#2C2C2C' }, canvas: '#EDEDED' },
    fontFamily: { sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'] },
    borderRadius: { card: '22px' }
  } },
  plugins: []
}
