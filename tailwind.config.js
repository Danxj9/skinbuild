
module.exports = {
  darkMode: "class", // or 'media' or 'class'
  content: [
    "./index.html",
    "./pages/**/*.{html,js}",   // all files in pages/ (any subfolder)
    "./js/**/*.{js,ts}",        // all JS/TS files in js/
    "./src/**/*.{html,js,jsx,ts,tsx}", // any files inside src/
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#8B7355", // warm-taupe
          50: "#F7F5F2", // warm-taupe-50
          100: "#EDE8E1", // warm-taupe-100
          200: "#DDD4C8", // warm-taupe-200
          300: "#C8B8A5", // warm-taupe-300
          400: "#B09B82", // warm-taupe-400
          500: "#8B7355", // warm-taupe-500
          600: "#7A6449", // warm-taupe-600
          700: "#65533C", // warm-taupe-700
          800: "#4F4230", // warm-taupe-800
          900: "#3A3124", // warm-taupe-900
        },
        secondary: {
          DEFAULT: "#E8DDD4", // soft-neutral
          50: "#FDFCFB", // soft-neutral-50
          100: "#F8F4F0", // soft-neutral-100
          200: "#F0E8E0", // soft-neutral-200
          300: "#E8DDD4", // soft-neutral-300
          400: "#DDD0C4", // soft-neutral-400
          500: "#D1C2B4", // soft-neutral-500
          600: "#B8A898", // soft-neutral-600
          700: "#9E8E7C", // soft-neutral-700
          800: "#847460", // soft-neutral-800
          900: "#6A5A44", // soft-neutral-900
        },
        accent: {
          DEFAULT: "#C17B5C", // warm-terracotta
          50: "#FBF6F4", // warm-terracotta-50
          100: "#F5E8E2", // warm-terracotta-100
          200: "#EDD4C8", // warm-terracotta-200
          300: "#E1B8A5", // warm-terracotta-300
          400: "#D19A81", // warm-terracotta-400
          500: "#C17B5C", // warm-terracotta-500
          600: "#A96A4F", // warm-terracotta-600
          700: "#8F5842", // warm-terracotta-700
          800: "#754635", // warm-terracotta-800
          900: "#5B3428", // warm-terracotta-900
        },
        background: "#FEFCFA", // clean-canvas
        surface: "#F5F2EF", // elevated-surface
        text: {
          primary: "#2D2A26", // rich-brown
          secondary: "#6B6560", // muted-brown
        },
        success: {
          DEFAULT: "#7A9B76", // natural-green
          50: "#F4F7F4", // natural-green-50
          100: "#E6EDE5", // natural-green-100
          200: "#CDD9CB", // natural-green-200
          300: "#A8BFA5", // natural-green-300
          400: "#91AD8D", // natural-green-400
          500: "#7A9B76", // natural-green-500
          600: "#6B8866", // natural-green-600
          700: "#5A7156", // natural-green-700
          800: "#495A46", // natural-green-800
          900: "#384336", // natural-green-900
        },
        warning: {
          DEFAULT: "#D4A574", // gentle-amber
          50: "#FDF9F5", // gentle-amber-50
          100: "#F9F0E6", // gentle-amber-100
          200: "#F2E0CC", // gentle-amber-200
          300: "#E8C8A5", // gentle-amber-300
          400: "#DEB68C", // gentle-amber-400
          500: "#D4A574", // gentle-amber-500
          600: "#BC9464", // gentle-amber-600
          700: "#A17C54", // gentle-amber-700
          800: "#866544", // gentle-amber-800
          900: "#6B4E34", // gentle-amber-900
        },
        error: "#C17B5C", // warm-coral
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        accent: ['Playfair Display', 'serif'],
        playfair: ['Playfair Display', 'serif'],
      },
      fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
      },
      boxShadow: {
        soft: '0 4px 20px rgba(139, 115, 85, 0.08)',
      },
      transitionDuration: {
        smooth: '300ms',
      },
      borderWidth: {
        subtle: '1px',
      },
    },
  },
  plugins: [],
}