import { config } from '@/api/client'

import Link from 'next/link'
import { ProjectProps } from '../typings/page'

export default function Project({
	mode,
	style,
	item,
}: {
	mode?: string
	style?: string
	item?: any
}) {
	return (
		<Link
			href={{
				pathname: '/portfolio/projects/info',
				query: {
					id: item?.slug,
				},
			}}
		>
			<div>
				<div className='h-[200px] sm:h-[314px] rounded-lg overflow-hidden '>
					<img
						src={item?.thumb_image}
						alt={item.title}
						className='w-full h-[200px] sm:h-[314px] rounded-lg mb-3 object-cover transition ease-in-out hover:scale-110 delay-150 duration-150'
					/>
				</div>
				<h3
					className={`text-[${
						mode === 'light' ? '#D9D9D9' : '#000'
					}] text-[18px] sm:text-[24px] my-5 font-medium `}
				>
					{item?.name}
				</h3>
				{item?.short_description && (
					<p
						style={{
							color: mode === 'light' ? '#D9D9D9' : '#000',
						}}
						dangerouslySetInnerHTML={{
							__html: item?.short_description,
						}}
						className='text-[16px] sm:text-[18px] '
					/>
				)}
			</div>
		</Link>
	)
}
