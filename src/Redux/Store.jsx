import { configureStore } from "@reduxjs/toolkit";
import CounterSliceReducer from './CounterSlice/CounterSlice'

const Store = configureStore({
    reducer : {
        counter : CounterSliceReducer,
    }
})

export default Store;