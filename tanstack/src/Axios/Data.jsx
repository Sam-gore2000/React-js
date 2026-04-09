import axios from "axios";


const url=axios.create({
  baseURL:"https://jsonplaceholder.typicode.com/"
})

export const getData=async()=>{
  return await url.get("/posts")
}