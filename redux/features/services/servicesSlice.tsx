import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// import { toast } from "react-hot-toast"
import client from "@/api/client";
import { servicesState } from "./servicesState";

// let url = config.liveUrl

export const get_services = createAsyncThunk(
  "/services",
  async (_, thunkAPI) => {
    try {
      const response = (await client.get("/services")).data;
      return response;
    } catch (error: any) {
      const message = error.response
        ? error.response.data.message
        : "Something went wrong";
      //   toast.error(message, { position: "top-right" })
      return message;
    }
  }
);

export const { reducer: ServiceReducer, actions } = createSlice({
  name: "services",
  initialState: servicesState,
  reducers: {
    resetService: (state) => {
      state.is_loading = false;
      state.error = null;
      state.data = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(get_services.fulfilled, (state, action) => {
      state.data = action.payload?.data?.services;
      state.is_loading = false;
      state.error = null;
      state.is_fetching = true;
    });
    builder.addCase(get_services.pending, (state, action) => {
      state.is_loading = true;
    });
    builder.addCase(get_services.rejected, (state, action) => {
      state.is_loading = false;
    });
  },
});

export const { resetService } = actions;
