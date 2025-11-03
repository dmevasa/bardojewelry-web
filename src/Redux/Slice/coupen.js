import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const coupenget = createAsyncThunk(
    "coupen/get",
    async () => {
        const res = await axios.get("http://localhost:5000/api/coupon/get")
        if(res.status === 200){
            return res.data
        }
    }
)

export const coupengetbyid = createAsyncThunk(
    "coupen/getbyid",
    async (id) => {
        const res = await axios.get(`http://localhost:5000/api/coupon/getById?id=${id}`)
        if(res.status === 200){
            return res.data
        }
    }
)


const coupengetreviewslice = createSlice({
    name: "coupen",
    initialState: {
        loading: false,
        isError: null,
        coupenget: [],
        coupengetbyid: null,
    },
    reducers: {
        clearAppliedCoupon: (state) => {
            state.coupengetbyid = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(coupenget.pending, (state) => {
                state.loading = true;
                state.isError = null;
            })
            .addCase(coupenget.fulfilled, (state, action) => {
                state.loading = false;
                state.coupenget = action.payload;
            })
            .addCase(coupenget.rejected, (state, action) => {
                state.loading = false;
                state.isError = action.error;
            })
            .addCase(coupengetbyid.pending, (state) => {
                state.loading = true;
                state.isError = null;
            })
            .addCase(coupengetbyid.fulfilled, (state, action) => {
                state.loading = false;
                state.coupengetbyid = action.payload;
            })
            .addCase(coupengetbyid.rejected, (state, action) => {
                state.loading = false;
                state.isError = action.error;
            })
    },
});

export const { clearAppliedCoupon } = coupengetreviewslice.actions;
export default coupengetreviewslice.reducer;