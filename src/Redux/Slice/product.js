// Redux/Slice/product.js
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const productget = createAsyncThunk(
    "product/get",
    async () => {
        const res = await axios.get("http://localhost:5000/api/product/getproductbrado")
        return res.data.product
    }
)

export const productgetbyid = createAsyncThunk(
    "product/getbyid",
    async (id) => {
        const res = await axios.get(`http://localhost:5000/api/product/getbyidproduct?id=${id}`)
        return res.data.product
    }
)

export const getfilterproduct = createAsyncThunk(
  "product/getfilterproduct",
  async (queryParams = "") => {
    const res = await axios.get(`http://localhost:5000/api/product/filterproductget?${queryParams}`);
    return res.data;
  }
);

const productslice = createSlice({
    name: "product",
    initialState: {
        loading: false,
        isError: null,
        productget: [],
        productgetbyid: [],
        getfilterproduct: [],
        totalProducts: 0,
        currentPage: 1,
        totalPages: 1,
        availableFilters: [],
        priceRange: { min: 0, max: 5000, avg: 1000 }
    },
    reducers: {
        clearFilterProducts: (state) => {
            state.getfilterproduct = [];
            state.totalProducts = 0;
            state.currentPage = 1;
            state.totalPages = 1;
            state.availableFilters = [];
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(productget.pending, (state) => {
                state.loading = true;
                state.isError = null;
            })
            .addCase(productget.fulfilled, (state, action) => {
                state.loading = false;
                state.productget = action.payload;
            })
            .addCase(productget.rejected, (state, action) => {
                state.loading = false;
                state.productget = action.error;
            })
            .addCase(productgetbyid.pending, (state) => {
                state.loading = true;
                state.isError = null;
            })
            .addCase(productgetbyid.fulfilled, (state, action) => {
                state.loading = false;
                state.productgetbyid = action.payload;
            })
            .addCase(productgetbyid.rejected, (state, action) => {
                state.loading = false;
                state.productgetbyid = action.error;
            })
            .addCase(getfilterproduct.pending, (state) => {
                state.loading = true;
                state.isError = null;
            })
            .addCase(getfilterproduct.fulfilled, (state, action) => {
                state.loading = false;
                state.getfilterproduct = action.payload.products || [];
                state.totalProducts = action.payload.totalProducts || 0;
                state.currentPage = action.payload.currentPage || 1;
                state.totalPages = action.payload.totalPages || 1;
                state.availableFilters = action.payload.availableFilters || [];
                state.priceRange = action.payload.priceRange || { min: 0, max: 5000, avg: 1000 };
            })
            .addCase(getfilterproduct.rejected, (state, action) => {
                state.loading = false;
                state.isError = action.error.message;
            });
    },
});

export const { clearFilterProducts } = productslice.actions;
export default productslice.reducer;