'use client'
import { useIsMobile } from '@/components/hooks/isMobileHook'
import GeneralLayout from '@/layouts/GeneralLayout'
import React from 'react'
import { Blog, ProjectImage, ProjectProps } from '../typings/page'
import styles from '@/layouts/layout.module.css'
import { newsreader } from '@/app/ui/fonts'
import { useAppSelector } from '@/redux/hooks'
import { BLOGSPROPS } from '@/redux/features/blogs/blogState'
import { CircularProgress } from '@mui/material'
import BlogPost from '../custom/BlogPost'
import { shuffleArray } from '@/utils'

interface ProjectData {
	id: number
	project_id: number
	data_name: string
	data_value: string
	created_at: string
	updated_at: string
}
interface ProjectResponse {
	project: ProjectProps
	project_data: ProjectData[]
	project_images: ProjectImage[]
}

export default function SingleBlogInfo({
	res,
	blogs,
}: {
	res: Blog
	blogs: Blog[]
}) {
	const mobile = useIsMobile()

	// const blogState: BLOGSPROPS = useAppSelector((s) => s.blogs)

	return (
		<GeneralLayout title='Blogs'>
			<main>
				<section>
					<div
						className={
							styles.containerr + ' ' + 'container mx-auto px-4'
						}
					>
						<div className='pt-[12rem] pb-[2rem] flex flex-col justify-center font-normal '>
							<h1 className='text-[#000] text-[32px] sm:text-[40px] md:text-[52px] lg:text-[60px] w-[92%] lg:w-[80%] leading-none lg:leading-[60px]'>
								{res?.title}
							</h1>
						</div>

						<div className=' h-[.3px] bg-[#333] my-6 '></div>

						<div className='flex justify-between'>
							<p className='text-[#000] text-base'>
								{new Date(res?.publication_date)
									.toDateString()
									.toUpperCase()}
							</p>
							{/* <p className="text-[#000] text-base">
                BY {res?.author.toUpperCase()}
              </p> */}
						</div>

						<header
							className='relative bg-cover bg-center min-h-[70vh] flex items-center p-6 md:p-24 rounded-[15px] mt-6'
							style={{
								backgroundImage: `url(${res?.featured_image})`,
							}}
						>
							<div
								style={{
									// opacity:10000,
									background: '#000',
									height: '100%',
								}}
								className='absolute inset-0 bg-black opacity-30 rounded-[15px]'
							></div>
						</header>
					</div>
				</section>

				<section
					className='mt-[5%] min-h-[70vh] flex items-center '
					style={{
						color: '#000',
						padding: mobile ? '15px' : '0px 20vw',
						flexDirection: 'column',
					}}
				>
					{res?.content && (
						<p
							style={{
								fontSize: 20,
								fontWeight: 400,
								color: '#222',
							}}
							dangerouslySetInnerHTML={{
								__html: res?.content,
							}}
						></p>
					)}
				</section>

				<section>
					<div
						className={
							styles.containerr +
							' ' +
							'container mx-auto px-4 mt-10'
						}
					>
						<div className=' h-[.3px] bg-[#333] my-6 '></div>

						<h1 className='text-[24px] sm:text-[35px] text-[#000] mb-5 '>
							<span
								className={`${newsreader.className} italic font-normal text-black-primary `}
							>
								Related
							</span>{' '}
							Articles
						</h1>

						{
							// blogs && blogs?.is_loading ? (
							// 	<div className='flex justify-center min-h-72 items-center'>
							// 		<CircularProgress
							// 			style={{ color: '#ffcb28' }}
							// 		/>
							// 	</div>
							// ) :
							blogs && (
								<section className='bg-[#fff] text-text-black pb-8 pt-0 '>
									<div
										className={
											styles.containerr +
											' ' +
											'container mx-auto px-4'
										}
									>
										<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 '>
											{blogs?.length > 0 &&
												shuffleArray(blogs)
													?.splice(0, 3)
													.map((item, index) => {
														return (
															<BlogPost
																item={item}
																key={index}
															/>
														)
													})}
										</div>
									</div>
								</section>
							)
						}
					</div>
				</section>
			</main>
		</GeneralLayout>
	)
}
