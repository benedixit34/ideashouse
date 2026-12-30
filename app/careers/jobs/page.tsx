'use server'

import client from '@/api/client'
import SingleJobDetails from '@/components/Jobs/SingleJobDetails'

export default async function Page({
	searchParams,
}: {
	params: { slug: string }
	searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
	const { id } = await searchParams
	try {
		const res = (await client.get(`/careers/${id}`)).data

		return (
			<SingleJobDetails
				{...res.data?.opening}
				queryId={id}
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
