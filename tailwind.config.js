/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2563EB', // Primary Blue
          dark: '#1D4ED8',    // Dark Blue
          nav: '#0F2B5B',     // Navbar Background
          light: '#3B82F6',   // Accent Blue
          badge: '#DBEAFE',   // Light Blue
        },
        text: {
          heading: '#0F172A',
          body: '#475569',
          secondary: '#64748B',
          muted: '#94A3B8',
        },
        surface: {
          main: '#F8FAFC',
          card: '#FFFFFF',
          section: '#F1F5F9',
        }
      },
      backgroundImage: {
        'primary-gradient': 'linear-gradient(90deg, #2563EB, #1D4ED8)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'Avenir', 'Helvetica', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
