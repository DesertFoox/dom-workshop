/** @type {import('tailwindcss').Config} */
export default {
	content: [
		"./index.html",
		"./src/**/*.{ts,tsx,js,jsx}"
	],
	darkMode: "class",
	theme: {
		extend: {
			colors: {
				brand: { DEFAULT: "#7c3aed", dark: "#6d28d9", light: "#a78bfa" }
			},
			fontFamily: {
				display: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
				mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"]
			}
		}
	},
	plugins: [require("@tailwindcss/typography"), require("@tailwindcss/forms")]
};

