module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Samsung One"', '"SamsungOne"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
      },
      colors: {
        samsung: {
          blue: '#1428A0',
          lightblue: '#2563EB',
          dark: '#000000',
          gray: '#F4F4F4',
          border: '#E5E7EB',
        }
      }
    },
  },
  plugins: [],
}
