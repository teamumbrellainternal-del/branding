/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Monochrome Foundation
        black: {
          primary: '#0A0A0A',
          secondary: '#111111',
          tertiary: '#1A1A1A',
          hover: '#252525',
          DEFAULT: '#0A0A0A',
        },
        white: {
          primary: '#FFFFFF',
          hover: '#F4F4F4',
          DEFAULT: '#FFFFFF',
        },
        gray: {
          100: '#F4F4F4',
          300: '#D1D5DB',
          500: '#A3A3A3',
          700: '#737373',
          900: '#111111',
        },
        // Purple Accents
        purple: {
          primary: '#8B4BFF',
          dark: '#5B2C98',
          light: '#C7A3FF',
          accent: '#7A3FFF',
          DEFAULT: '#8B4BFF',
        },
        // Semantic Colors
        success: {
          DEFAULT: '#A6E3A1',
          bg: '#2A3A2A',
        },
        error: {
          DEFAULT: '#F38BA8',
          bg: '#3A2530',
        },
        warning: {
          DEFAULT: '#FAB387',
          bg: '#3A2E25',
        },
        info: {
          DEFAULT: '#89B4FA',
          bg: '#252E3A',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
        display: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          'sans-serif',
        ],
      },
      fontSize: {
        // Hero and Large Headlines
        'hero': ['clamp(48px, 8vw, 88px)', { lineHeight: '1', letterSpacing: '-0.04em', fontWeight: '700' }],
        '88': ['88px', { lineHeight: '1', letterSpacing: '-0.04em', fontWeight: '700' }],
        '72': ['72px', { lineHeight: '1', letterSpacing: '-0.04em', fontWeight: '700' }],
        '56': ['clamp(32px, 5vw, 56px)', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '700' }],
        '40': ['clamp(24px, 4vw, 40px)', { lineHeight: '1.2', letterSpacing: '-0.01em', fontWeight: '600' }],
        '32': ['32px', { lineHeight: '1.3', letterSpacing: '-0.01em', fontWeight: '600' }],
        '24': ['24px', { lineHeight: '1.4', letterSpacing: '0', fontWeight: '600' }],
        '20': ['20px', { lineHeight: '1.4', letterSpacing: '0', fontWeight: '500' }],
        '18': ['18px', { lineHeight: '1.6', letterSpacing: '0', fontWeight: '400' }],
        '16': ['16px', { lineHeight: '1.6', letterSpacing: '0', fontWeight: '400' }],
        '14': ['14px', { lineHeight: '1.5', letterSpacing: '0', fontWeight: '500' }],
        '13': ['13px', { lineHeight: '1.5', letterSpacing: '0', fontWeight: '400' }],
      },
      fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
      },
      letterSpacing: {
        tighter: '-0.04em',
        tight: '-0.02em',
        normal: '0',
        wide: '0.01em',
      },
      lineHeight: {
        tight: '1.0',
        snug: '1.1',
        normal: '1.2',
        relaxed: '1.4',
        loose: '1.6',
      },
      borderRadius: {
        sm: '4px',
        DEFAULT: '6px',
        md: '6px',
        lg: '8px',
        xl: '12px',
        '2xl': '16px',
        '3xl': '24px',
        full: '9999px',
      },
      boxShadow: {
        sm: '0 2px 4px rgba(0, 0, 0, 0.2)',
        DEFAULT: '0 4px 8px rgba(0, 0, 0, 0.2)',
        md: '0 4px 8px rgba(0, 0, 0, 0.2)',
        lg: '0 12px 24px rgba(0, 0, 0, 0.3)',
        xl: '0 20px 40px rgba(0, 0, 0, 0.4)',
        purple: '0 0 40px rgba(139, 75, 255, 0.3)',
        focus: '0 0 0 2px #8B4BFF',
        none: 'none',
      },
      maxWidth: {
        container: '1280px',
        content: '680px',
        prose: '65ch',
      },
      spacing: {
        '0': '0',
        '1': '0.25rem',
        '2': '0.5rem',
        '3': '0.75rem',
        '4': '1rem',
        '6': '1.5rem',
        '8': '2rem',
        '12': '3rem',
        '16': '4rem',
        '20': '5rem',
        '24': '6rem',
        '32': '8rem',
        'section-mobile': '60px',
        'section-desktop': '100px',
      },
      backdropBlur: {
        xs: '2px',
        sm: '4px',
        DEFAULT: '8px',
        md: '8px',
        lg: '16px',
        xl: '24px',
      },
      transitionDuration: {
        fast: '150ms',
        DEFAULT: '300ms',
        base: '300ms',
        slow: '500ms',
        slower: '700ms',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.23, 1, 0.32, 1)',
        DEFAULT: 'cubic-bezier(0.23, 1, 0.32, 1)',
      },
      backgroundImage: {
        'gradient-stats': 'linear-gradient(180deg, #1A0F2E 0%, #2D1B4E 50%, #1A0F2E 100%)',
        'gradient-hero-text': 'linear-gradient(180deg, #FFFFFF 0%, #A3A3A3 100%)',
        'gradient-purple-text': 'linear-gradient(135deg, #8B4BFF 0%, #C7A3FF 100%)',
        'gradient-black-fade': 'linear-gradient(90deg, #0A0A0A 0%, transparent 100%)',
      },
      animation: {
        'fadeIn': 'fadeIn 0.3s cubic-bezier(0.23, 1, 0.32, 1)',
        'slideUp': 'slideUp 0.5s cubic-bezier(0.23, 1, 0.32, 1)',
        'scale': 'scale 0.5s cubic-bezier(0.23, 1, 0.32, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scale: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      zIndex: {
        base: '0',
        dropdown: '1000',
        sticky: '1100',
        fixed: '1200',
        modal: '1300',
        popover: '1400',
        tooltip: '1500',
      },
    },
  },
  plugins: [
    // Add custom utilities
    function({ addUtilities }) {
      const newUtilities = {
        '.text-gradient-hero': {
          'background': 'linear-gradient(180deg, #FFFFFF 0%, #A3A3A3 100%)',
          '-webkit-background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
          'background-clip': 'text',
        },
        '.text-gradient-purple': {
          'background': 'linear-gradient(135deg, #8B4BFF 0%, #C7A3FF 100%)',
          '-webkit-background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
          'background-clip': 'text',
          'text-shadow': '0 0 40px rgba(139, 75, 255, 0.3)',
        },
        '.img-grayscale': {
          'filter': 'grayscale(1)',
        },
        '.transition-smooth': {
          'transition': 'all 0.3s cubic-bezier(0.23, 1, 0.32, 1)',
        },
      }
      addUtilities(newUtilities)
    },
  ],
}
