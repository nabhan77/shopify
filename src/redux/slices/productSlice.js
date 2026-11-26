import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchProduct= createAsyncThunk('products/fetchProducts',async()=>{
    const res= await axios.get('https://dummyjson.com/products')
    localStorage.setItem("products",JSON.stringify(res.data.products))
    return res.data.products
})

const productSlice=createSlice({
    name:'products',
    initialState:{
        loading:false,
        allProducts:[],
        dummyProducts:[],
        error:""
    },reducers:{
        searchProduct: (state, action) => {
            const searchValue = action.payload.toLowerCase().trim()

    state.allProducts = state.dummyProducts.filter(item =>
        item.title.toLowerCase().includes(searchValue) )
        }
    },
    extraReducers:(builder)=>{
        builder.addCase(fetchProduct.pending,(state,action)=>{
            state.loading=true
            state.allProducts=[]
            state.dummyProducts=[]
            state.error=""
        })
        builder.addCase(fetchProduct.fulfilled,(state,action)=>{
            state.loading=false
            state.allProducts=action.payload
            state.dummyProducts=action.payload
            state.error=""
        })
        builder.addCase(fetchProduct.rejected,(state,action)=>{
            state.loading=false
            state.allProducts=[]
            state.dummyProducts=[]
            state.error="API call failed"
        })
    }

})

export const {searchProduct}=productSlice.actions

export default productSlice.reducer