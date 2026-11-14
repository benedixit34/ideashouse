'use client'

import GeneralLayout from '@/layouts/GeneralLayout'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import { ArrowRightIcon } from '@heroicons/react/24/solid'
import Image from 'next/image'
import Link from 'next/link'
import { about_slider_images, job_benefits, want_options } from '../lib/utils'
import { newsreader } from '../ui/fonts'
import DropdownSelect from '@/components/custom/Select'
import { useAppDispatch, useAppSelector } from '@/redux/hooks'
import { CircularProgress } from '@mui/material'
import client from '@/api/client'
import { useEffect, useState } from 'react'
import { get_careers } from '@/redux/features/careers/careerSlice'
import styles from '@/layouts/layout.module.css'

const reviewSettings = {
	dots: true,
	infinite: true,
	speed: 2000,
	slidesToShow: 1,
	slidesToScroll: 1,
	autoplay: true,
	autoplaySpeed: 6000,
	cssEase: 'linear',
	arrows: false,
}

const options: any[] = []
interface Departments {
	created_at: string
	id: number
	name: string
	slug: string
	updated_at: string
}
export default function Home() {
	const [query, setQuery] = useState({
		location: '',
		department: '',
	})
	// const handleSelect = (selectedOption: string) => {}
	const careerState = useAppSelector((e) => e.career)
	const locationState = useAppSelector((e) => e.location)
	const dispatch = useAppDispatch()
	const [departments, setDepartments] = useState<Departments[]>()
	const fetchAllDepatments = async () => {
		try {
			const res = (await client.get('/departments')).data
			if (res) {
				setDepartments(res.data?.departments?.data)
			}
		} catch (error) {}
	}
	useEffect(() => {
		fetchAllDepatments()
	}, [])
	const loadData = async () => {
		dispatch(get_careers({ query: query }))
	}
	useEffect(() => {
		loadData()
	}, [query])
	return (
		<GeneralLayout title='About Us'>
			<main>
				<section className='bg-[var(--bg-black)] min-h-[70vh] md:min-h-[90vh] pb-[10rem] sm:pb-[10rem] md:pb-[0rem] lg:pb-[2rem] xl:pb-[2rem] '>
					<div
						className={
							styles.containerr + ' ' + 'container mx-auto px-4'
						}
					>
						<div className='min-h-[70vh] md:min-h-[90vh] flex flex-col justify-center font-normal '>
							<h1 className='text-[#fff] text-[32px] sm:text-[40px] md:text-[52px] lg:text-[60px] w-[92%] lg:w-[80%] leading-none lg:leading-[60px] pb-0 mb-6 mt-[8rem] sm:mt-[8rem] md:-mt-[2rem] lg:mt-20 xl:mt-2'>
								Join{' '}
								<span
									className={`${newsreader.className} italic font-normal text-gold-primary `}
								>
									The Crazy Ones
								</span>
							</h1>

							<p className='text-[18px] lg:text-[24px] mt-5 w-[100%]  lg:w-[70%] leading-[34px]] mb-4 '>
								We exist to reimagine what experience can be,
								and we do that by pushing the boundaries of
								what’s possible. We take care of each other, as
								much as we take care of business. This is a
								place where you can be you, all of you, and
								bring your true and honest self to work, every
								day in every way.
							</p>
							<p className='text-[18px] lg:text-[24px] mt-5 w-[100%]  lg:w-[60%] leading-[34px]] '>
								What we create is unique, just like those who
								work here. So if you feel work, and the people
								you work with, can be extraordinary, let’s chat.
							</p>
							<p className='text-[18px] lg:text-[24px] mt-5 w-[90%]  lg:w-[60%] leading-[34px]] '>
								Hi, we’re Ideas House. And we’re hiring. See our
								latest marketing jobs below.
							</p>
						</div>
					</div>
				</section>

				<section>
					<div
						className={
							styles.containerr + ' ' + 'container mx-auto px-4'
						}
					>
						<div className='slider-container about_slider relative -mt-[8rem] '>
							<Slider {...reviewSettings}>
								{about_slider_images?.map((item, index) => (
									<div
										key={index}
										className='relative px-1 h-[15rem] sm:h-[35rem]'
									>
										<Image
											src={item}
											alt='about us photos'
											fill
											sizes='100vw'
											className='rounded-[15px] object-cover '
										/>
									</div>
								))}
							</Slider>
						</div>
					</div>
				</section>

				<section className='pt-1 pb-2 '>
					<div
						className={
							styles.containerr +
							' ' +
							'container mx-auto px-4 text-text-black '
						}
					>
						<div className='about_gradient p-5 md:p-8 lg:p-14 rounded-[15px] '>
							<div className='grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-12'>
								<div className='pl-0 sm:pl-2 '>
									<h1 className='text-[28px] sm:text-[40px] md:text-[56px] lg:text-[70px] leading-[26px] sm:leading-[35px] md:leading-[46px] lg:leading-[60px] '>
										We want to{' '}
										<span
											className={`${newsreader.className} italic font-normal `}
										>
											meet you
										</span>
									</h1>
									<p className='text-[18px] sm:text-[22px] md:text-[26px] py-3 w-full md:w-[80%] '>
										Ideas House is always accepting resume
										for the following roles:
									</p>
								</div>

								<div className='pr-5 sm:pr-14 '>
									{want_options?.map((item, index) => (
										<p
											className='text-[18px] sm:text-[22px] md:text-[26px] border-b-[0.5px] border-[#000] py-3 '
											key={index}
										>
											{item}
										</p>
									))}
								</div>
							</div>
						</div>
					</div>
				</section>

				<section>
					<div
						className={
							styles.containerr +
							' ' +
							'container mx-auto px-4 pb-20'
						}
					>
						<div className='block md:flex justify-between items-center '>
							<div className='py-8 '>
								<h2 className='text-grey-primary text-[32px] sm:text-[40px] md:text-[52px] lg:text-[60px]'>
									Job Openings
								</h2>
							</div>

							<div className='flex gap-5 mb-4 sm:mb-0'>
								<DropdownSelect
									options={departments!?.map((cur: any) => {
										return {
											...{
												value: cur.slug,
												name: cur.name,
											},
										}
									})}
									onSelect={(e) => {
										setQuery({
											...query,
											department: e,
										})
									}}
									defaultOption='All Departments'
									mode='light'
								/>
								<DropdownSelect
									options={locationState?.data?.map(
										(cur: any) => {
											return {
												...{
													value: cur.slug,
													name: cur.name,
												},
											}
										}
									)}
									defaultOption='All Locations'
									onSelect={(e) => {
										setQuery({
											...query,
											location: e,
										})
									}}
									mode='light'
								/>
							</div>
						</div>
						<div className='px-1 sm:px-[13%] text-text-black '>
							{careerState && careerState?.is_loading ? (
								<div className='flex justify-center '>
									<CircularProgress
										style={{ color: '#ffcb28' }}
									/>
								</div>
							) : (
								<ul>
									{careerState?.data?.data?.map(
										(item: any, index: number) => (
											<li
												className={`last:border-b-[0px] border-b-[0.5px]`}
											>
												<Link
													key={index}
													href={{
														pathname:
															'/careers/jobs',
														query: {
															id: item.id,
														},
													}}
												>
													<div
														className={`flex justify-between items-center py-3 border-[#5F5F62] `}
													>
														<div>
															<h3>
																{' '}
																{
																	item?.title
																}{' '}
															</h3>
															<p className='text-[#5F5F62] '>
																{
																	item
																		?.location
																		?.name
																}{' '}
															</p>
														</div>

														<ArrowRightIcon
															color='#5F5F62'
															className='hover:text-grey-primary '
															style={{
																width: '1.5rem',
																height: '1.5rem',
															}}
														/>
													</div>
												</Link>
											</li>
										)
									)}
								</ul>
							)}
						</div>
					</div>
				</section>

				<section className='bg-[#000] py-1 sm:py-12 md:py-20 '>
					<div
						className={
							styles.containerr + ' ' + 'container mx-auto px-4'
						}
					>
						<div>
							<h1 className='text-grey-primary text-[32px] sm:text-[40px] md:text-[52px] lg:text-[60px] w-[92%] lg:w-[80%] leading-none lg:leading-[60px] pb-0 mb-6 mt-[8rem] sm:mt-[8rem] md:-mt-[2rem] lg:mt-20 xl:mt-2'>
								Show me{' '}
								<span
									className={`${newsreader.className} italic font-normal text-gold-primary `}
								>
									the benefits
								</span>
							</h1>
						</div>
						<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-20'>
							{job_benefits?.map((item, index) => (
								<div key={index} className='px-4 mb-6'>
									<div className='bg-[#000] border border-gold-primary min-h-[305px] flex flex-col justify-center rounded-[15px] py-8 lg:py-2 px-4 xl:px-8 '>
										<Image
											src={item.image}
											alt={item.title}
											width={224}
											height={224}
											className='w-[55px] h-[55px] object-contain'
										/>

										<h3 className='text-[24px] font-medium mt-3 mb-4 '>
											{item.title}
										</h3>
										<p className='text-lg '>{item.para}</p>
									</div>
								</div>
							))}
						</div>
					</div>
				</section>
			</main>
		</GeneralLayout>
	)
}
