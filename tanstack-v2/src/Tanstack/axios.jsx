import axios from 'axios'

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com/"
})

export const getData = async () => {
  const response = await api.get('/posts');
  return response.data; // ✅ IMPORTANT FIX
}
export const getIndivdual=async(id)=>{
  const res=await api.get(`/posts/${id}`)
  return res.data;
}