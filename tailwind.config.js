// tailwind.config.js
export default {
  content: [
    "./src/**/*.{html,js,jsx,ts,tsx}",
    "./public/**/*.html",
    "./index.html"
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#3238f2',
        'secondary': '#14171A',
    },
    fontFamily: {
      'Display': ['Helvetica Neue', 'Arial', 'sans-serif'],
    },
  },
  safelist: [
    // optional: put any classes here that are generated at runtime
    // 'bg-red-500', 'md:block', 'text-2xl'
  ],
}
}