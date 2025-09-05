import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const getAllUsersThunk = createAsyncThunk('get all users',
    async () => {
        const { data } = await axios.get('https://jsonplaceholder.typicode.com/users');
        return data
    }
)
export const getUserByIdThunk = createAsyncThunk('get user by id',
    async (id:number) => {
        const {data}=await axios.get('https://jsonplaceholder.typicode.com/users/'+id+'/albums')
        return data
    }
)
export const getPhotoByIdThunk=createAsyncThunk('get photo by id',
    async(id:number)=>{
        const {data}=await axios.get('https://jsonplaceholder.typicode.com/photos?albums='+id)
        console.log(data);
 
        return data
   
    }
)