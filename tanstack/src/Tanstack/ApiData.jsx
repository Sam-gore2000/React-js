import axios from "axios"
const api=axios.create({
    baseURL:"https://jsonplaceholder.typicode.com/"
})


export const GetData=async()=>{
    const res=await api.get("/posts?_page=0&_limit=6")
    return res.data
}

export const GetSingleData=async(id)=>{
    const res=await api.get(`/posts/${id}`)
    return res.data
}

export const GetDelete=async(id)=>{
    const res=await api.delete(`/posts/${id}`)
    return res.data
}