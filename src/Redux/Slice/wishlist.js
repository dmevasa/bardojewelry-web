import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import Cookies from "js-cookie";
import { toast } from "react-toastify";

export const createwishlist = createAsyncThunk(
  "wishlist/create",
  async (productId, { dispatch }) => {
    try {
      console.log(productId)
      const res = await axios.post(
        "http://localhost:5000/api/wishlist/createwishlist",
        { product: productId },
        { withCredentials: true }
      );
      dispatch(getwishlist());
      if (res.status === 200) {
        toast.success("Added to wishlist!", {
          className: "custom-toast",
          bodyClassName: "custom-toast-body",
        });
        return res.data;
      }
    } catch (error) {
      toast.error("Failed to add to wishlist!", {
        className: "custom-toast",
        bodyClassName: "custom-toast-body",
      });
      throw error;
    }
  }
);

export const removewishlist = createAsyncThunk(
  "wishlist/remove",
  async (productId, { dispatch }) => {
    try {
      const res = await axios.put(
        "http://localhost:5000/api/wishlist/updatewishlist",
        { productid: productId },
        { withCredentials: true }
      );
      dispatch(getwishlist());
      if (res.status === 200) {
        toast.success("Removed from wishlist!", {
          className: "custom-toast",
          bodyClassName: "custom-toast-body",
        });
        return res.data;
      }
    } catch (error) {
      toast.error("Failed to remove from wishlist!", {
        className: "custom-toast",
        bodyClassName: "custom-toast-body",
      });
      throw error;
    }
  }
);

export const getwishlist = createAsyncThunk(
  "wishlist/get",
  async () => {
    const res = await axios.get("http://localhost:5000/api/wishlist/getwishlist", {
      withCredentials: true,
    });
    if (res.status === 200) {
      return res.data;
    }
  }
);

// ✅ Manual clear action (used when user logs out)
export const clearwishlist = () => (dispatch) => {
  dispatch({ type: "wishlist/clear" });
};

const wishlistslice = createSlice({
  name: "wishlist",
  initialState: {
    loading: false,
    isError: null,
    wishlist: [],
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // ✅ Use string type instead of clearwishlist reference
      .addCase("wishlist/clear", (state) => {
        state.wishlist = [];
      })
      .addCase(getwishlist.pending, (state) => {
        state.loading = true;
        state.isError = null;
      })
      .addCase(getwishlist.fulfilled, (state, action) => {
        state.loading = false;
        state.wishlist = action.payload;
      })
      .addCase(getwishlist.rejected, (state, action) => {
        state.loading = false;
        state.isError = action.error;
      });
  },
});

export default wishlistslice.reducer;
