/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#0B0F19',        // Deep navy
          card: '#111827',      // Charcoal card surface
          cardHover: '#1F2937', // Hover state
          border: '#1F293D',    // Subtle border
          text: '#F3F4F6',      // Soft light grey
          subtext: '#9CA3AF'    // Subdued grey
        },
        light: {
          bg: '#F8FAFC',        // Clean slate/white background
          card: '#FFFFFF',      // Pure white card surface
          border: '#E2E8F0',    // Subtle grey border
          text: '#0F172A',      // Dark readable text
          subtext: '#64748B',   // Readable secondary text
          lavender: '#F5F3FF',  // Soft lavender accent
          blue: '#F0F9FF'       // Soft light blue accent
        },
        brand: {
          50: '#EEF2FF',
          100: '#E0E7FF',
          200: '#C7D2FE',
          300: '#A5B4FC',
          400: '#818CF8',
          500: '#6366F1',       // Indigo primary
          600: '#4F46E5',
          700: '#4338CA',
          accent: '#8B5CF6',    // Purple accent
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
