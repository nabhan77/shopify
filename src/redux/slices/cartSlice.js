import { createSlice } from "@reduxjs/toolkit";

const cartSlice=createSlice({
    name:'cart',
    initialState:[],
    reducers:{
        addToCart:(state,action)=>{
           const existingProduct= state.find(item=>item.id==action.payload.id)
           if(existingProduct){
            existingProduct.quantity++
            existingProduct.totalprice=existingProduct.quantity*existingProduct.price
           }
           else{
            state.push({...action.payload,quantity:1,totalprice:action.payload.price})
           }
        },
        incrementQuantity:(state,action)=>{
            const existingProduct=state.find(item=>item.id==action.payload)
            existingProduct.quantity++
            existingProduct.totalprice=existingProduct.quantity*existingProduct.price
        },
        decrementQuantity:(state,action)=>{
            const existingProduct=state.find(item=>item.id==action.payload)
            existingProduct.quantity--
            existingProduct.totalprice=existingProduct.quantity*existingProduct.price
        },
        removeCartItem:(state,action)=>{
            return state.filter(item=>item.id!=action.payload)
        },
        emptyCart:(state,action)=>{
            return []
        }

    }
})

export const {addToCart,incrementQuantity,decrementQuantity,removeCartItem,emptyCart}= cartSlice.actions
export default cartSlice.reducer