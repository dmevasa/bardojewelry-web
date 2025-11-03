import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const createnewsletter = createAsyncThunk(
    "coupen/get",
    async (data) => {
        console.log(data)
        const res = await axios.post("http://localhost:5000/api/newsletter/create" , {email: data})
        if(res.status === 200){
            return res.data
        }
    }
)