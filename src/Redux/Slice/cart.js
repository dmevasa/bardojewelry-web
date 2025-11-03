import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import Cookies from "js-cookie";
import { getwishlist } from "./wishlist";
import { toast } from "react-toastify";

export const createcart = createAsyncThunk(
    "cart/create",
    async (data , {dispatch}) => {
        console.log(data)
        const res = await axios.post("http://localhost:5000/api/cart/create" , data, { withCredentials: true })
        dispatch(getwishlist());
        if(res.status === 200){
            toast.success("Product added to cart!", {
                className: "custom-toast",
                bodyClassName: "custom-toast-body"
              });
            return res.data
        }
        else{
            toast.error("Failed to add product to cart!", {
                className: "custom-toast",
                bodyClassName: "custom-toast-body"
              });
        }
    }
)


// export const wishcreatecart = createAsyncThunk(
//     "wishcart/create",
//     async (data , {dispatch}) => {
//         console.log(data)
//         const res = await axios.post("http://localhost:5000/api/cart/create" , {ProductId : data}, { withCredentials: true })
//         dispatch(getwishlist());
//         if(res.status === 200){
//             toast.success("Product added to cart!", {
//                 className: "custom-toast",
//                 bodyClassName: "custom-toast-body"
//               });
//             return res.data
//         }
//         else{
//             toast.error("Failed to add product to cart!", {
//                 className: "custom-toast",
//                 bodyClassName: "custom-toast-body"
//               });
//         }
//     }
// )


export const wishcreatecart = createAsyncThunk(
  "wishcart/create",
  async (productId, { dispatch }) => {
    console.log(productId, "productId in thunk");

    const res = await axios.post(
      "http://localhost:5000/api/cart/create",
      { productId },  // Match backend key exactly
      { withCredentials: true }
    );

    dispatch(getwishlist()); // Refresh wishlist

    if (res.status === 200) {
      toast.success("Product added to cart!", {
        className: "custom-toast",
        bodyClassName: "custom-toast-body"
      });
      return res.data;
    } else {
      toast.error("Failed to add product to cart!", {
        className: "custom-toast",
        bodyClassName: "custom-toast-body"
      });
    }
  }
);

export const incrementquntity = createAsyncThunk(
    "cart/increasequantity",
    async (id , {dispatch}) => {
        console.log(id)
        const res = await axios.put("http://localhost:5000/api/cart/increasequantity" , { ProductId: id } , { withCredentials: true })
        dispatch(getproductfromcart());
        if(res.status === 200){
            return res.data
        }
    }   
)

export const decrementquntity = createAsyncThunk(
    "cart/decreasequantity",
    async (id , {dispatch}) => {
        console.log(id)
        const res = await axios.put("http://localhost:5000/api/cart/decreasequantity" , { ProductId: id } , { withCredentials: true })
        dispatch(getproductfromcart());
        if(res.status === 200){
           
            return res.data
        }
    }
)

export const removeproduct = createAsyncThunk(
    "cart/removeproduct",
    async (productId , {dispatch}) => {
        const res = await axios.put("http://localhost:5000/api/cart/removeproductfromcart" , { productId : productId } , { withCredentials: true })
        dispatch(getproductfromcart());
        if(res.status === 200){
            toast.success("Product removed from cart!", {
                className: "custom-toast",
                bodyClassName: "custom-toast-body"
              });
            return res.data
        }
    }
)

export const getproductfromcart = createAsyncThunk(
    "cart/getproductfromcart",
    async (code) => {
        const url = code ? `http://localhost:5000/api/cart/getcart?code=${code}` : "http://localhost:5000/api/cart/getcart";
        const res = await axios.get(url ,{ withCredentials: true })
        console.log(res.data.message)
        if(res.status === 200){
            return {
                cart: res.data,
                summary: res.data.summary,
                coupon : res.data.coupon,
                message : res.data.message
            };
        }
    }
)

// NEW: Remove coupon from cart
export const removeCouponFromCart = createAsyncThunk(
    "cart/removecoupon",
    async (_, {dispatch}) => {
        const res = await axios.put("http://localhost:5000/api/cart/removecoupon", {}, { withCredentials: true })
        if(res.status === 200){
            toast.success("Coupon removed successfully!", {
                className: "custom-toast",
                bodyClassName: "custom-toast-body"
            });
            dispatch(getproductfromcart());
            return res.data;
        }
    }
)

export const removecart = createAsyncThunk(
    "cart/removecart",
    async (_, {dispatch}) => {
        const res = await axios.delete("http://localhost:5000/api/cart/removeallcart", {}, { withCredentials: true })
        if(res.status === 200){
            dispatch(getproductfromcart());
            return res.data;
        }
    }
)

const cartslice = createSlice({
    name: "cart",
    initialState: {
      loading: false,
      isError: null,
      cart: [],
      summary: null,
      coupon: null,
    },
    reducers: {},
    extraReducers: (builder) => {
      builder
        .addCase(getproductfromcart.pending, (state) => {
          state.loading = true;
          state.isError = null;
        })
        .addCase(getproductfromcart.fulfilled, (state, action) => {
          state.loading = false;
          state.cart = action.payload.cart;
          state.summary = action.payload.summary;
          state.coupon = action.payload.coupon;
        })
        .addCase(getproductfromcart.rejected, (state, action) => {
          state.loading = false;
          state.isError = action.error.message;
        })
        .addCase(removeCouponFromCart.pending, (state) => {
          state.loading = true;
        })
        .addCase(removeCouponFromCart.fulfilled, (state, action) => {
          state.loading = false;
          state.coupon = null;
        })
        .addCase(removeCouponFromCart.rejected, (state, action) => {
          state.loading = false;
          state.isError = action.error.message;
        });
    },
});

export default cartslice.reducer;