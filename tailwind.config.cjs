/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{ts,tsx,js,jsx}',
    './src/components/**/*.{ts,tsx,js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Paleta baseada na imagem enviada (ajustável)
        primary: {
          50: '#f6f5ff',
          100: '#efeefe',
          300: '#cbc1ff',
          500: '#7a56ff', // roxo principal
          700: '#5b39e6',
        },
        bg: {
          DEFAULT: 'var(--background)',
        },
        accent: {
          green: '#1eb980', // verde destaque
        },
        card: '#ffffff',
        muted: '#6b7280',
      },
      boxShadow: {
        card: '0 6px 20px rgba(15, 23, 42, 0.08)',
      },
      borderRadius: {
        lg2: '14px',
      },
    },
  },
  plugins: [],
};
