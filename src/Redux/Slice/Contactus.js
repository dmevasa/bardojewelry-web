import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const createcontactusmessages = createAsyncThunk(
    "contactusmessages/create",
    async (data) => {
        const res = await axios.post("http://localhost:5000/api/contact/create", data)
        if(res.status === 200){
            return res.data
        }
    }
)


const contactusmessageslice = createSlice({
    name: "contactusmessages",
    initialState: {
        loading: false,
        isError: null,
        contactusmessages: [],
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(createcontactusmessages.pending, (state) => {
                state.loading = true;
                state.isError = null;
            })
            .addCase(createcontactusmessages.fulfilled, (state, action) => {
                (state.loading = false), (state.contactusmessages = action.payload);
            })
            .addCase(createcontactusmessages.rejected, (state, action) => {
                (state.loading = false), (state.contactusmessages = action.error);
            })
    },
});

export default contactusmessageslice.reducer;
