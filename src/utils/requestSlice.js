import { createSlice } from "@reduxjs/toolkit";

const requestSlice=createSlice({
    name:"request",
    initialState:null,
    reducers:{
        allRequest:(state,action)=>{
            return action.payload
        },
        clearAll:(state,action)=>{
            const newArr=state.filter((i)=>i._id != action.payload)
            return newArr
        }
    }
})

export const {allRequest,clearAll}=requestSlice.actions

export default requestSlice.reducer