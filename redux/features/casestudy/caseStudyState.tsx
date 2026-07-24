import { CaseStudyData, ProjectProps } from '@/components/typings/page'

export interface CASESTUDYPROPS {
	error: null
	data: CaseStudyData[] | null | any
	featured_data: CaseStudyData[] | null | any
	is_loading: boolean
	is_fetching: boolean
}
export const caseStudyState: CASESTUDYPROPS = {
	error: null,
	data: null,
	featured_data: null,
	is_loading: false,
	is_fetching: false,
}
