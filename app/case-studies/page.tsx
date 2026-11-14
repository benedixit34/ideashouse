'use client'

import client from '@/api/client'
import PageButton from '@/components/custom/PageButton'
import DropdownSelect from '@/components/custom/Select'
import Animator from '@/components/general/Animator'
import CaseStudy from '@/components/general/CaseStudy'
import CustomButton from '@/components/general/CustomButton'
import { CaseStudyData } from '@/components/typings/page'
import GeneralLayout from '@/layouts/GeneralLayout'
import styles from '@/layouts/layout.module.css'
import { get_casestudy } from '@/redux/features/casestudy/caseStudySlice'
import { useAppDispatch, useAppSelector } from '@/redux/hooks'
import { CircularProgress } from '@mui/material'
import { useEffect, useState } from 'react'
import Slider from 'react-slick'
import { reviews } from '../lib/utils'
import { newsreader } from '../ui/fonts'
import { get_services } from '@/redux/features/services/servicesSlice'
import { get_brands } from '@/redux/features/brands/brandSlices'
import { get_location } from '@/redux/features/locations/locationSlice'

const hardcodedYear = [
	{
		name: '2024',
		value: '2024',
	},
	{
		name: '2023',
		value: '2023',
	},
	{
		name: '2022',
		value: '2022',
	},
	{
		name: '2021',
		value: '2021',
	},
	{
		name: '2020',
		value: '2020',
	},
]

const reviewSettings = {
	dots: false,
	infinite: true,
	speed: 2000,
	slidesToShow: 1,
	arrows: false,
	slidesToScroll: 1,
	autoplay: true,
	autoplaySpeed: 6000,
	cssEase: 'linear',
}

