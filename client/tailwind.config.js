export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      boxShadow: {
        glow: '0 0 40px rgba(99, 102, 241, 0.18)'
      },
      backgroundImage: {
        hero: 'radial-gradient(circle at top, rgba(96, 165, 250, 0.24), transparent 40%), radial-gradient(circle at bottom right, rgba(167, 139, 250, 0.2), transparent 38%)'
      }
    }
  },
  plugins: []
};
