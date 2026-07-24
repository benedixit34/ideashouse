import { ArrowRightIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'

export default function PageButton({
	mode,
	link,
	rightIcon = true,
	text,
	onClick,
	makelink = true,
}: {
	mode?: 'transparent' | 'black' | 'white' | 'orange-gradient'
	link?: string | any
	text: string | any
	rightIcon?: boolean
	onClick?: () => void
	makelink?: boolean
}) {
	return makelink ? (
		<Link
			href={link}
			className={` ${
				mode === 'black'
					? 'bg-text-black border-white border after:bg-[#fff] hover:after:scale-x-100 text-[#fff] hover:text-[#000]'
					: mode === 'transparent'
					? 'bg-transparent border-white border hover:border-bg-black after:bg-[#fff] hover:after:scale-x-100 text-[#fff] hover:text-[#000]'
					: mode === 'white'
					? 'bg-[#fff] border-white border after:bg-[#000] hover:after:scale-x-100 hover:text-[#fff] text-[#000]'
					: 'bg-[#ffcb28] after:bg-[#000] border-transparent border hover:border-gold-primary hover:after:scale-x-100 hover:text-gold-primary'
			} peer inline-block w-full md:w-[30%] lg:w-[25%] rounded-[36px] text-[15px] md:text-lg font-medium relative after:scale-x-0 after:w-full after:h-full after:absolute after:top-0 after:left-0 after:rounded-[36px] transition ease-in-out hover:after:origin-right hover:delay-50 drop-shadow-lg hover:drop-shadow-2xl `}
		>
			<span className='flex justify-center items-center h-[40px] md:h-[52px]'>
				<span className='m-0 p-0 pb-0 relative z-50 '> {text} </span>
				{rightIcon && (
					<ArrowRightIcon
						className={`${
							mode === 'black'
								? 'hover:text-[#000]'
								: mode === 'transparent'
								? 'hover:text-[#000] '
								: mode === 'white'
								? 'hover:text-[#fff] '
								: 'hover:text-gold-primary '
						} size-4 ml-2 z-50`}
					/>
				)}
			</span>
		</Link>
	) : (
		<div
			style={{
				cursor: 'pointer',
			}}
			onClick={onClick}
			className={` ${
				mode === 'black'
					? 'bg-text-black border-white border after:bg-[#fff] hover:after:scale-x-100 text-[#fff] hover:text-[#000]'
					: mode === 'transparent'
					? 'bg-transparent border-white border hover:border-bg-black after:bg-[#fff] hover:after:scale-x-100 text-[#fff] hover:text-[#000]'
					: mode === 'white'
					? 'bg-[#fff] border-white border after:bg-[#000] hover:after:scale-x-100 hover:text-[#fff] text-[#000]'
					: 'bg-[#ffcb28] after:bg-[#000] border-transparent border hover:border-gold-primary hover:after:scale-x-100 hover:text-gold-primary'
			} peer inline-block w-full md:w-[30%] lg:w-[25%] rounded-[36px] text-[15px] md:text-lg font-medium relative after:scale-x-0 after:w-full after:h-full after:absolute after:top-0 after:left-0 after:rounded-[36px] transition ease-in-out hover:after:origin-right hover:delay-50 drop-shadow-lg hover:drop-shadow-2xl  `}
		>
			<span className='flex justify-center items-center h-[40px] md:h-[52px]'>
				<span className='m-0 p-0 pb-0 relative z-50 '> {text} </span>
				{rightIcon && (
					<ArrowRightIcon
						className={`${
							mode === 'black'
								? 'hover:text-[#000]'
								: mode === 'transparent'
								? 'hover:text-[#000] '
								: mode === 'white'
								? 'hover:text-[#fff] '
								: 'hover:text-gold-primary '
						} size-4 ml-2 z-50`}
					/>
				)}
			</span>
		</div>
	)
}

// w-[232px]
// px-8 md:px-16
