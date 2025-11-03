import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { toast } from "react-toastify";

export const getreview = createAsyncThunk(
    "review/get",
    async (id) => {
        console.log(id , "productId")
        const res = await axios.get("http://localhost:5000/api/review/getReview?id="+ id )
        if(res.status === 200){
            return res.data
        }
    }
)

export const craetereview = createAsyncThunk(
    "review/create",
    async (data, { dispatch }) => {
      try {
        const res = await axios.post(
          "http://localhost:5000/api/review/createReview",
          data,
          { withCredentials: true }
        );
  
        if (res.status === 200) {
          toast.success("Review Added Successfully");
          return res.data;
        }
      } catch (error) {
        if (error.response) {
          toast.error(error.response.data.message || "Something went wrong");
        } else {
          toast.error(error.message);
        }
      }
    }
  );
  

const reviewslice = createSlice({
    name: "review",
    initialState: {
        loading: false,
        isError: null,
        review: [],
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getreview.pending, (state) => {
                state.loading = true;
                state.isError = null;
            })
            .addCase(getreview.fulfilled, (state, action) => {
                (state.loading = false), (state.review = action.payload);
            })
            .addCase(getreview.rejected, (state, action) => {
                (state.loading = false), (state.review = action.error);
            })
    },
});

export default reviewslice.reducer;
