import { createSlice } from "@reduxjs/toolkit";

const connectionSlice=createSlice({
    name:"connection",
    initialState:null,
    reducers:{
        allConn:(state,action)=>{
            return action.payload
        },
        clearAllConn:(state,payload)=>{
            return null
        }
    }
})

export const {allConn,clearAllConn}=connectionSlice.actions

export default connectionSlice.reducer