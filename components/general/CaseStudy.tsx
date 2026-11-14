import Image from 'next/image'
import Link from 'next/link'
import { CaseStudyData } from '../typings/page'

export default function CaseStudy({
	mode,
	style,
	item,
}: {
	mode?: string
	style?: string
	item?: CaseStudyData
}) {
	return (
		<div>
			{item && (
				<Link
					href={{
						pathname: '/case-studies/view',
						query: {
							id: item?.slug,
						},
					}}
				>
					<div className='relative casestudy_gradient overflow-hidden rounded-[15px] h-[20rem] md:h-[25rem] lg:h-[35rem] hover:shadow-lg hover:shadow-grey-primary'>
						<Image
							src={item?.page_bg}
							alt={item.name}
							fill
							sizes='(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw'
							className='rounded-[15px] object-cover transition ease-in-out hover:scale-150 delay-150 duration-150 '
						/>

						<div className='p-3 absolute bottom-0 left-0 z-10 bg-[rgba(17,17,17,.5)] w-full rounded-b-[15px] '>
							<h3
								className={`text-[${
									mode === 'light' ? '#D9D9D9' : '#000'
								}] text-[18px] sm:text-[24px] mb-1 font-bold min-h-[4rem] w-[80%] `}
							>
								{item?.name}
							</h3>
							{item?.brief && (
								<div className='flex'>
									<p
										className={`text-[${
											mode === 'light'
												? '#D9D9D9'
												: '#000'
										}] text-[16px] `}
									>
										{item?.short_description}
									</p>
								</div>
							)}
						</div>
					</div>

					{/* <div className='hover:shadow-lg hover:shadow-gold-primary rounded-lg transition ease-in-out delay-150 duration-150 mb-2 hover:translate-y-2 '>
				<div className='overflow-hidden rounded-lg h-[200px] sm:h-[314px]  '>
					<img
						src={item?.page_bg}
						alt='item.title'
						className='w-full rounded-lg mb-3 h-[200px] sm:h-[314px] object-cover transition ease-in-out hover:scale-110 delay-150 duration-150 '
					/>
				</div>
				<div className='p-3 pb-8'>
					<h3
						className={`text-[${
							mode === 'light' ? '#D9D9D9' : '#000'
						}] text-[18px] sm:text-[24px] mt-5 mb-3 font-medium min-h-[4rem] `}
					>
						{item?.name}
					</h3>
					{item?.brief && (
						<div className='flex'>
							<p
								className={`text-[${
									mode === 'light' ? '#D9D9D9' : '#000'
								}] text-[16px] `}
							>
								{item?.short_description}
							</p>
						</div>
					)}
				</div>
			</div> */}
				</Link>
			)}
		</div>
	)
}
