import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import client from '@/api/client'
import { locationState } from './locationState'

export const get_location = createAsyncThunk(
	'/locations',

	async (_, thunkAPI) => {
		try {
			const response = (await client.get('/locations')).data

			return response
		} catch (error: any) {
			const message = error.response
				? error.response.data.message
				: 'Something went wrong'

			return message
		}
	}
)

export const { reducer: locationReducer, actions } = createSlice({
	name: 'location',
	initialState: locationState,
	reducers: {
		resetLocation: (state) => {
			state.is_loading = false
			state.error = null
			state.data = null
		},
	},
	extraReducers: (builder) => {
		builder.addCase(get_location.fulfilled, (state, action) => {
			state.data = action.payload?.data?.locations
			state.is_loading = false
			state.error = null
			state.is_fetching = true
		})
		builder.addCase(get_location.pending, (state, action) => {
			state.is_loading = true
		})
		builder.addCase(get_location.rejected, (state, action) => {
			state.is_loading = false
		})
	},
})

export const { resetLocation } = actions
