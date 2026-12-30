'use server'

import client from '@/api/client'
import CaseStudyInfo from '@/components/CaseStudy/CaseStudyInfo'

export default async function Page({
	searchParams,
}: {
	params: { slug: string }
	searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
	const { id } = await searchParams
	try {
		const res = (await client.get(`/case-study/${id}`)).data

		return <CaseStudyInfo {...res.data} />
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
