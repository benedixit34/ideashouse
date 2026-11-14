import { StarIcon } from '@/public/img/RendedIcon'
import Image from 'next/image'
import { get_brands } from '@/redux/features/brands/brandSlices'
import { useAppDispatch, useAppSelector } from '@/redux/hooks'
import Link from 'next/link'
import React, { useEffect } from 'react'
import Slider, { Settings } from 'react-slick'
import { ArrowRightIcon } from '@heroicons/react/24/outline'

const HeroPartnersSection = () => {
	const brandState = useAppSelector((s) => s.brands)

	const dispatch = useAppDispatch()
	useEffect(() => {
		dispatch(get_brands())
	}, [])
	const settings: Settings = {
		dots: false,
		infinite: true,
		slidesToShow: 7,
		slidesToScroll: 1,
		autoplay: true,
		speed: 1550,
		autoplaySpeed: 0,
		cssEase: 'linear',
		arrows: false,
		// rtl: true,
		// rtl: scrollDirection === "up", // Set RTL when scrolling up
		responsive: [
			{
				breakpoint: 1091,
				settings: {
					slidesToShow: 5,
					slidesToScroll: 1,
				},
			},
			{
				breakpoint: 697,
				settings: {
					slidesToShow: 2,
					slidesToScroll: 1,
				},
			},
		],
	}
	return (
		<div className='bg-[#fff] py-[5dvh]'>
			<div className='text-[50px] text-bg-black font-normal bg-transparent w-full leading-[9rem] flex items-center max-[642px]:text-[30px] max-[642px]:leading-normal justify-center'>
				<span className='flex justify-end overflow-hidden '>OUR</span>
				<div className='flex justify-center items-center gap-5 pl-5'>
					<span id='custom-stroke2' className=' overflow-hidden '>
						PARTNERS
					</span>
					<StarIcon
						id='star-icon'
						className='w-[40px] h-[40px] text-bg-black'
					/>
				</div>
			</div>

			<Slider
				{...settings}
				className='flex w-full overflow-visible slick-brand-cont h-full items-center gap-52'
			>
				{brandState?.data &&
					brandState?.data?.length > 0 &&
					brandState?.data?.map((item, index) => (
						<Link
							className='py-5 rounded-[8px] brand-cont'
							href={{
								pathname: '/portfolio/clients/info',
								query: {
									id: item?.slug,
								},
							}}
							key={index}
						>
							<div
								className={`relative h-[7rem] flex justify-center items-center  border-bg-black`}
							>
								<Image
									src={item?.brand_image}
									alt={item?.name ?? 'Brand logo'}
									width={100}
									height={100}
									className='grayscale hover:grayscale-0 w-full sm:w-[100px] h-auto object-contain transition ease-in-out duration-900 delay-75 hover:-translate-y-2 mb-2 '
								/>
							</div>
						</Link>
					))}
			</Slider>

			<div className='w-full px-[5%] flex items-center justify-center mt-6'>
				<Link
					href='/portfolio/clients'
					className='group overflow-hidden relative transition-all ease-in-out duration-500 border-[#000] border flex hover:flex-col gap-10 hover:gap-0 items-center justify-center w-[250px] h-[50px] hover:h-[150px] hover:w-[150px] hover:scale-110 rounded-full mt-10'
				>
					<p className='bg-transparent text-[#000] group-hover:text-[#000] text-[13px] font-bold transition-all ease-in-out duration-500'>
						View All Partners
					</p>
					<ArrowRightIcon className='text-white size-4 z-[5] text-[#000] group-hover:text-[#fff] transition-all ease-in-out duration-500 transform group-hover:scale-150 group-hover:mb-5' />

					{/* First Circle */}
					<div className='w-[200px] h-[200px] bg-[#ffcb28] absolute rounded-full bottom-[-200px] left-[-200px] group-hover:bottom-[100px] group-hover:left-[100px] transition-all ease-in-out duration-1000'></div>

					{/* Second Circle */}
					<div className='w-[200px] h-[200px] bg-[#000] absolute rounded-full bottom-[-200px] right-[-200px] group-hover:bottom-[-10px] group-hover:right-[-10px] transition-all ease-in-out duration-1000'></div>
				</Link>
			</div>
		</div>
	)
}

export default HeroPartnersSection
