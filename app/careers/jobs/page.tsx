'use server'

import client from '@/api/client'
import SingleJobDetails from '@/components/Jobs/SingleJobDetails'

export default async function Page({
	searchParams,
}: {
	params: { slug: string }
	searchParams?: { [key: string]: string | string[] | undefined }
}) {
	try {
		const res = (await client.get(`/careers/${searchParams?.id}`)).data

		return (
			<SingleJobDetails
				{...res.data?.opening}
				queryId={searchParams?.id}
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
