export default function Paragraph({
	children,
	color,
	mode,
	weight,
	style,
}: {
	children: any
	color?: string
	mode?: string
	weight?: string
	style?: string
}) {
	return (
		<p
			className={` ${
				color === 'white' ? 'text-[#fff]' : 'text-text-black'
			} ${
				mode === 'xl'
					? 'text-lg md:text-xl'
					: mode === 'lg'
					? 'text-base md:text-lg'
					: mode === 'sm'
					? 'text-[12px] md:text-sm'
					: 'text-sm md:text-base'
			} ${
				weight === 'md'
					? 'font-medium'
					: weight === 'semi'
					? 'font-semibold'
					: weight === 'bold'
					? 'font-bold'
					: weight === 'black'
					? 'font-black'
					: 'font-normal'
			} ${style} `}
		>
			{children}
		</p>
	)
}
