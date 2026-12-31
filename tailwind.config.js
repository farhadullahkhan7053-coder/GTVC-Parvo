/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}", "./lib/**/*.{js,jsx}"],
  theme: { extend: {
    colors: { brand: {50:'#eef6f1',100:'#dcebe1',200:'#b4d6c3',350:'#85b8a0',500:'#358365',600:'#216b50',700:'#165940',800:'#104633',850:'#0d3b2b',900:'#10392b',950:'#09291f'}, gold:'#c89b43' },
    boxShadow: {soft:'0 8px 24px rgba(14, 52, 38, 0.07)'},
    fontFamily: {sans:['Arial','Helvetica','sans-serif'],serif:['Georgia','Times New Roman','serif']}
  } },
  plugins: [require('@tailwindcss/forms')]
};
