import { createSlice } from "@reduxjs/toolkit";

const searchSlice=createSlice({
    name:"search",
    initialState:[],
    reducers:{
        addSearch:(state,action)=>{
            return action.payload
        },
        clearSearch:(state,action)=>{
            return [];
        }
    }
})

export const {addSearch,clearSearch}=searchSlice.actions

export default searchSlice.reducer