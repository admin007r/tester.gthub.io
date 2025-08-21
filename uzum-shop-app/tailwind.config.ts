import type { Config } from 'tailwindcss'

const config: Config = {
	content: [
		'./app/**/*.{ts,tsx}',
		'./components/**/*.{ts,tsx}',
		'./pages/**/*.{ts,tsx}',
	],
	theme: {
		extend: {
			colors: {
				brand: {
					DEFAULT: '#0c6b3e', // dark green primary
					light: '#138a52',
					dark: '#084f2d',
				},
			},
		},
	},
	plugins: [],
}

export default config