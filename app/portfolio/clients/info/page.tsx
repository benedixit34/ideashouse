'use server'

import client, { config } from '@/api/client'
import SingleBrandsDetails from '@/components/Brands/SingleBrandsDetails'

export async function generateMetadata({
	searchParams,
}: {
	searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
	const { id } = await searchParams
	try {
		const res = (await client.get(`/brands/${id}`)).data
		return {
			title: res.data?.brand.name,
			description: res.data?.brand.description,
			openGraph: {
				title: res.data?.brand.title,
				description: res.data?.brand.description,
				images: [
					{
						url: res.data?.brand?.brand_image,
						width: 800,
						height: 600,
						alt: 'OG Image Alt',
					},
				],
			},
		}
	} catch (error) {
		return {
			title: 'Error',
			description: 'An error occurred while fetching the brands.',
			openGraph: {
				title: 'Error',
				description: 'An error occurred while fetching the brands.',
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
		const res = (await client.get(`/brands/${id}`)).data
		const project = (await client.get(`/projects?brands=${res.data?.id}`))
			.data

		return (
			<SingleBrandsDetails
				brands={res.data?.brand}
				project={project.data?.projects}
			/>
		)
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
