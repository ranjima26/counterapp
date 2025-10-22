import { createSlice } from "@reduxjs/toolkit";

 const counterSlice = createSlice({
    name: "counter",
    initialState:{
        count :0
    },
    reducers:{
        increment :(state)=>{
            state.count += 1
        },
        decrement :(state)=>{
            state.count -= 1
        },
        reset:(state)=>{
            //state.count =0 for one state we can use this but its not proper way
            return {...state, count :0}//more than one state use this
        },
        incrementByAmount : (state,actionByCounter)=>{
            state.count += actionByCounter.payload
        }
    }
 })

 export const {increment,decrement,reset,incrementByAmount} = counterSlice.actions//using in component
 export default counterSlice.reducer//for using in store