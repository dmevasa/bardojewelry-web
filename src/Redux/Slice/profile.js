import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { toast } from "react-toastify";

export const updateuserprofile = createAsyncThunk(
    "profile/update",
    async (data, { dispatch }) => {
        try {
          console.log(data , "data")
          const res = await axios.put("http://localhost:5000/api/auth/updateuser", data, { withCredentials: true })
          if(res.status === 200){
            dispatch(getuserprofile())
            toast.success("Profile updated successfully!")
            return res.data
          }
        } catch (error) {
          if (error.response) {
            toast.error(error.response.data.message || "Something went wrong");
          } else {
            toast.error(error.message);
          }
        }
    }
)

export const getuserprofile = createAsyncThunk(
    "profile/get",
    async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/auth/getprofile", { withCredentials: true });
        if(res.status === 200){
          return res.data
        }
      } catch (error) {
        toast.error("Failed to update profile!")
        throw error;
      } 
    }
  );
  

const profileSlice = createSlice({
    name: "profile",
    initialState: {
        loading: false,
        isError: null,
        profile: [],
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getuserprofile.pending, (state) => {
                state.loading = true;
                state.isError = null;
            })
            .addCase(getuserprofile.fulfilled, (state, action) => {
                (state.loading = false), (state.profile = action.payload);
            })
            .addCase(getuserprofile.rejected, (state, action) => {
                (state.loading = false), (state.profile = action.error);
            })
    },
});

export default profileSlice.reducer;
