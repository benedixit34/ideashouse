'use client'

import { newsreader } from '@/app/ui/fonts'
import BlogPost from '@/components/custom/BlogPost'
import Image from 'next/image'
import PageButton from '@/components/custom/PageButton'
import GeneralLayout from '@/layouts/GeneralLayout'
import styles from '@/layouts/layout.module.css'
import { BLOGSPROPS } from '@/redux/features/blogs/blogState'
import { useAppDispatch, useAppSelector } from '@/redux/hooks'
import { ArrowRightIcon } from '@heroicons/react/24/outline'
import { CircularProgress } from '@mui/material'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import 'slick-carousel/slick/slick-theme.css'
import 'slick-carousel/slick/slick.css'
import { Blog, PaginationBlogData } from '../typings/page'
// import { newsreader } from ".ui/fonts";

export default function BlogMainComponent({
	data,
}: {
	data: PaginationBlogData
}) {
	const dispatch = useAppDispatch()

	const [loading, setLoading] = useState(false)
	const [page, setPage] = useState<number>(1)
	const [pageData, setPageData] = useState<Blog[]>([])
	const blogState: BLOGSPROPS = useAppSelector((s) => s.blogs)
	const router = useRouter()

	useEffect(() => {
		if (page > 1) {
			router.replace(`/blogs?page=${page}`)
		}

		if (data && page != 1) {
			setPageData((prevData) => [...prevData, ...data?.data])
		} else {
			setPageData(data?.data)
		}

		// const fetchData = async () => {
		//   setLoading(page != 1 ? true : false);
		//   const result = await dispatch(get_blogs({ page }));
		//   if (result.payload && page != 1) {
		//     setData((prevData) => [...prevData, ...result.payload?.data?.data]);
		//   } else {
		//     setData(result.payload?.data?.data);
		//   }
		//   setLoading(false);
		// };
		// fetchData();
	}, [page])

	const handleLoadMore = () => {
		setPage((prevPage) => prevPage + 1)
	}

	return (
		<GeneralLayout title='About Us'>
			<main>
				<section className='bg-[var(--bg-black)] h-[30vh] md:h-[35vh] flex items-center'>
					<div
						className={
							styles.containerr + ' ' + 'container mx-auto px-4 '
						}
						style={{
							paddingTop: 40,
						}}
					>
						<h1 className='text-[#fff] text-[32px] sm:text-[40px] md:text-[52px] lg:text-[60px] w-[92%] lg:w-[80%] leading-none lg:leading-[60px] pb-0 mb-6 mt-[8rem] sm:mt-[8rem] md:-mt-[2rem] lg:mt-20 xl:mt-2'>
							<span
								className={`${newsreader.className} italic font-normal text-gold-primary `}
							>
								Our way
							</span>
							{'    '} of thinking
						</h1>
					</div>
				</section>

				<>
					<section>
						<div
							className={
								styles.containerr +
								' ' +
								'container mx-auto p-6 w-full'
							}
							style={{
								marginTop: 60,
							}}
						>
							{pageData[0] && (
								<Link
									href={{
										pathname: '/blogs/view',
										query: {
											id: pageData[0]?.slug,
										},
									}}
								>
									<div className='grid grid-cols-1 md:grid-cols-2 gap-x-8 md:gap-x-8 items-center mb-6  '>
										<div className='relative h-[12rem] md:h-[25rem] rounded-t-[15px] rounded-b-none md:rounded-[15px] overflow-hidden'>
											{/* Example with a placeholder image */}
											<Image
												src={
													pageData[0]?.featured_image
												}
												alt='Service Image'
												fill
												sizes='(max-width: 768px) 100vw, 50vw'
												className='rounded-t-[15px] rounded-b-none md:rounded-[15px] shadow-lg object-cover transition ease-in-out hover:scale-110 delay-150 duration-150'
											/>
										</div>

										{/* Text Section */}
										<div
											style={{
												color: '#000',
											}}
											className={` p-1 md:p-14  h-full w-full flex justify-center flex-col text-left rounded-t-none rounded-b-[15px] md:rounded-[15px]`}
										>
											<div className='flex gap-2 mb-5'>
												<p className='mt-4 bg-gold-primary text-sm px-3 py-1 rounded-[1rem] animate-bounce '>
													Featured
												</p>
											</div>

											<h3 className='font-medium text-[20px] sm:text-[28px] md:text-[36px] lg:text-[44px] leading-[24.8px] sm:leading-[32.8px] md:leading-[40.8px] lg:leading-[48.8px] pb-2 min-h-6 md:min-h-20 w-full sm:w-[80%] '>
												{pageData[0]?.title}
											</h3>

											{pageData[0]?.content && (
												<p
													className='w-full text-base sm:text-[20px] '
													dangerouslySetInnerHTML={{
														__html: `${pageData[0]?.content?.substring(
															0,
															810
														)}...`,
													}}
												/>
											)}

											<div className='flex mt-2 sm:mt-6'>
												<Link
													href={{
														pathname: '/blogs/view',
														query: {
															id: pageData[0]
																?.slug,
														},
													}}
													className={`flex justify-center items-center text-base sm:text-lg font-medium animate-pulse `}
												>
													<span className='m-0 p-0 pb-1'>
														Read more
													</span>
													<ArrowRightIcon className='size-4 ml-2' />
												</Link>
											</div>
										</div>
									</div>
								</Link>
							)}

							<div className=' h-[.3px] bg-[#333] mt-10 '></div>

							<h1 className='text-[24px] sm:text-[35px] text-[#000] mt-8'>
								<span
									className={`${newsreader.className} italic font-normal text-black-primary `}
								>
									All
								</span>{' '}
								Articles
							</h1>
						</div>
					</section>
				</>

				{pageData && (
					<section className='bg-[#fff] text-text-black pb-8 pt-0 '>
						<div
							className={
								styles.containerr +
								' ' +
								'container mx-auto px-4'
							}
						>
							<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 '>
								{pageData.length > 0 &&
									pageData.map((item: any, index: number) => {
										return (
											<BlogPost item={item} key={index} />
										)
									})}
							</div>
						</div>

						{data && data?.next_page_url && (
							<div className='flex justify-center mt-24 mb-2 sm:mb-10 px-4'>
								<PageButton
									makelink={false}
									onClick={() => {
										handleLoadMore()
									}}
									text={
										loading ? (
											<CircularProgress
												size={20}
												style={{
													color: '#fff',
												}}
											/>
										) : (
											'Load more'
										)
									}
									mode='orange-gradient'
								/>
							</div>
						)}
					</section>
				)}
			</main>
		</GeneralLayout>
	)
}
