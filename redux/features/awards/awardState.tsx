import { Award } from '@/components/typings/page'

export interface AWARDSPROPS {
	error: null
	data: Award[] | null
	is_loading: boolean
	is_fetching: boolean
}
export const awardState: AWARDSPROPS = {
	error: null,
	data: null,
	is_loading: false,
	is_fetching: false,
}
