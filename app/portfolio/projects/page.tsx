'use client'

import DropdownSelect from '@/components/custom/Select'
import CustomButton from '@/components/general/CustomButton'
import Project from '@/components/general/Project'
import { ProjectProps } from '@/components/typings/page'
import GeneralLayout from '@/layouts/GeneralLayout'
import styles from '@/layouts/layout.module.css'
import { get_projects } from '@/redux/features/projects/projectSlice'
import { useAppDispatch, useAppSelector } from '@/redux/hooks'
import { CircularProgress } from '@mui/material'
import { useEffect, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick-theme.css'
import 'slick-carousel/slick/slick.css'
import { reviews } from '../../lib/utils'
import { newsreader } from '../../ui/fonts'
import { get_services } from '@/redux/features/services/servicesSlice'
import { get_brands } from '@/redux/features/brands/brandSlices'
import { get_location } from '@/redux/features/locations/locationSlice'
//
const reviewSettings = {
	dots: false,
	infinite: true,
	arrows: false,
	speed: 2000,
	slidesToShow: 1,
	slidesToScroll: 1,
	autoplay: true,
	autoplaySpeed: 6000,
	cssEase: 'linear',
}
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
// const handleSelect = (selectedOption: string) => {}
export default function Home() {
	const [data, setData] = useState<ProjectProps[]>([])
	const [query, setQuery] = useState({
		brand: '',
		service: '',
		location: '',
		year: '',
	})
	const [loading, setLoading] = useState(false)
	const [page, setPage] = useState<number>(1)
	const dispatch = useAppDispatch()
	const projectState = useAppSelector((s) => s.projects)
	const brandState = useAppSelector((s) => s.brands)
	const serviceState = useAppSelector((s) => s.services)
	const locationState = useAppSelector((s) => s.location)

	useEffect(() => {
		const fetchData = async () => {
			setLoading(page != 1 ? true : false)
			const result = await dispatch(get_projects({ query: query, page }))
			if (result.payload && page != 1) {
				setData((prevData) => [
					...prevData,
					...result.payload?.data?.projects?.data,
				])
			} else {
				setData(result.payload?.data?.projects?.data)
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
							styles.containerr + ' ' + 'container mx-auto px-4'
						}
					>
						<div className='h-[40vh] md:h-[55vh] flex flex-col justify-center font-normal '>
							<h2 className='text-[70px] font-semibold  max-[642px]:text-[30px] max-[642px]:leading-normal  '>
								Creating memorable experiences that fuel
								sustainable growth.
							</h2>
						</div>
					</div>
				</section>

				<section
					style={{
						justifyContent: 'center',
					}}
					className='bg-[var(--bg-black)] min-h-[10vh] md:min-h-[12vh] flex items-center px-0 md:px-24 pb-4 -mt-1'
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
					{/* <div>
            <PageButton
              text="Apply filters"
              link="/case-studies"
              mode="transparent"
            />
          </div> */}
				</section>

				<section
					className='bg-[var(--bg-white)]py-14'
					style={{
						minHeight: '70vh',
					}}
				>
					<div
						className={
							styles.containerr + ' ' + 'container mx-auto px-4'
						}
					>
						{projectState?.is_loading && (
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
								<p>Loading ....</p>
							</div>
						)}
						{projectState?.data?.data!?.length === 0 &&
							projectState?.is_loading === false && (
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
										No Data found
									</p>
								</div>
							)}

						<div className='container mx-auto px-4 py-20'>
							<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-14'>
								{data?.length > 0 &&
									data?.map((item: any, index) => {
										return (
											<Project
												key={index}
												item={item}
												mode='dark'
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
						</div>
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
