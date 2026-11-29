/** @type {import('tailwindcss').Config} */

export default {

  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {

    extend: {

      colors: {
        espresso: "#211811",
        walnut: "#392719",
        gold: "#C99A58",
        champagne: "#E8C58F",

        ivory: "#F6F0E6",
        beige: "#EDE3D4",
        sandstone: "#DFD0BC",
        white: "#FFFFFF",

        "text-primary": "#241B15",
        "text-secondary": "#78695B",
        "text-muted": "#A99A88",
        "text-light": "#FFF9F0",

        olive: "#758064",
        terracotta: "#8C493A",
        clay: "#B77B62",

        border: "#DFD0BC",
      },

      fontFamily: {
        display: ["Cormorant Garamond", "serif"],
        body: ["DM Sans", "sans-serif"],
      },

      maxWidth: {
        container: "1200px",
      },

      borderRadius: {
        sm: "6px",
        md: "12px",
        lg: "20px",
      },

      transitionTimingFunction: {
        base: "ease",
      },

      transitionDuration: {
        base: "250ms",
      },
      
    },

  },

  plugins: [],

}

