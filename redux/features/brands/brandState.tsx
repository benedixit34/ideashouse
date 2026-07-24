import { Brand } from '@/components/typings/page'

export interface BRANDSPROPS {
	error: null
	data: Brand[] | null
	is_loading: boolean
	is_fetching: boolean
}
export const brandState: BRANDSPROPS = {
	error: null,
	data: null,
	is_loading: false,
	is_fetching: false,
}
