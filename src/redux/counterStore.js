import {configureStore} from "@reduxjs/toolkit";
import counterSlice from "./slice/counterSlice"

const counterStore = configureStore({
    reducer:{
        counterReducer:counterSlice
    }
    //object or array we can use but object needed because there are multiple datas can be performed 
})
export default counterStore
