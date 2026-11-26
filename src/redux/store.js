import { configureStore } from "@reduxjs/toolkit";
import productReducer from './slices/productSlice'
import WishlistReducer from "./slices/wishlistSlice";
import cartReducer from './slices/cartSlice'

const store=configureStore({
    reducer:{
        product:productReducer,
        wishlist:WishlistReducer,
        cart:cartReducer
    }
})
export default store