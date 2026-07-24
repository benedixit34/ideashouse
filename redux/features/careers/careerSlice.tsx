import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import client from '@/api/client'
import { careerState } from './careerState'

interface CAREERQUERY {
  query?: {
    location?: string | undefined;
    department?: string | undefined;

  };
}
export const get_careers = createAsyncThunk(
	'/careers',

	async ({ query }: CAREERQUERY) => {
		try {
			let url = '/careers'

			const queryParams = []

			if (query?.location != undefined && query.location !== '') {
				queryParams.push('location=' + query.location)
			}

      if (query?.department!= undefined && query.department!== "") {
        queryParams.push("department=" + query.department);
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

export const { reducer: careerReducer, actions } = createSlice({
	name: 'career',
	initialState: careerState,
	reducers: {
		resetCAREER: (state) => {
			state.is_loading = false
			state.error = null
			state.data = null
		},
	},
	extraReducers: (builder) => {
		builder.addCase(get_careers.fulfilled, (state, action) => {
			state.data = action.payload?.data?.job_openings
			state.is_loading = false
			state.error = null
			state.is_fetching = true
		})
		builder.addCase(get_careers.pending, (state, action) => {
			state.is_loading = true
		})
		builder.addCase(get_careers.rejected, (state, action) => {
			state.is_loading = false
		})
	},
})

export const { resetCAREER } = actions
