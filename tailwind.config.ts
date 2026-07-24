import type { Config } from 'tailwindcss'

const config: Config = {
	content: [
		'./pages/**/*.{js,ts,jsx,tsx,mdx}',
		'./components/**/*.{js,ts,jsx,tsx,mdx}',
		'./app/**/*.{js,ts,jsx,tsx,mdx}',
	],
	theme: {
		extend: {
			backgroundImage: {
				'home-jumbo': 'url("/home/jumbo_video.gif")',
				'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
				'gradient-conic':
					'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
			},
			fontFamily: {
				neue: ['var(--font-neue)'],
				// newsreader: ['var(--font-newsreader)'],
			},
			contspace: 'px-22 lg:px-4',
		},
		colors: {
			'gold-primary': 'var(--gold-primary)',
			'gold-dark': 'var(--gold-dark)',
			'gold-light': 'var(--gold-light)',
			'text-black': 'var(--text-black)',
			'grey-primary': 'var(--grey-primary)',
			'bg-black': 'var(--bg-black)',
		},
		// spacing: {
		// 	contspace: 'px-22 lg:px-4',
		// },
	},
	plugins: [],
}
export default config
