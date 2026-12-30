'use server'

import client, { config } from '@/api/client'
import ProjectInfo from '@/components/Projects/ProjectInfo'

export async function generateMetadata({
	searchParams,
}: {
	searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
	const { id } = await searchParams
	try {
		const res = (await client.get(`/projects/${id}`)).data

		return {
			title: res.data?.project?.name,
			description: res.data?.project?.description,
			openGraph: {
				title: res.data?.project?.name,
				description: res.data?.project?.description,
				images: [
					{
						url: res.data?.project?.thumb_image,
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
			description: 'An error occurred while fetching the projects.',
			openGraph: {
				title: 'Error',
				description: 'An error occurred while fetching the projects.',
				images: [],
			},
			icons: {
				icon: '/path/to/favicon.ico',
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
		const res = (await client.get(`/projects/${id}`)).data

		return <ProjectInfo {...res.data} />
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
