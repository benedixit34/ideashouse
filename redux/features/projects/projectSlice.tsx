import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import client from '@/api/client'
import { projectState } from './projectState'

interface PROJECTSQUERT {
	query?: {
		location?: string | undefined
		brand?: string | undefined
		service?: string | undefined
		year?: number | string | undefined
	}
	page?:number
}

export const get_projects = createAsyncThunk(
	'/projects/featured',
	async ({ query,page }: PROJECTSQUERT) => {
		try {
			let url = '/projects'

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

			if (query?.service != undefined && query.service !== '') {
				queryParams.push('service=' + query.service)
			}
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

			throw new Error(message)
		}
	}
)

export const { reducer: ProjectReducer, actions } = createSlice({
	name: 'projects',
	initialState: projectState,
	reducers: {
		resetProject: (state) => {
			state.is_loading = false
			state.error = null
			state.data = null
		},
	},
	extraReducers: (builder) => {
		builder.addCase(get_projects.fulfilled, (state, action) => {
			state.data = action.payload?.data?.projects
			state.is_loading = false
			state.error = null
			state.is_fetching = true
		})
		builder.addCase(get_projects.pending, (state) => {
			state.is_loading = true
		})
		builder.addCase(get_projects.rejected, (state, action) => {
			state.is_loading = false
		})
	},
})

export const { resetProject } = actions
