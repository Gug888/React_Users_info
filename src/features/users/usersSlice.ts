import { createSlice } from "@reduxjs/toolkit"
import { RootState } from "../../app/store"
import { getAllUsersThunk, getPhotoByIdThunk, getUserByIdThunk } from "./usersApi"

export type User={
    id: number
    name:string
    username:string
    email:string
    address:{
        city:string
        street:string
    }
    phone:string
    company:{
        name:string
    }
}
export type Album={
    id:number
    userId:number
    title:string
}
export type Photo={
    albumId:number
    id:number
    title:string
    url:string
    thumbnailUrl:string
}
const initialState:{arrUser:User[],user:Photo[],arr:Album[]}={
    arrUser:[],
    arr:[],
    user:[]
}
const usersSlice=createSlice({
    name:'users',
    initialState,
    reducers:{},
  extraReducers:(builder)=>{
    builder.addCase(getAllUsersThunk.fulfilled,(state,action)=>{
        state.arrUser=action.payload
    }).addCase(getAllUsersThunk.rejected,()=>{
        console.log(console.warn)
    }).addCase(getUserByIdThunk.fulfilled,(state,action)=>{
        state.arr=action.payload
    }).addCase(getPhotoByIdThunk.fulfilled,(state,action)=>{
        state.user=action.payload
    })
  }  

})
export default usersSlice.reducer
export const selectUser=(state:RootState)=>state.users
