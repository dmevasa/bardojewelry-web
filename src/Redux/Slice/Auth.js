import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { getwishlist } from "./wishlist";
// import axios from "../../Axios/interceter";

export const signinuser = createAsyncThunk(
  "auth/signinuser",
  async ({ obj }, { rejectWithValue }) => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/signin", obj);
      if(res.status === 200){
        return res;
      }
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const verifyotp = createAsyncThunk(
  "auth/verifyotp",
  async (payload, { rejectWithValue }) => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/verifyotp", payload , { withCredentials: true });
      if(res.status === 200){
        return res.data;
      }
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const resendotp = createAsyncThunk(
  "auth/resendotp",
  async (id, { rejectWithValue }) => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/resendotp", id, { withCredentials: true });
      if(res.status === 200){
        return res.data;
      }
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const logout = createAsyncThunk("auth/logout", async (navigate) => {
  const res = await axios.post("http://localhost:5000/api/auth/userlogout", null,{ withCredentials: true });
  if(res.status === 200){
    navigate('/');
    return res.data;
  }
});



const authdata = createSlice({
  name: "auth",
  initialState: {
    loading: false,
    isError: null,
    authdata: null,
    signin: false,
    verifyotpdata: false,
    resendotp: false,
  },
  reducers: {
    // Reset auth state
    resetAuthState: (state) => {
      state.loading = false;
      state.isError = null;
      state.authdata = null;
      state.signin = false;
      state.verifyotpdata = false;
      state.resendotp = false;
    },
    // Clear errors
    clearAuthError: (state) => {
      state.isError = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Sign In User
      .addCase(signinuser.pending, (state) => {
        state.loading = true;
        state.isError = null;
        state.signin = false;
      })
      .addCase(signinuser.fulfilled, (state, action) => {
        state.loading = false;
        state.authdata = action.payload;
        state.signin = true;
        state.isError = null;
      })
      .addCase(signinuser.rejected, (state, action) => {
        state.loading = false;
        state.authdata = null;
        state.signin = false;
        state.isError = action.payload;
      })
      
      // Verify OTP
      .addCase(verifyotp.pending, (state) => {
        state.loading = true;
        state.isError = null;
        state.verifyotpdata = false;
      })
      .addCase(verifyotp.fulfilled, (state, action) => {
        state.loading = false;
        state.verifyotpdata = true;
        state.isError = null;
      })
      .addCase(verifyotp.rejected, (state, action) => {
        state.loading = false;
        state.verifyotpdata = false;
        state.isError = action.payload;
      })
      
      // Resend OTP
      .addCase(resendotp.pending, (state) => {
        state.loading = true;
        state.isError = null;
      })
      .addCase(resendotp.fulfilled, (state, action) => {
        state.loading = false;
        state.resendotp = true;
        state.isError = null;
      })
      .addCase(resendotp.rejected, (state, action) => {
        state.loading = false;
        state.resendotp = false;
        state.isError = action.payload;
      });
  },
});

export const { resetAuthState, clearAuthError } = authdata.actions;
export default authdata.reducer;