import React from 'react'
import { value_options2 } from '../lib/utils'
import { StarIcon } from '@/public/img/RendedIcon'

const CoreValuesPage = () => {
	return (
		<div className='bg-[#fff] px-[5%] md:pt-[50dvh] pt-[10dvh]'>
			<div className='text-[180px] font-normal bg-transparent w-full leading-[9rem]  max-[642px]:text-[80px] max-[642px]:leading-normal mb-[10dvh] text-bg-black flex items-center gap-5 flex-wrap max-[481px]:gap-1 max-[481px]:leading-[68px] max-[406px]:text-[52px] max-[406px]:!leading-[52px]'>
				<span className='overflow-hidden case-text-split '>CORE</span>
				<span
					id='custom-stroke2'
					className='hero-text-split overflow-hidden case-text-split'
				>
					VALUES
				</span>
				<span>
					<StarIcon
						id='star-icon'
						className='md:w-[100px] md:h-[100px] w-[50px] h-[50px]'
					/>
				</span>
			</div>
			{value_options2?.map((item, index) => (
				<div
					className='md:h-[70vh] h-[60dvh] md:mt-0 mt-[10dvh]'
					key={item.id}
				>
					{/* Each section is sticky until the next one pushes it away */}
					<div className='sticky md:top-0 top-[100px]'>
						<h1 className='text-[#9d9d9d] text-[14.5vw] font-[500] tracking-[-0.06em] opacity-60 capitalize md:leading-[220px] leading-[30px]'>
							{item.value}
						</h1>
						<div className='border-t-[0.5px] border-[#000] mt-10'></div>
						<p className='text-[18px] text-bg-black sm:text-[22px] md:text-[26px] '>
							{item.description}
						</p>
					</div>
				</div>
			))}
		</div>
	)
}

export default CoreValuesPage
