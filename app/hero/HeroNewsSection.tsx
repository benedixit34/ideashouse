'use client'

import React, { useEffect, useState } from 'react'
import SplitType from 'split-type'
import { gsap } from 'gsap'
import { get_blogs } from '@/redux/features/blogs/blogSlice'
import { useAppDispatch, useAppSelector } from '@/redux/hooks'
import { CircularProgress } from '@mui/material'
import Image from 'next/image'
import { Blog } from '@/components/typings/page'
import client from '@/api/client'
import { StarIcon } from '@/public/img/RendedIcon'
import Slider, { Settings } from 'react-slick'
import Link from 'next/link'
import { ArrowRightIcon } from '@heroicons/react/24/outline'

const HeroNewsSection = () => {
	const blogState = useAppSelector((s) => s.casestudy)
	const [scrollDirection, setScrollDirection] = useState<'up' | 'down'>(
		'down'
	)

	const [blogsData, setBlogsData] = useState([])
	const [isLoadingBlog, setIsLoadingBlog] = useState(true)
	const dispatch = useAppDispatch()
	let url = '/blogs'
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

	const handleScroll = (event: WheelEvent) => {
		if (event.deltaY < 0) {
			setScrollDirection('up')
		} else {
			setScrollDirection('down')
		}
	}

	useEffect(() => {
		window.addEventListener('wheel', handleScroll)

		return () => {
			window.removeEventListener('wheel', handleScroll)
		}
	}, [])
	const getBlogs = async () => {
		setIsLoadingBlog(true)
		const response = await client.get(url)
		const data = response.data.data.data ?? []
		setBlogsData(data)
		setIsLoadingBlog(false)
	}
	useEffect(() => {
		// dispatch(get_blogs({}));
		getBlogs()
	}, [])

	useEffect(() => {
		const staggerSplitText = document.querySelectorAll('.stagger-split')

		staggerSplitText.forEach((char) => {
			const charElement = char as HTMLElement

			// Split text into characters for staggered animation
			const text = new SplitType(charElement, { types: 'chars' })

			// Create the staggered animation for each character
			gsap.fromTo(
				text.chars, // Animate characters instead of words
				{
					opacity: 0,
					y: 30, // Start position (move characters down)
				},
				{
					opacity: 1,
					y: 0, // Final position
					stagger: 0.05, // Delay between character animations
					duration: 0.5, // Duration for each character
					ease: 'power2.out', // Smooth easing
					scrollTrigger: {
						trigger: charElement, // Trigger the animation when this element enters the viewport
						start: 'top 80%', // When to start the animation
						end: 'top 20%', // When to end the animation
						scrub: true, // Smoothly scrubs the animation as you scroll
					},
				}
			)
		})
	}, [])
	return (
		<div className='bg-[#fff] py-20 w-full '>
			<Slider
				{...settings}
				className='w-full border-bg-black mb-10 md:block !hidden'
			>
				<NewsTitle />
				<NewsTitle />
				<NewsTitle />
				<NewsTitle />
				<NewsTitle />
			</Slider>
			<div className='text-[180px] font-normal bg-transparent w-full leading-[9rem]  max-[642px]:text-[80px] max-[406px]:text-[52px] max-[642px]:leading-normal mb-[10dvh] text-bg-black px-[5%] flex items-center gap-5 flex-wrap max-[481px]:gap-1 max-[481px]:!leading-[68px] md:hidden'>
				<span className='overflow-hidden case-text-split '>LATEST</span>
				<span
					id='custom-stroke2'
					className='hero-text-split overflow-hidden case-text-split'
				>
					NEWS
				</span>
				<span className='md:block hidden'>
					<StarIcon
						id='star-icon'
						className='md:w-[100px] md:h-[100px] w-[50px] h-[50px]'
					/>
				</span>
			</div>
			{isLoadingBlog ? (
				<div className='flex justify-center bg-[#fff] h-full px-[5%] py-[10dvh]'>
					<CircularProgress style={{ color: '#ffcb28' }} />
				</div>
			) : (
				<div className='px-[5%] w-full'>
					{
						// blogsData.length >= 1 &&
						blogsData.map((item: Blog, index) => {
							return (
								<div
									className='w-full flex md:flex-row flex-col items-center justify-between border-y border-bg-black md:gap-20 gap-10 py-12 group '
									key={index}
								>
									<div className='relative md:w-[35%] w-full overflow-hidden h-[400px] flex items-center justify-center ease duration-500 '>
										<Image
											src={item.featured_image}
											alt=''
											fill
											sizes='(max-width: 768px) 100vw, 35vw'
											className='object-cover group-hover:scale-110 ease duration-500 '
										/>
									</div>
									<div className='flex flex-col md:w-[65%] w-full md:gap-24 gap-10'>
										<div className='flex flex-col md:gap-6 gap-2'>
											<Link
												href={{
													pathname: '/blogs/view',
													query: {
														id: item?.slug,
													},
												}}
												className='italic font-semibold text-bg-black text-[20px] md:text-[40px] md:leading-[60px] pb-0 mb-0 uppercase relative w-fit stagger-split overflow-hidden group-hover:text-gold-primary ease duration-500'
											>
												{item.title}
												<div className='absolute bottom-2 bg-bg-black h-[3px] w-0 group-hover:w-full ease duration-500 md:block hidden'></div>
											</Link>
											<p className='md:text-[20px] text-[14px] text-bg-black font-normal md:leading-[40px] break-normal'>
												{' '}
												{item.short_description}
											</p>
										</div>
										<Link
											href={{
												pathname: '/blogs/view',
												query: {
													id: item?.slug,
												},
											}}
											className='flex w-full justify-between items-center'
										>
											<p className='md:text-[20px] uppercase text-[14px] text-bg-black font-normal md:leading-[40px] break-normal  splitted-text-stagger'>
												{item.publication_date}
											</p>
											{/* <p className="md:text-[20px] text-[18px] text-bg-black font-normal md:leading-[40px] break-normal splitted-text-stagger">
                        VIEW
                      </p> */}
											<ArrowRightIcon className='text-white size-6 z-[5] text-[#000]  transition-all ease-in-out duration-500 transform group-hover:scale-150' />
										</Link>
									</div>
								</div>
							)
						})
					}
				</div>
			)}
		</div>
	)
}

export default HeroNewsSection

const NewsTitle = () => {
	return (
		<div className='text-[180px] font-normal bg-transparent w-full leading-[9rem] flex items-center  max-[642px]:text-[80px] max-[642px]:leading-normal max-[442px]:!text-[50px]'>
			<span className='w-full flex justify-end px-[5%] overflow-hidden  text-bg-black'>
				LATEST
			</span>
			<div className='flex justify-start items-center gap-5 pl-[5%]'>
				<span id='custom-stroke2' className=' overflow-hidden '>
					NEWS
				</span>
				<StarIcon
					id='star-icon'
					className='md:w-[100px] md:h-[100px] text-bg-black'
				/>
			</div>
		</div>
	)
}
