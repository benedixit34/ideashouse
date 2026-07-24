import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import client from '@/api/client'
import { blogState } from './blogState'
import { shuffleArray } from '@/utils'
interface BLOGSLICEPROPS {
	page?: number
}
export const get_blogs = createAsyncThunk(
	'get_blogs',
	async ({ page }: BLOGSLICEPROPS) => {
		try {
			let url = '/blogs'

			const queryParams = []
			if (page != undefined && page !== 0) {
				queryParams.push('page=' + page)
			}
			if (queryParams.length > 0) {
				url += '?' + queryParams.join('&')
			}
			const response = (await client.get(url)).data
			return response
		} catch (error: any) {
			const message = error.response
				? error.response.data.message
				: 'Something went wrong'

			return message
		}
	}
)

export const get_featured_blog = createAsyncThunk(
	'get_featured_blog',
	async (_, thunkAPI) => {
		try {
			const response = (await client.get('/blogs/featured-blogs')).data

			return response
		} catch (error: any) {
			const message = error.response
				? error.response.data.message
				: 'Something went wrong'

			return message
		}
	}
)

export const { reducer: BlogReducer, actions } = createSlice({
	name: 'blogs',
	initialState: blogState,
	reducers: {
		resetAward: (state) => {
			state.is_loading = false
			state.error = null
			state.data = null
		},
	},
	extraReducers: (builder) => {
		builder.addCase(get_blogs.fulfilled, (state, action) => {
			state.data = action.payload?.data?.data
			state.is_loading = false
			state.error = null
			// state.is_fetching = true
		})
		builder.addCase(get_blogs.pending, (state, action) => {
			state.is_loading = true
		})
		builder.addCase(get_blogs.rejected, (state, action) => {
			state.is_loading = false
		})

		builder.addCase(get_featured_blog.fulfilled, (state, action) => {
			state.featured_blogs = action.payload?.data?.blog
			state.error = null
			state.is_fetching = false
		})
		builder.addCase(get_featured_blog.pending, (state, action) => {
			state.is_fetching = true
		})
		builder.addCase(get_featured_blog.rejected, (state, action) => {
			state.is_fetching = false
		})
	},
})

export const { resetAward } = actions
