import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import client from '@/api/client'
import { caseStudyState } from './caseStudyState'
interface CASESTUDYQUERY {
	query?: {
		location?: string | undefined
		brand?: string | undefined
		service?: string | undefined
		year?: number | string | undefined
	}
	page?: number
}

export const get_casestudy = createAsyncThunk(
	'/case-study/',

	async ({ query, page }: CASESTUDYQUERY) => {
		try {
			let url = '/case-study'

			const queryParams = []

			if (query?.location != undefined && query.location !== '') {
				queryParams.push('location=' + query.location)
			}

			if (query?.brand != undefined && query.brand !== '') {
				queryParams.push('brand=' + query.brand)
			}

			if (query?.year != undefined && query.year !== '') {
				queryParams.push('year=' + query.year)
			}
			if (page != undefined && page !== 0) {
				queryParams.push('page=' + page)
			}
			if (query?.service != undefined && query.service !== '') {
				queryParams.push('service=' + query.service)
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

export const get_featured_casestudy = createAsyncThunk(
	'/case-study',
	async (_, thunkAPI) => {
		try {
			const response = (
				await client.get('/case-study/featured-casestudy')
			).data

			return response
		} catch (error: any) {
			const message = error.response
				? error.response.data.message
				: 'Something went wrong'

			return message
		}
	}
)

export const { reducer: CaseStudyReducer, actions } = createSlice({
	name: 'casestudy',
	initialState: caseStudyState,
	reducers: {
		resetCaseStudy: (state) => {
			state.is_loading = false
			state.error = null
			state.data = null
		},
	},
	extraReducers: (builder) => {
		builder.addCase(get_casestudy.fulfilled, (state, action) => {
			state.data = action.payload?.data?.caseStudy
			state.is_loading = false
			state.error = null
			state.is_fetching = true
		})
		builder.addCase(get_casestudy.pending, (state, action) => {
			state.is_loading = true
		})
		builder.addCase(get_casestudy.rejected, (state, action) => {
			state.is_loading = false
		})
		builder.addCase(get_featured_casestudy.fulfilled, (state, action) => {
			state.featured_data = action.payload?.data?.caseStudy
			state.is_loading = false
			state.error = null
			state.is_fetching = true
		})
		builder.addCase(get_featured_casestudy.pending, (state, action) => {
			state.is_loading = true
		})
		builder.addCase(get_featured_casestudy.rejected, (state, action) => {
			state.is_loading = false
		})
	},
})

export const { resetCaseStudy } = actions
