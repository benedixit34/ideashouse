import client from '@/api/client'
import ServiceInfo from '@/components/Services/ServiceInfo'

export async function generateMetadata({
	searchParams,
}: {
	searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
	const { id } = await searchParams
	try {
		const res = (await client.get(`/services/${id}`)).data
		return {
			title: `${res.data?.service?.name} - Ideas House Africa`,
			description: res.data?.service?.description,
			openGraph: {
				title: res.data?.service?.name,
				description: res.data?.service?.description,
				images: [
					{
						url: res.data?.service?.image,
						width: 800,
						height: 600,
						alt: 'OG Image Alt',
					},
				],
			},
			icons: {
				icon: res.data?.service?.icon,
			},
		}
	} catch (error) {
		return {
			title: 'Error',
			description: 'An error occurred while fetching the service.',
			openGraph: {
				title: 'Error',
				description: 'An error occurred while fetching the service.',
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
		const res = (await client.get(`/services/${id}`)).data
		if (res) {
			return (
				<ServiceInfo
					params={res.data?.service?.slug}
					services={{
						...res.data?.service,
					}}
				/>
			)
		}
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
