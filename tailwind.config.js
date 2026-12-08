/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Color principal de marca: Negro
        primary: {
          50: '#F5F5F7',
          100: '#E5E5EA',
          200: '#D1D1D6',
          300: '#A1A1AA',
          400: '#71717A',
          500: '#52525B',
          600: '#2E2E36',
          700: '#1F1F24',
          800: '#141417',
          900: '#0A0A0C',
          950: '#000000',
        },
        // Color secundario de marca: Amarillo
        brand: {
          50: '#FEFCE8',
          100: '#FEF9C3',
          200: '#FEF08A',
          300: '#FDE047',
          400: '#FACC15', // Amarillo vibrante sobre negro
          500: '#EAB308', // Amarillo corporativo secundario
          600: '#CA8A04', // Amarillo intenso / hover
          700: '#A16207', // Dorado oscuro legible sobre blanco
          800: '#854D0E',
          900: '#713F12',
          950: '#422006',
        },
        // Color muy secundario: Verde (WhatsApp, checks y estados operativos)
        secondary: {
          50: '#ECFDF5',
          100: '#D1FAE5',
          200: '#A7F3D0',
          300: '#6EE7B7',
          400: '#34D399',
          500: '#10B981',
          600: '#059669',
          700: '#047857',
          800: '#065F46',
          900: '#064E3B',
          950: '#022C22',
        },
        // Alias compatibles para módulos administrativos
        navy: {
          800: '#141417',
          900: '#0A0A0C',
          950: '#000000',
        },
        accent: {
          cyan: '#FACC15',
          emerald: '#10B981',
          amber: '#EAB308',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
