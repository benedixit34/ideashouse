import React, { useEffect, useState } from 'react'
import { Parallax } from 'react-scroll-parallax'
import Slider, { Settings } from 'react-slick'
import SplitType from 'split-type'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import Image from 'next/image'
import { useAppDispatch, useAppSelector } from '@/redux/hooks'
import { get_awards } from '@/redux/features/awards/awardSlice'
import { StarIcon } from '@/public/img/RendedIcon'
import Link from 'next/link'
import { ArrowRightIcon } from '@heroicons/react/24/outline'

const HeroAwards = () => {
	const awardState = useAppSelector((e) => e.award)
	const [currentItemHover, setCurrentItemHover] = useState(-100)

	const dispatch = useAppDispatch()

	useEffect(() => {
		dispatch(get_awards())
	}, [])
	const settings: Settings = {
		dots: false,
		infinite: true,
		slidesToShow: 5,
		slidesToScroll: 1,
		autoplay: true,
		speed: 5000,
		autoplaySpeed: 0,
		cssEase: 'linear',
		pauseOnHover: true,
		// centerPadding: "30px",
		arrows: false,
		// rtl: scrollDirection === "up", // Set RTL when scrolling up
		responsive: [
			{
				breakpoint: 1091,
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1,
				},
			},
			{
				breakpoint: 697,
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1,
				},
			},
		],
	}
	const settings2: Settings = {
		dots: false,
		infinite: true,
		slidesToShow: 1,
		slidesToScroll: 1,
		autoplay: true,
		speed: 5000,
		autoplaySpeed: 0,
		cssEase: 'linear',
		pauseOnHover: false,
		arrows: false,
		rtl: true,
		responsive: [
			{
				breakpoint: 1091,
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1,
				},
			},
			{
				breakpoint: 697,
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1,
				},
			},
		],
	}
	return (
		<div className='w-full md:py-20 py-10'>
			<div className='text-[180px] font-normal bg-transparent w-full max-[442px]:!text-[50px] leading-[9rem] flex items-center gap-5  max-[642px]:text-[80px] max-[642px]:leading-normal px-[5%]'>
				<span className='w-fit flex justify-start overflow-hidden  text-[#FFF]'>
					AWARDS
				</span>
				<StarIcon
					id='star-icon'
					className='md:w-[100px] md:h-[100px] w-[50px] h-[50px]'
				/>
			</div>
			<Slider {...settings} className='w-full !h-full award-hero-cont '>
				{awardState?.data?.map((item: any, index: number) => {
					return (
						index <= 5 && (
							<div
								key={index}
								className={`rotate-[0deg] h-[45dvh] md:!w-[300px] !w-[90%] border-[#363636] border-2  rounded-lg overflow-hidden hover:overflow-auto hover:scale-110 md:hover:rotate-[-5deg] ease duration-500 ${
									currentItemHover < 0
										? 'opacity-100'
										: currentItemHover == index
										? 'opacity-100'
										: 'opacity-20 scale-75'
								}`}
								onMouseOver={() => setCurrentItemHover(index)}
								onMouseLeave={() => setCurrentItemHover(-100)}
							>
								<div className='w-full h-full flex flex-col overflow-hidden items-center gap-5 justify-center rotate-[0deg] bg-[#27272734] backdrop-filter p-5 '>
									<AwardImageTile image={item.image} />{' '}
									<div className='flex items-center justify-start w-full gap-2 h-[20%] overflow-hidden '>
										<img
											src='/img/award.svg'
											alt='award'
											className='w-[40px]'
										/>
										<div>
											<h1 className='font-normal text-[15px] text-[#fff] text-ellipsis line-clamp-1'>
												{item.name}
											</h1>

											<h1 className='font-normal text-[10px] text-[#fff] text-ellipsis line-clamp-1 w-fit bg-[#ffbf5726] border-gold-primary border rounded-full px-5 py-1 mt-2'>
												{item.issuer}
											</h1>
										</div>
									</div>
								</div>
							</div>
						)
					)
				})}
				{/* <AwardImageTile image="/img/bg.jpg" />
        <AwardImageTile image="/img/bg.jpg" /> */}
			</Slider>
			<div className='w-full px-[5%] flex items-center justify-center'>
				<Link
					href='/portfolio/awards'
					className='group overflow-hidden relative transition-all ease-in-out duration-500 border-white border flex hover:flex-col gap-10 hover:gap-0 items-center justify-center w-[250px] h-[50px] hover:h-[150px] hover:w-[150px] hover:scale-110 rounded-full mt-10'
				>
					<p className='bg-transparent text-[#fff] group-hover:text-[#000] text-[13px] font-bold transition-all ease-in-out duration-500'>
						View All Awards
					</p>
					<ArrowRightIcon className='text-white size-4 z-[5] text-[#fff] group-hover:text-[#000] transition-all ease-in-out duration-500 transform group-hover:scale-150 group-hover:mb-5' />

					{/* First Circle */}
					<div className='w-[200px] h-[200px] bg-[#ffcb28] absolute rounded-full bottom-[-200px] left-[-200px] group-hover:bottom-[100px] group-hover:left-[100px] transition-all ease-in-out duration-1000'></div>

					{/* Second Circle */}
					<div className='w-[200px] h-[200px] bg-[#fff] absolute rounded-full bottom-[-200px] right-[-200px] group-hover:bottom-[-10px] group-hover:right-[-10px] transition-all ease-in-out duration-1000'></div>
				</Link>
			</div>
		</div>
	)
}

export default HeroAwards

const AwardImageTile = ({ image }: { image: string }) => {
	return (
		<div className='relative flex items-center justify-center overflow-hidden object-cover border rounded-md border-[#6a6a6a] w-full h-[80%]'>
			{/* Blurred background for mobile */}
			<div className='absolute inset-0 '>
				<Image
					src={image}
					alt=''
					fill
					sizes='300px'
					className='object-cover blur-[8px] scale-110 opacity-80'
				/>
			</div>
			{/* Main image */}
			<Image
				src={image}
				alt=''
				fill
				sizes='(max-width: 768px) 90vw, 300px'
				className='z-10 md:object-cover object-contain'
			/>
		</div>
	)
}
