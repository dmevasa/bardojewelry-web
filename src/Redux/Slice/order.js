import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const getorder = createAsyncThunk(
    "order/get",
    async () => {
        const res = await axios.get("http://localhost:5000/api/order/getorderbyuser" , {withCredentials: true})
        if(res.status === 200){
            return res.data
        }
    }
)

export const placeorder = createAsyncThunk(
    "order/place",
    async (data , {dispatch}) => {
        const res = await axios.post("http://localhost:5000/api/order/createorder",data , {withCredentials: true})
        if(res.status === 200){
            dispatch(getorder())
            return res.data
        }
    }
)

export const editorder = createAsyncThunk(
    "order/updateorder",
    async (data , {dispatch}) => {
        console.log(data)
        const res = await axios.put("http://localhost:5000/api/order/updateorder", data)
        dispatch(getorder())
        return res.data
    }
) 
 

const orderslice = createSlice({
    name: "order",
    initialState: {
        loading: false,
        isError: null,
        order: [],
        getorder: [],
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getorder.pending, (state) => {
                state.loading = true;
                state.isError = null;
            })
            .addCase(getorder.fulfilled, (state, action) => {
                (state.loading = false), (state.getorder = action.payload);
            })
            .addCase(getorder.rejected, (state, action) => {
                (state.loading = false), (state.getorder = action.error);
            })
            .addCase(placeorder.pending, (state) => {
                state.loading = true;
                state.isError = null;
            })
            .addCase(placeorder.fulfilled, (state, action) => {
                (state.loading = false), (state.order = action.payload);
            })
            .addCase(placeorder.rejected, (state, action) => {
                (state.loading = false), (state.orrder = action.error);
            })
    },
});

export default orderslice.reducer;
