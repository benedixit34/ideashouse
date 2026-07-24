import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import client from '@/api/client'
import { awardState } from './awardState'

export const get_awards = createAsyncThunk('/awards', async (_, thunkAPI) => {
	try {
		const response = (await client.get('/awards')).data
		return response
	} catch (error: any) {
		const message = error.response
			? error.response.data.message
			: 'Something went wrong'

		return message
	}
})

export const { reducer: AwardReducer, actions } = createSlice({
	name: 'award',
	initialState: awardState,
	reducers: {
		resetAward: (state) => {
			state.is_loading = false
			state.error = null
			state.data = null
		},
	},
	extraReducers: (builder) => {
		builder.addCase(get_awards.fulfilled, (state, action) => {
			state.data = action.payload?.data?.awards
			state.is_loading = false
			state.error = null
			state.is_fetching = true
		})
		builder.addCase(get_awards.pending, (state, action) => {
			state.is_loading = true
		})
		builder.addCase(get_awards.rejected, (state, action) => {
			state.is_loading = false
		})
	},
})

export const { resetAward } = actions
