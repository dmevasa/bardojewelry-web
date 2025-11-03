import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const getcarousal = createAsyncThunk(
    "carousal/get",
    async () => {
        const res = await axios.get("http://localhost:5000/api/carousel/get")
        if(res.status === 200){
            return res.data.carousel
        }
    }
)

const carousalslice = createSlice({
    name: "carousal",
    initialState: {
        loading: false,
        isError: null,
        Carousalget: [],
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getcarousal.pending, (state) => {
                state.loading = true;
                state.isError = null;
            })
            .addCase(getcarousal.fulfilled, (state, action) => {
                (state.loading = false), (state.Carousalget = action.payload);
            })
            .addCase(getcarousal.rejected, (state, action) => {
                (state.loading = false), (state.Carousalget = action.error);
            })
    },
});

export default carousalslice.reducer;
