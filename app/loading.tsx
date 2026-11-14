'use client'

import Image from 'next/image'
import GeneralLayout from '@/layouts/GeneralLayout'

function Loading() {
	return (
		<GeneralLayout>
			<section className='flex flex-col justify-center items-center h-screen bg-[#000]'>
				<Image
					src='/logo/logo.png'
					alt='gears icon'
					width={225}
					height={228}
					className='mb-1'
					style={{
						width: '5rem',
						height: '5rem',
						objectFit: 'contain',
					}}
				/>
				<p className='font-bold'> Loading... </p>
				<img
					src='/spinner/spinner.gif'
					alt='gears icon'
					className='mb-1'
					style={{
						width: '2rem',
						height: '2rem',
						objectFit: 'contain',
					}}
				/>
			</section>
		</GeneralLayout>
	)
}

export default Loading
