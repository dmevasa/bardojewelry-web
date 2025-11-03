import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const gettestimonials = createAsyncThunk(
    "testimonials/get",
    async () => {
        const res = await axios.get("http://localhost:5000/api/testimonials/get")
        if(res.status === 200){
            return res.data
        }
    }
)


const testimonialslice = createSlice({
    name: "testimonials",
    initialState: {
        loading: false,
        isError: null,
        testimonials: [],
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(gettestimonials.pending, (state) => {
                state.loading = true;
                state.isError = null;
            })
            .addCase(gettestimonials.fulfilled, (state, action) => {
                (state.loading = false), (state.testimonials = action.payload);
            })
            .addCase(gettestimonials.rejected, (state, action) => {
                (state.loading = false), (state.testimonials = action.error);
            })
    },
});

export default testimonialslice.reducer;
