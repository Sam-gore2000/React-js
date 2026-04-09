import axios from "axios"




let api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com/"
})

export const getNewData = async (page) => {
  return api.get(`/posts?_page=${page}&_limit=6`);
};


export const getIndvidualData = async (id) => {
  const res = await api.get(`/posts/${id}`)
  return res.data
}

export const DeleteData = async (id) => {
  const res = await api.delete(`/posts/${id}`)
  return res.data
}

export const UpdateData = async (id, data) => {
  const res = await api.put(`/posts/${id}`, data)
  return res.data
}

// Infinite scrolling

export const getInfiniteData = async ({ pageParam = 1 }) => {
  const res = await api.get(`https://api.github.com/users?per_page=10&page=${pageParam}`);
  return res.data;
} 
