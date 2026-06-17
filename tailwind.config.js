/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Surfaces — tonal layering, no shadows
        background:       '#08141A',
        nav:              '#0B1921',
        card:             '#122832',
        elevated:         '#18333E',
        'code-surface':   '#0A1820',
        border:           '#244550',

        // Accents
        primary:          '#FF6846',
        secondary:        '#35D0BA',
        tertiary:         '#F6C453',
        error:            '#FF526D',
        success:          '#39D98A',

        // Text
        'text-primary':   '#F4F7F8',
        'text-body':      '#C4D0D4',
        'text-secondary': '#91A7AF',
      },
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      fontSize: {
        'headline-lg': ['2rem',     { lineHeight: '2.5rem',  letterSpacing: '-0.02em', fontWeight: '700' }],
        'headline-md': ['1.5rem',   { lineHeight: '2rem',    letterSpacing: '-0.01em', fontWeight: '600' }],
        'headline-sm': ['1.25rem',  { lineHeight: '1.75rem',                           fontWeight: '600' }],
        'body-lg':     ['1rem',     { lineHeight: '1.5rem',                            fontWeight: '400' }],
        'body-md':     ['0.875rem', { lineHeight: '1.25rem',                           fontWeight: '400' }],
        'code-lg':     ['1rem',     { lineHeight: '1.5rem',                            fontWeight: '400' }],
        'code-md':     ['0.875rem', { lineHeight: '1.25rem',                           fontWeight: '400' }],
        'label-caps':  ['0.75rem',  { lineHeight: '1rem',    letterSpacing: '0.05em',  fontWeight: '600' }],
      },
      borderRadius: {
        sm:      '0.25rem',
        DEFAULT: '0.5rem',   // 8px — buttons, inputs, chips
        md:      '0.5rem',
        lg:      '0.75rem',  // 12px — cards and panels
        xl:      '1rem',
        '2xl':   '1.5rem',
        full:    '9999px',
      },
      spacing: {
        xs:   '4px',
        sm:   '8px',
        md:   '16px',
        lg:   '24px',
        xl:   '32px',
        '2xl':'48px',
        // Safe area for iOS bottom nav
        'safe-bottom': 'env(safe-area-inset-bottom, 0px)',
      },
      minHeight: {
        touch: '44px',
      },
      minWidth: {
        touch: '44px',
      },
    },
  },
  plugins: [],
};
