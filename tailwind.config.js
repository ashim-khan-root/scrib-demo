/** @type {import('@tailwindcss/types').Config} */
export default {
  // The `theme` block is where you define your custom design system.
  theme: {
    extend: {
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        bounceOnce: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-15%)' },
        }
      },
      animation: {
        fadeInUp: 'fadeInUp 1s ease-out forwards',
        bounceOnce: 'bounceOnce 1.5s ease-in-out',
      },
      backgroundImage: {
        // Note: In v4, you can also define this as a CSS variable in your globals.css
        'hero-pattern': "url('https://placehold.co/1920x1080/d1d5db/374151?text=Hero+Background')",
      },
    },
  },
  // Plugins are still supported in v4
  plugins: [],
}