export default function Home() {
	const [data, setData] = useState<any[]>([])
	const [query, setQuery] = useState({
		brand: '',
		service: '',
		location: '',
		year: '',
	})
	const [loading, setLoading] = useState<boolean>(false)
	const [featured, setFeatured] = useState<CaseStudyData>()
	const dispatch = useAppDispatch()
	const caseStudyState = useAppSelector((s) => s.casestudy)
	const brandState = useAppSelector((s) => s.brands)
	const serviceState = useAppSelector((s) => s.services)
	const locationState = useAppSelector((s) => s.location)
	const [page, setPage] = useState<number>(1)

	const loadFeaturedData = async () => {
		await client
			.get('/case-study/featured-casestudy/')
			.then((res) => {})
			.catch((error) => {})
	}

	useEffect(() => {
		if (caseStudyState?.data?.data?.length > 0) {
			setFeatured(caseStudyState?.data?.data[0])
		}
	}, [caseStudyState?.data?.data])

	useEffect(() => {
		const fetchData = async () => {
			setLoading(page != 1 ? true : false)
			const result = await dispatch(get_casestudy({ query: query, page }))
			if (result.payload && page != 1) {
				setData((prevData) => [
					...prevData,
					...result.payload?.data?.caseStudy?.data,
				])
			} else {
				setData(result.payload?.data?.caseStudy?.data)
			}
			setLoading(false)
		}

		fetchData()
	}, [page, query])

	const handleLoadMore = () => {
		setPage((prevPage) => prevPage + 1)
	}

	useEffect(() => {
		dispatch(get_services())
		dispatch(get_brands())
		dispatch(get_location())
	}, [])

	return (
		<GeneralLayout title='About Us'>
			<main>
				<section className='bg-[var(--bg-black)] min-h-[40vh] md:min-h-[55vh] py-6 '>
					<div
						className={
							styles.containerr + ' ' + 'container mx-auto px-4 '
						}
					>
						<div className='h-[60vh] md:h-[55vh] flex flex-col justify-center font-normal '>
							<Animator delay={300}>
								<h2 className='text-[70px] font-semibold  max-[642px]:text-[30px] max-[642px]:leading-normal  '>
									Creating memorable experiences that fuel
									sustainable growth.
								</h2>
							</Animator>
						</div>
					</div>
				</section>

				{caseStudyState && caseStudyState?.is_loading ? (
					<div className='flex justify-center bg-[#000]'>
						<CircularProgress style={{ color: '#ffcb28' }} />
					</div>
				) : (
					caseStudyState &&
					caseStudyState?.featured_data?.length > 0 && (
						<section className='bg-[var(--bg-black)] '>
							<div
								className={
									styles.containerr +
									' ' +
									'container mx-auto px-4 '
								}
							>
								<div className='relative h-[450px] sm:h-[492px] md:h-[592px] jumbo_video'>
									<video
										src='/home/jumbo_video.mp4'
										poster='/home/jumbo_video-poster.webp'
										autoPlay
										loop
										muted
										playsInline
										preload='none'
										aria-hidden='true'
										className='absolute object-cover h-full w-full rounded-[15px] '
									/>

									<div className='relative flex flex-col justify-center h-full px-6 md:px-24 z-[9] '>
										<h4 className='text-[22px] mb-8 '>
											{
												caseStudyState?.featured_data?.find(
													(item: CaseStudyData) =>
														item.is_featured === 1
												)?.brand.name
											}
										</h4>
										<p className='text-[12px] bg-gold-primary inline w-[10rem] text-center py-1 text-[#000] font-medium mb-3 shadow-md drop-shadow-lg shadow-grey-primary motion-safe:animate-bounce absolute top-4 right-7 '>
											FEATURED CASE STUDY
										</p>
										<h1 className='text-[32px] sm:text-[40px] md:text-[70px] lg:text-[80px] font-bold leading-none '>
											{
												caseStudyState?.featured_data?.find(
													(item: CaseStudyData) =>
														item.is_featured === 1
												)?.name
											}
										</h1>
										<h4 className='text-16 sm:text-[18px] md:text-[22px] mt-8 w-[95%] md:w-[60%] '>
											{
												caseStudyState?.featured_data?.find(
													(item: CaseStudyData) =>
														item.is_featured === 1
												)?.short_description
											}
										</h4>
										<div className='mt-8 flex'>
											<CustomButton
												link
												url={`/case-studies/view?id=${
													caseStudyState?.featured_data?.find(
														(item: CaseStudyData) =>
															item.is_featured ===
															1
													)?.slug
												}`}
											>
												View case study
											</CustomButton>
											<PageButton
												text='View case study'
												link={`/case-studies/view?id=${
													caseStudyState?.featured_data?.find(
														(item: CaseStudyData) =>
															item.is_featured ===
															1
													)?.slug
												}`}
												mode='transparent'
											/>
										</div>
									</div>
								</div>
							</div>
						</section>
					)
				)}

				<section
					style={{
						justifyContent: 'center',
					}}
					className='bg-[var(--bg-black)] min-h-[10vh] md:min-h-[12vh] flex items-center px-0 md:px-24 pb-4 pt-4'
				>
					<div className='grid grid-cols-2 md:grid-cols-4 justify-between items-center gap-2 sm:w-[60%] '>
						<DropdownSelect
							options={brandState?.data?.map((cur: any) => {
								return {
									value: cur.slug,
									name: cur.name,
								}
							})}
							defaultOption='All Brands'
							onSelect={(e) => {
								setPage(1)
								setQuery({
									...query,
									brand: e,
								})
							}}
						/>
						<DropdownSelect
							options={serviceState?.data?.map((cur: any) => {
								return {
									value: cur.slug,
									name: cur.name,
								}
							})}
							defaultOption='All Services'
							onSelect={(e) => {
								setPage(1)
								setQuery({
									...query,
									service: e,
								})
							}}
						/>
						<DropdownSelect
							options={locationState?.data?.map((cur: any) => {
								return {
									...{
										value: cur.slug,
										name: cur.name,
									},
								}
							})}
							defaultOption='All Locations'
							onSelect={(e) => {
								setPage(1)
								setQuery({
									...query,
									location: e,
								})
							}}
						/>
						<DropdownSelect
							options={hardcodedYear}
							defaultOption='All Years'
							onSelect={(e) => {
								setPage(1)
								setQuery({
									...query,
									year: e,
								})
							}}
						/>
					</div>
				</section>

				<section
					className='bg-[var(--bg-white)]py-14'
					style={{
						minHeight: '70vh',
					}}
				>
					{caseStudyState?.is_loading && (
						<div
							style={{
								display: 'flex',
								justifyContent: 'center',
								alignItems: 'center',
								marginTop: 20,
								flexDirection: 'column',
								color: 'black',
							}}
						>
							<CircularProgress
								size={50}
								style={{
									color: 'black',
								}}
							/>
							{/* <p>Loading ....</p> */}
						</div>
					)}
					{caseStudyState?.data?.data!?.length === 0 &&
						caseStudyState?.is_loading === false && (
							<div
								style={{
									display: 'flex',
									alignItems: 'center',
									justifyContent: 'center',
								}}
							>
								<p
									style={{
										color: '#000',
										marginTop: 30,
										fontSize: 16,
									}}
								>
									No Data found.
								</p>
							</div>
						)}
					<div
						className={
							styles.containerr +
							' ' +
							'container mx-auto px-4 py-20'
						}
					>
						<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-14'>
							{data?.map((item: CaseStudyData, index: number) => {
								return (
									<CaseStudy
										key={index}
										item={item}
										mode='light'
									/>
								)
							})}
						</div>
						<div className='flex justify-center mt-24 mb-2 sm:mb-10'>
							<CustomButton
								loading={loading}
								onClick={() => {
									handleLoadMore()
								}}
							>
								Load more
							</CustomButton>
						</div>
						{/* <div className="flex justify-center mt-24 mb-2 sm:mb-10">
              <PageButton
                text="Load more"
                link="/case-studies"
                mode="orange-gradient"
              />
            </div> */}
					</div>
				</section>

				<section className='mt-2 py-20 bg-[var(--bg-black)]'>
					<div
						className={
							styles.containerr + ' ' + 'container mx-auto px-4'
						}
					>
						<div className='slider-container review_slider mt-2 sm:mt-14 md:mt-20'>
							<Slider {...reviewSettings}>
								{reviews?.map((item, index) => (
									<div key={index} className='px-4'>
										<div
											className='grid grid-cols-1 md:grid-cols-3 gap-4'
											style={{
												color: '#fff',
											}}
										>
											<div className='order-last md:order-first '>
												<div>
													<h3 className='text-[#fff] text-lg font-bold mt-4 '>
														{item.name}
													</h3>
													<p className='text-[#fff] w-[80%] '>
														{item.position}
													</p>
												</div>
											</div>
											<div className='col-span-2 order-first md:order-last mb-4 md:mb-0'>
												<p
													className={`text-[#fff] text-[18px] md:text-2xl leading-[20px] md:leading-[35px] ${newsreader.className} `}
												>
													"{item.para}"
												</p>
											</div>
										</div>
									</div>
								))}
							</Slider>
						</div>
					</div>
				</section>
			</main>
		</GeneralLayout>
	)
}
