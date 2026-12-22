import { createSlice } from "@reduxjs/toolkit";

const feedSlice=createSlice({
    name:"feed",
    initialState:null,
    reducers:{
        addFeed:(state,action)=>{
            return action.payload
        },
        clearFeed:(state,action)=>{
            const newFeed=state.filter((i)=>i._id != action.payload)
            return newFeed
        }
    }
})

export const {addFeed,clearFeed}=feedSlice.actions

export default feedSlice.reducer