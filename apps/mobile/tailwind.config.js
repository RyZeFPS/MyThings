/* global module, require */

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
    "../../packages/ui-mobile/src/**/*.{js,jsx,ts,tsx}",
  ],
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        brand: "#155EEF",
        "brand-soft": "#EEF4FF",
        canvas: "#F7F7F5",
        surface: "#FFFFFF",
        ink: "#101828",
        muted: "#667085",
        border: "#E4E7EC",
        success: "#2F9E44",
        warning: "#D97706",
        danger: "#D92D20",
      },
      borderRadius: {
        card: "22px",
        control: "12px",
        collection: "16px",
      },
      fontFamily: {
        sans: ["Manrope_400Regular"],
      },
    },
  },
  plugins: [],
};
