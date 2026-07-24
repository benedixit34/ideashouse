import { Blog, BlogsPagination } from '@/components/typings/page'

export interface BLOGSPROPS {
	error: null
	data: Blog[] | null
	featured_blogs: Blog[] | null
	is_loading: boolean
	is_fetching: boolean
}
export const blogState: BLOGSPROPS = {
	error: null,
	data: null,
	featured_blogs: null,
	is_loading: false,
	is_fetching: false,
}
