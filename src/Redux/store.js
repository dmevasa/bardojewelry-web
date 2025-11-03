import { configureStore } from "@reduxjs/toolkit";
import authdata from '../Redux/Slice/Auth'
import carousal from '../Redux/Slice/carousel'
import category from '../Redux/Slice/Category'
import product from '../Redux/Slice/product'
import wishlist from '../Redux/Slice/wishlist'
import review from '../Redux/Slice/review'
import adressbook from '../Redux/Slice/adressbook'
import coupenget from '../Redux/Slice/coupen'
import coupengetbyid from '../Redux/Slice/coupen'
import cart from '../Redux/Slice/cart'
import order from '../Redux/Slice/order'
import testimonials from '../Redux/Slice/testimonials'
import profile from '../Redux/Slice/profile'
import contactusmessages from '../Redux/Slice/Contactus'

export const store = configureStore({
    reducer:{
        authdata : authdata,
        carousal : carousal,
        category : category,
        product : product,
        wishlist : wishlist,
        review : review,
        adressbook : adressbook,
        coupenget : coupenget,
        coupengetbyid : coupengetbyid,
        cart : cart,
        order : order,
        testimonials : testimonials,
        profile : profile,
        contactusmessages : contactusmessages
    }
})