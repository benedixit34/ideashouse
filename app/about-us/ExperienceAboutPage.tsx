import { StarIcon } from '@/public/img/RendedIcon'
import React, { useEffect, useState } from 'react'
import { Parallax } from 'react-scroll-parallax'
import SlotCounter from 'react-slot-counter'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { aboutMetrics } from '../lib/utils'

gsap.registerPlugin(ScrollTrigger)

const ExperienceAboutPage = () => {
	const [viewportHeight, setViewportHeight] = useState(0)

	useEffect(() => {
		if (typeof window !== 'undefined') {
			setViewportHeight(window.innerHeight)
		}
	}, [])

	useEffect(() => {
		// Iterate over each legacy card by their index
		aboutMetrics.forEach((item, index) => {
			const legacyCard = document.getElementById(`legacyCard-${item.id}`)

			gsap.fromTo(
				legacyCard,
				{
					opacity: 0,
					scale: 0, // Start from 0
				},
				{
					opacity: 1,
					scale: 1, // Animate to full visibility and size
					scrollTrigger: {
						trigger: legacyCard,
						start: 'top 130%', // When the top of the card hits 130% of viewport height
						end: 'top 50%', // When the top of the card hits 50% of the viewport height
						scrub: true,
						// markers: true, // Uncomment for debugging
						onEnter: () =>
							gsap.to(legacyCard, { opacity: 1, scale: 1 }),
						onLeaveBack: () =>
							gsap.to(legacyCard, { opacity: 0, scale: 0 }),
					},
					ease: 'power1.inOut',
				}
			)
		})
	}, [viewportHeight])

	return (
		<div className='w-full md:pt-[10dvh] pt-[1dvh] relative overflow-hidden'>
			<div className='text-[180px] font-normal bg-transparent w-full px-[5%] leading-[9rem] max-[642px]:text-[80px] max-[612px]:text-[55px] max-[642px]:leading-normal mb-[10dvh] flex items-center gap-5 flex-wrap max-[481px]:gap-1 max-[481px]:!leading-[68px] text-[#fff] absolute top-[20dvh] h-fit justify-center'>
				<Parallax
					translateX={[0, -30]}
					startScroll={viewportHeight * 0.4}
					endScroll={viewportHeight}
				>
					<span className='overflow-hidden case-text-split'>OUR</span>
				</Parallax>
				<Parallax
					translateX={[0, 30]}
					startScroll={viewportHeight * 0.4}
					endScroll={viewportHeight}
				>
					<div className='flex items-center w-fit'>
						<span
							id='custom-stroke'
							className='hero-text-split overflow-hidden case-text-split'
						>
							LEGACY
						</span>
						<span>
							<StarIcon
								id='star-icon'
								className='md:w-[100px] md:h-[100px] w-[50px] h-[50px]'
							/>
						</span>
					</div>
				</Parallax>
			</div>
			<div className='flex py-[30px] max-[612px]:py-[10dvh] px-[5%] mt-[20dvh] flex-col items-center justify-center w-full'>
				<div className='grid md:w-1/2 w-full md:grid-cols-2 gap-6'>
					{aboutMetrics.map((item, index) => {
						return (
							<div
								key={item.id}
								className={`flex flex-col items-center justify-center bg-center px-[60px] py-[40px] rounded-md bg-gold-primary backdrop-filter w-full h-fit group hover:border-gold-primary cursor-pointer ${
									index % 2 !== 0 ? 'md:mt-[20dvh]' : ''
								}`}
								id={`legacyCard-${item.id}`}
							>
								<p className='text-[#000] text-[12px] font-normal uppercase'>
									{item.name}
								</p>
								<h1 className='font-normal text-[#000] group-hover:text-[#fff] md:text-[90px] text-[50px] ease duration-500 flex'>
									{item.amount}+
								</h1>
								<p className='text-[#000] text-[12px] font-normal uppercase'>
									{item.text}
								</p>
							</div>
						)
					})}
				</div>
			</div>
		</div>
	)
}

export default ExperienceAboutPage
