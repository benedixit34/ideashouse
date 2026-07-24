import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Parallax } from 'react-scroll-parallax'
import Slider, { Settings } from 'react-slick'
import { ArrowLeftIcon, ArrowRightIcon } from '@heroicons/react/24/outline'
import { Swiper, SwiperSlide } from 'swiper/react'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import {
	Navigation,
	Pagination,
	Mousewheel,
	Keyboard,
	Autoplay,
} from 'swiper/modules'
import { useIsMobile } from '@/components/hooks/isMobileHook'
import { reviews } from '../lib/utils'

gsap.registerPlugin(ScrollTrigger)

const HeroTestimonials = ({
	viewUpdatedCount,
}: {
	viewUpdatedCount: number
}) => {
	const [windowWidth, setWindowWidth] = React.useState(
		typeof window !== 'undefined' ? window.innerWidth : 0
	)
	const progressCircle = useRef(null)
	const progressContent = useRef(null)

	React.useEffect(() => {
		const handleResize = () => {
			setWindowWidth(window.innerWidth)
		}

		window.addEventListener('resize', handleResize)
		return () => window.removeEventListener('resize', handleResize)
	}, [])

	const onAutoplayTimeLeft = (s: any, time: number, progress: number) => {
		const circle = progressCircle.current as HTMLDivElement | null
		const content = progressContent.current as HTMLDivElement | null

		if (circle) {
			circle.style.setProperty('--progress', (1 - progress).toString())
		}

		if (content) {
			content.textContent = `${Math.ceil(time / 1000)}s`
		}
	}
	const settings: Settings = {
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

	useEffect(() => {
		const rotateContainer = document.getElementById('rotateCont')
		const bgFullGSAP = document.getElementById('bgFullGSAP')

		// Only apply GSAP animations if window width is greater than 500px
		if (windowWidth > 7500) {
			gsap.fromTo(
				rotateContainer,
				{
					rotate: 20,
					y: 400,
					scale: 0.5,
					width: '150%',
				},
				{
					rotate: 0,
					y: 0,
					scale: 1,
					width: '100%',
					duration: 1,
					ease: 'none',
					scrollTrigger: {
						trigger: rotateContainer,
						start: 'top 140%',
						end: 'top 20%',
						scrub: true,
					},
				}
			)

			gsap.fromTo(
				bgFullGSAP,
				{
					width: '0%',
				},
				{
					width: '100%',
					duration: 1,
					ease: 'none',
					scrollTrigger: {
						trigger: bgFullGSAP,
						start: 'top 140%',
						end: 'top 20%',
						scrub: true,
					},
				}
			)
		}
	}, [viewUpdatedCount, windowWidth])

	return (
		<div className='bg-bg-black pb-20 md:pt-[120dvh] pt-[50dvh] md:ml-[5%] overflow-hidden'>
			<Parallax translateY={[-60, 30]}>
				<div
					// className={`bg-[#0c0c0c] pb-[10dvh]   rounded-[10px] relative ${
					// 	windowWidth <= 500 ? '' : 'rotate-[20deg] scale-[.5]'
					// }`}
					className={`bg-[#0c0c0c] pb-[10dvh]   rounded-[10px] relative ${
						windowWidth <= 500 ? '' : 'rotate-[0deg] scale-[1]'
					}`}
					id='rotateCont'
				>
					<div
						className='absolute w-full top-0 left-0 h-2 bg-gold-primary'
						id='bgFullGSAP'
					></div>
					<h1 className='text-[70px] font-semibold leading-[9rem] max-[642px]:text-[30px] max-[642px]:leading-normal pt-10 md:pl-10 md:text-left text-center max-[426px]:text-[19px]'>
						Curious to find out
					</h1>
					<div className='md:mt-20 mt-10 md:ml-[7%] ml-[5%] flex md:h-[80dvh] h-[60dvh] md:w-[93%] w-[90%] bg-[#000] rounded-[14px] overflow-hidden'>
						{/* <WhatOurClientSection style="md:flex hidden" /> */}
						<div
							className={` flex-col justify-between h-full items-start md:w-[33.3%] p-7 bg-[#1b1b1b] md:flex hidden`}
						>
							<div>
								<h1 className='text-[50px] font-bold leading-[50px] max-[642px]:text-[30px] max-[642px]:leading-normal max-[426px]:text-[19px]'>
									What Our Clients Say About Working With Us?
								</h1>
								<p className='md:text-[14px] text-[10px] font-normal break-normal text-[#707070] mt-10'>
									We really value your feedback as it's
									crucial for our growth and improvement.
									We're always ready to go for the extra mile
									and make a positive impact on every project
									we undertake.
								</p>
							</div>
							<div className='w-full md:flex items-start justify-start gap-5 md hidden'>
								<div className='bg-[#fff] rounded-full w-14 h-14 flex items-center justify-center test-swiper-button-prev cursor-pointer border-2 border-bg-black text-b'>
									<ArrowLeftIcon className='text-bg-black size-4' />
								</div>
								<div
									className='autoplay-progress'
									slot='container-end'
								>
									<svg
										viewBox='0 0 48 48'
										ref={progressCircle}
									>
										<circle cx='24' cy='24' r='20'></circle>
									</svg>
									<span ref={progressContent}></span>
								</div>
								<div className='bg-[#fff] rounded-full w-14 h-14 flex items-center justify-center test-swiper-button-next cursor-pointer border-2 border-bg-black'>
									<ArrowRightIcon className='text-bg-black size-4' />
								</div>
							</div>
						</div>
						{/* TESTIMONIALS ITEM */}
						<div className='md:w-[66.6%] w-full h-full'>
							<Swiper
								cssMode={true}
								slidesPerView={windowWidth <= 500 ? 1 : 2}
								// navigation={true}
								// pagination={true}
								// mousewheel={true}
								// keyboard={true}
								className='h-full w-full '
								rewind={true}
								autoplay={{
									delay: 5500,
									disableOnInteraction: false,
								}}
								onAutoplayTimeLeft={onAutoplayTimeLeft}
								modules={[Autoplay, Navigation]}
								navigation={{
									prevEl:
										windowWidth <= 500
											? '.test-swiper-button-prev'
											: '.test-swiper-button-prev',
									nextEl:
										windowWidth <= 500
											? '.test-swiper-button-next'
											: '.test-swiper-button-next',
								}}
							>
								<SwiperSlide className='md:w-[50%] w-full h-full md:!hidden block'>
									<div
										className={` flex-col justify-between h-full items-start md:w-[33.3%] p-7 bg-[#1b1b1b] flex`}
									>
										<div>
											<h1 className='text-[50px] font-bold leading-[50px] max-[642px]:text-[30px] max-[642px]:leading-normal max-[426px]:text-[19px]'>
												What Our Clients Say About
												Working With Us?
											</h1>
											<p className='md:text-[14px] text-[10px] font-normal break-normal text-[#707070] mt-10'>
												We really value your feedback as
												it's crucial for our growth and
												improvement. We're always ready
												to go for the extra mile and
												make a positive impact on every
												project we undertake.
											</p>
										</div>
									</div>{' '}
								</SwiperSlide>
								{reviews?.map((item, index) => (
									<SwiperSlide
										className='md:w-[50%] w-full h-full'
										key={index}
									>
										<EachTestimonialTitle
											organization={item.organization}
											settings={settings}
											position={item.position}
											organizationLogo={
												item.organizationLogo
											}
											name={item.name}
											para={item.para}
										/>
									</SwiperSlide>
								))}
								{/* <SwiperSlide className="md:w-[50%] w-full h-full">
                  <EachTestimonialTitle name="Haa" settings={settings} />
                </SwiperSlide>{" "}
                <SwiperSlide className="md:w-[50%] w-full h-full">
                  <EachTestimonialTitle name="Haa" settings={settings} />
                </SwiperSlide> */}
							</Swiper>
						</div>
					</div>
					<div className='w-full md:hidden flex md:items-start items-center md:justify-start justify-center gap-5  md:pl-5 mt-5'>
						<div className='bg-[#000] rounded-full w-14 h-14 flex items-center justify-center test-swiper-button-prev cursor-pointer border-2 border-bg-black text-b'>
							<ArrowLeftIcon className='text-[#fff] size-4' />
						</div>

						<div className='bg-[#000] rounded-full w-14 h-14 flex items-center justify-center test-swiper-button-next cursor-pointer border-2 border-bg-black'>
							<ArrowRightIcon className='text-[#[#fff]] size-4' />
						</div>
					</div>
				</div>
			</Parallax>
		</div>
	)
}

export default HeroTestimonials

const NameTitle = ({ name }: { name: string }) => {
	return (
		<h1 className='text-[70px] italic font-[400] leading-[50px] max-[642px]:text-[30px] max-[642px]:leading-normal text-center ease duration-500 group-hover:text-[#d5d5d5] text-[#b9b9b900] pb-4 '>
			{name}
		</h1>
	)
}

const EachTestimonialTitle = ({
	organization,
	position,
	organizationLogo,
	name,
	para,
	settings,
}: {
	organization: string
	position: string
	organizationLogo: string
	name: string
	para: string
	settings: Settings
}) => {
	return (
		<div className='flex flex-col justify-between h-full items-center w-full  bg-[#090909] group transition-all ease duration-500 md:hover:bg-[#fff] cursor-pointer'>
			<h1 className='text-[20px] font-bold leading-[50px] max-[642px]:text-[30px] max-[426px]:text-[19px] max-[642px]:leading-normal text-center uppercase ease duration-500 p-7 md:group-hover:text-[#000000]'>
				{organization}
			</h1>
			<p className='md:text-[20px] text-[14px] leading-5 font-normal break-normal text-[#989898] mt-10 text-center ease duration-500 md:group-hover:text-[#090909] p-7'>
				"{para}"
			</p>
			<div className='flex flex-col items-center justify-center relative w-full'>
				{/* <img src={organizationLogo} alt="" className="w-[70px] z-[1]" /> */}
				<p className='text-[14px] font-normal break-normal text-center  md:group-hover:text-[#090909] text-[#b9b9b9] mt-2 ease duration-500 z-[1]'>
					{name}
				</p>
				<p className='md:text-[14px] text-[10px] font-normal break-normal text-center  md:group-hover:text-[#090909] text-[#b9b9b9] ease duration-500 md:group-hover:mb-28 mb-10 z-[1]'>
					{position}
				</p>
				{/* <div className=""> */}
				<Slider
					{...settings}
					className='w-full absolute md:group-hover:bottom-10 bottom-[-100%] z-[0] '
				>
					<NameTitle name={organization} />
					<NameTitle name={organization} />
					<NameTitle name={organization} />
				</Slider>
				{/* </div> */}
			</div>
		</div>
	)
}

const WhatOurClientSection = ({ style }: { style?: string }) => {
	return (
		<div
			className={`flex flex-col justify-between h-full items-start md:w-[33.3%] p-7 bg-[#1b1b1b] ${style}`}
		>
			<div>
				<h1 className='text-[50px] font-bold leading-[50px] max-[642px]:text-[30px] max-[642px]:leading-normal'>
					What Our Clients Say About Working With Us?
				</h1>
				<p className='text-[14px] font-normal break-normal text-[#707070] mt-10'>
					We really value your feedback as it's crucial for our growth
					and improvement. We're always ready to go for the extra mile
					and make a positive impact on every project we undertake.
				</p>
			</div>
			<div className='w-full md:flex items-start justify-start gap-5 md hidden'>
				<div className='bg-[#fff] rounded-full w-14 h-14 flex items-center justify-center test-swiper-button-prev cursor-pointer border-2 border-bg-black text-b'>
					<ArrowLeftIcon className='text-bg-black size-4' />
				</div>

				<div className='bg-[#fff] rounded-full w-14 h-14 flex items-center justify-center test-swiper-button-next cursor-pointer border-2 border-bg-black'>
					<ArrowRightIcon className='text-bg-black size-4' />
				</div>
			</div>
		</div>
	)
}
