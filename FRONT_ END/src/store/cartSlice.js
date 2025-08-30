import { createSlice } from "@reduxjs/toolkit";

let datafromweb = JSON.parse(localStorage.getItem("cart"))
const cartSlice = createSlice( {
    name : "cart",
    initialState : datafromweb,
    reducers : {
        addItem(state,action){
            state.push(action.payload)
            // console.log(action.payload);
            localStorage.setItem( "cart", JSON.stringify( [...state]) )
            
        },
        removeItem(state,action ){
            let Itemid = action.payload
            let newProducts = state.filter( cartProduct => cartProduct.id !== Itemid )
            localStorage.setItem( "cart", JSON.stringify( [...newProducts]) )
            return newProducts
        }
    }
} )

export default cartSlice.reducer

export let {addItem,removeItem} = cartSlice.actions