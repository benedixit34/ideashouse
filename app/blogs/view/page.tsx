'use server'

import client from '@/api/client'
import SingleBlogInfo from '@/components/Blogs/SingleBlogInfo'
export async function generateMetadata({
	searchParams,
}: {
	searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
	const { id } = await searchParams
	try {
		const res = (await client.get(`/blogs/${id}`)).data
		return {
			title: res.data?.blog.title,
			description: res.data?.blog.sub_title,
			openGraph: {
				title: res.data?.blog.title,
				description: res.data?.blog.sub_title,
				images: [
					{
						url: res.data?.blog?.featured_image,
						width: 800,
						height: 600,
						alt: 'OG Image Alt',
					},
				],
			},
			icons: {
				icon: res.data?.blog?.featured_image,
			},
		}
	} catch (error) {
		return {
			title: 'Error',
			description: 'An error occurred while fetching the blogs.',
			openGraph: {
				title: 'Error',
				description: 'An error occurred while fetching the blogs.',
				images: [],
			},
			icons: {
				icon: '/app/favicon.ico',
			},
		}
	}
}
export default async function Page({
	searchParams,
}: {
	params: { slug: string }
	searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
	const { id } = await searchParams
	try {
		const res = (await client.get(`/blogs/${id}`)).data
		const blogs = (await client.get(`/blogs`)).data

		return <SingleBlogInfo res={res.data?.blog} blogs={blogs?.data?.data} />
	} catch (error: any) {
		return (
			error?.response?.data && (
				<h1
					dangerouslySetInnerHTML={{
						__html: error?.response?.data,
					}}
				/>
			)
		)
	}
}
