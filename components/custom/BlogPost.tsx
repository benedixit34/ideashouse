import { ArrowRightIcon } from '@heroicons/react/24/outline'
import Image from 'next/image'
import Link from 'next/link'
import { Blog } from '../typings/page'

export default function BlogPost({
	mode,
	item,
}: {
	mode?: string
	item: Blog
}) {
	return (
		<Link
			href={{
				pathname: '/blogs/view',
				query: {
					id: item?.slug,
				},
			}}
		>
			<div className='mb-2 hover:shadow-lg hover:shadow-grey-primary rounded-lg transition ease-in-out delay-150 duration-150 hover:translate-y-2 '>
				<div className='relative h-[12rem] md:h-[16rem] rounded-[15px] overflow-hidden'>
					<Image
						src={item?.featured_image}
						alt={item.title}
						fill
						sizes='(max-width: 768px) 100vw, 50vw'
						className='rounded-[15px] object-cover transition ease-in-out hover:scale-110 delay-900 duration-500 '
					/>
				</div>

				<div className='p-3 pb-8 min-h-[18rem] '>
					<div className='flex gap-2 mb-2'>
						{item.tags?.map((itemm: any, index: number) => (
							<p
								className='mt-4 bg-gold-primary text-sm px-3 pt-1 rounded-[1rem] animate-bounce '
								key={index}
							>
								{itemm?.name}
							</p>
						))}
					</div>

					<h3 className='font-medium text-[24px]  min-h-20 w-[80%] '>
						{item.title}
					</h3>

					<p>{item?.short_description.substring(0, 310)}...`,</p>

					<div className='flex mt-4 sm:mt-6'>
						<Link
							href={{
								pathname: '/blogs/view',
								query: {
									id: item?.slug,
								},
							}}
							className={`flex justify-center items-center text-base sm:text-lg font-medium motion-safe:animate-pulse `}
						>
							<span className='m-0 p-0 pb-1'>Read more</span>
							<ArrowRightIcon className='size-4 ml-2' />
						</Link>
					</div>
				</div>
			</div>
		</Link>
	)
}
