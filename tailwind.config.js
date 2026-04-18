/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ["./src/app/**/*.{js,ts,jsx,tsx}", "./src/components/**/*.{js,ts,jsx,tsx}"],
	theme: {
		extend: {
			letterSpacing: {
				cinematic: "0.14em",
			},
		},
	},
	plugins: [],
};
