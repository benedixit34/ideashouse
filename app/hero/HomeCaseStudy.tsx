import { StarIcon } from '@/public/img/RendedIcon'
import React, { useEffect, useRef, useState } from 'react'
import SplitType from 'split-type'
import { gsap } from 'gsap'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/effect-cards'
import { EffectCards, Navigation } from 'swiper/modules'
import Link from 'next/link'
import { ArrowLeftIcon, ArrowRightIcon } from '@heroicons/react/24/outline'
import { useAppSelector, useAppDispatch } from '@/redux/hooks'
import { get_casestudy } from '@/redux/features/casestudy/caseStudySlice'
import { CircularProgress } from '@mui/material'
import { CaseStudyData } from '@/components/typings/page'
import { ArrowLeft } from '@mui/icons-material'
// gsap.registerPlugin(ScrollTrigger);

const HomeCaseStudy = () => {
	const caseStudyState = useAppSelector((s) => s.casestudy)
	const dispatch = useAppDispatch()
	const [activeSlide, setActiveSlide] = useState(0)
	const [totalSlide, setTotalSlide] = useState(0)
	useEffect(() => {
		dispatch(get_casestudy({}))
	}, [])

	function extractTextFromHTML(htmlString: string) {
		// Create a temporary DOM element to parse the HTML
		const tempElement = document.createElement('div')
		tempElement.innerHTML = htmlString

		// Return the text content of the element (stripped of HTML)
		return tempElement.textContent || tempElement.innerText || ''
	}

	useEffect(() => {
		setTotalSlide(caseStudyState?.data?.data.length)
		setActiveSlide(1)
	}, [caseStudyState])

	useEffect(() => {
		const starIcon = document.getElementById('star-icon')
		gsap.to(starIcon, {
			rotation: 360,
			duration: 2,
			ease: 'linear',
			repeat: -1, // infinite loop
		})
		const splitTypes = document.querySelectorAll('.case-text-split')
		splitTypes.forEach((char) => {
			const charElement = char as HTMLElement
			const text = new SplitType(charElement, { types: 'chars' })

			gsap.fromTo(
				text.chars,
				{
					opacity: 0,
					y: '125px',
					stagger: 0.1,
					duration: 0.5,
					delay: 0.2,
					ease: 'power2.out',
				},
				{
					opacity: 1,
					y: 0,
					stagger: 0.1,
					scrollTrigger: {
						trigger: text.chars,
						start: 'top 80%',
						end: 'top 20%',
						scrub: false,
						toggleActions: 'play none reverse none',
					},
					delay: 0.2,
					duration: 0.5,
					ease: 'power2.out',
				}
			)
		})
		const SwitchWords = document.querySelectorAll('.switch-word-case')
		SwitchWords.forEach((char) => {
			// Cast 'char' to 'HTMLElement'
			const charElement = char as HTMLElement
			const text = new SplitType(charElement, { types: 'words' })

			gsap.from(text.words, {
				scrollTrigger: {
					trigger: charElement,
					start: 'top 80%',
					end: 'top 20%',
					scrub: true,
				},
				opacity: 0.2,
				y: 5,
				stagger: 0.01,
				duration: 1,
				ease: 'power2.out',
			})
		})
	}, [caseStudyState?.data?.data])
	return (
		<div className='py-[10dvh]'>
			<div className='text-[180px] font-normal bg-transparent w-full leading-[9rem]  max-[642px]:text-[80px] max-[642px]:leading-normal '>
				<span className='w-full flex justify-end px-[5%] overflow-hidden case-text-split'>
					CASE
				</span>
				{/* <div className="flex justify-start items-center gap-5 pl-[5%]">
          <span
            id="custom-stroke"
            className="hero-text-split overflow-hidden case-text-split"
          >
            STUDY
          </span>
          <StarIcon id="star-icon" className="w-[100px] h-[100px]" />
        </div> */}
			</div>
			<div className='flex md:flex-row flex-col'>
				<div className='md:pl-[5%] pl-[5%] md:pr-0 pr-[5%] md:w-[60%] w-full'>
					<div className='text-[180px] font-normal bg-transparent w-full leading-[9rem] max-[642px]:text-[80px] max-[642px]:leading-normal '>
						<div className='flex justify-start items-center gap-5'>
							<span
								id='custom-stroke'
								className='hero-text-split overflow-hidden case-text-split'
							>
								STUDY
							</span>
							<StarIcon
								id='star-icon'
								className='md:w-[100px] md:h-[100px]'
							/>
						</div>
					</div>
					<h1 className='italic font-normal text-gold-primary text-[30px] leading-[60px] lg:leading-[80px] pb-0 mb-0 switch-word-case mt-10'>
						A 360° Experiential Agency
					</h1>
					<p
						className='md:text-[30px] text-[18px] font-normal md:leading-[40px] break-normal italic switch-word-case'
						// dangerouslySetInnerHTML={{
						//   __html: `${caseStudyState?.data?.data[activeSlide].about}`,
						// }}
					>
						{caseStudyState?.data?.data[activeSlide].about ==
						undefined
							? "Welcome to Ideas House Africa, where we transcend boundaries to create unforgettable experiences that resonate with the heartbeat of our diverse continent. As an experiential agency, we don't just conceptualize events; we craft immersive journeys that leave a lasting imprint on the memories of your audience."
							: extractTextFromHTML(
									caseStudyState?.data?.data[activeSlide]
										.about
							  )}
					</p>
					{/* Welcome to Ideas House Africa, where we transcend boundaries to create
          unforgettable experiences that resonate with the heartbeat of our
          diverse continent. As an experiential agency, we don't just
          conceptualize events; we craft immersive journeys that leave a lasting
          imprint on the memories of your audience. */}
					<Link
						href=''
						className='group overflow-hidden relative transition-all ease-in-out duration-500 border-white border flex hover:flex-col gap-10 hover:gap-0 items-center justify-center w-[200px] h-[50px] hover:h-[150px] hover:w-[150px] hover:scale-110 rounded-full mt-10'
					>
						<p className='bg-transparent text-[#fff] group-hover:text-[#000] text-[12px] font-normal transition-all ease-in-out duration-500'>
							Find out more
						</p>
						<ArrowRightIcon className='text-white size-4 z-[5] text-[#fff] group-hover:text-[#000] transition-all ease-in-out duration-500 transform group-hover:scale-150 group-hover:mb-5' />

						{/* First Circle */}
						<div className='w-[200px] h-[200px] bg-[#ffcb28] absolute rounded-full bottom-[-200px] left-[-200px] group-hover:bottom-[100px] group-hover:left-[100px] transition-all ease-in-out duration-1000'></div>

						{/* Second Circle */}
						<div className='w-[200px] h-[200px] bg-[#fff] absolute rounded-full bottom-[-200px] right-[-200px] group-hover:bottom-[-10px] group-hover:right-[-10px] transition-all ease-in-out duration-1000'></div>
					</Link>
				</div>
				<div className='md:w-[40%] w-full overflow-hidden  h-[60dvh] mt-6 py-10 relative'>
					{caseStudyState && caseStudyState?.is_loading ? (
						<div className='flex justify-center bg-[#000] h-full'>
							<CircularProgress style={{ color: '#ffcb28' }} />
						</div>
					) : (
						<Swiper
							effect={'cards'}
							grabCursor={true}
							modules={[EffectCards, Navigation]}
							className='mySwiper h-full md:w-[60%] w-[90%]'
							cardsEffect={{
								slideShadows: true,
								rotate: true,
								perSlideRotate: 5,
								perSlideOffset: 130,
							}}
							navigation={{
								prevEl: '.swiper-button-prev-case',
								nextEl: '.swiper-button-next-case',
							}}
							onSlideChange={(swiper) => {
								setActiveSlide(swiper.activeIndex + 1)
								setTotalSlide(swiper.slides.length)
							}}
						>
							{caseStudyState?.data?.data &&
								[...caseStudyState?.data?.data]?.map(
									(item: CaseStudyData, index) => {
										return (
											index <= 2 && (
												<SwiperSlide
													className='!h-full !overflow-visible'
													key={index}
												>
													<div className='md:!-rotate-6 w-full h-full bg-gold-dark overflow-hidden'>
														<div
															className='w-full h-full object-cover scale-125 md:!rotate-6'
															style={{
																background: `url(${item.page_bg})`,
															}}
														></div>{' '}
														Slide {index}
													</div>
												</SwiperSlide>
											)
										)
									}
								)}
						</Swiper>
					)}
					<div className='w-full h-10 flex items-center justify-center pb-32 gap-5 z-[2] absolute bottom-0'>
						<div className='bg-[#fff] rounded-full w-14 h-14 flex items-center justify-center md:ml-10 swiper-button-prev-case cursor-pointer border-2 border-bg-black text-b'>
							<ArrowLeftIcon className='text-bg-black size-4' />
						</div>
						<div className='bg-[#fff] rounded-full w-14 h-14 flex items-center justify-center bg-bg-black italic border-2 border-gold-primary'>
							{activeSlide}/{totalSlide}
						</div>
						<div className='bg-[#fff] rounded-full w-14 h-14 flex items-center justify-center swiper-button-next-case cursor-pointer border-2 border-bg-black'>
							<ArrowRightIcon className='text-bg-black size-4' />
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}

export default HomeCaseStudy
