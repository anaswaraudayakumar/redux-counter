import { createSlice } from "@reduxjs/toolkit"

const countrSlice=createSlice({
    name:'counter',
    initialState :{
        count : 0
    },
    reducers : {
        //action 
        increment :(state, actionByComponent)=>{
            state.count++
        },
        decrement : (state, actionByComponent)=>{
            state.count--
        },
        reset : (state,actionByComponent)=>{
            return {...state,count:0}
        },
        incrementByAmount :(state,actionByComponent) =>{
            state.count += actionByComponent.payload
        }
    }
})

export const {increment,decrement,reset,incrementByAmount} =countrSlice.actions
export default countrSlice.reducer