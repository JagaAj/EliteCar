/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      backgroundImage: {
        "hero-image": "url('/assets/heroImg.png')",
      },
      fontFamily: {
        lilita: ["Lilita One", "cursive"], // <- add this line
      },
    },
  },
  plugins: [],
};
