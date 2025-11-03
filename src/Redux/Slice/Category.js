import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const getcategory = createAsyncThunk(
    "category/get",
    async () => {
        const res = await axios.get("http://localhost:5000/api/category/getcategory")
        if(res.status === 200){
            return res.data.category
        }
    }
)

const Categoryslice = createSlice({
    name: "category",
    initialState: {
        loading: false,
        isError: null,
        Categoryget: [],
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getcategory.pending, (state) => {
                state.loading = true;
                state.isError = null;
            })
            .addCase(getcategory.fulfilled, (state, action) => {
                (state.loading = false), (state.Categoryget = action.payload);
            })
            .addCase(getcategory.rejected, (state, action) => {
                (state.loading = false), (state.Categoryget = action.error);
            })
    },
});

export default Categoryslice.reducer;
