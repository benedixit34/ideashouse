import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import client from '@/api/client'
import { brandState } from './brandState'

export const get_brands = createAsyncThunk('/brands', async (_, thunkAPI) => {
	try {
		const response = (await client.get('/brands')).data

		return response
	} catch (error: any) {
		const message = error.response
			? error.response.data.message
			: 'Something went wrong'

		return message
	}
})

export const { reducer: BrandReducer, actions } = createSlice({
	name: 'brand',
	initialState: brandState,
	reducers: {
		resetBrand: (state) => {
			state.is_loading = false
			state.error = null
			state.data = null
		},
	},
	extraReducers: (builder) => {
		builder.addCase(get_brands.fulfilled, (state, action) => {
			state.data = action.payload?.data?.brands
			state.is_loading = false
			state.error = null
			state.is_fetching = true
		})
		builder.addCase(get_brands.pending, (state, action) => {
			state.is_loading = true
		})
		builder.addCase(get_brands.rejected, (state, action) => {
			state.is_loading = false
		})
	},
})

export const { resetBrand } = actions
