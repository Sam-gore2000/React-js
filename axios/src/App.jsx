import React, { useEffect, useState } from 'react'
import { deleteData, getData } from './Axios'
import './App.css'

function App() {
  const [data,setData]=useState([])
const userData=async()=>{
try {
  let res=await getData()
  setData(res.data)
  console.log(res.data)
} catch (error) {
  console.error(error)
}
}

const handelDelete =async(id)=>{
  await deleteData(id)
  const newData=data.filter((curr)=>{
   return curr.id!==id
  })
  setData(newData)
}

useEffect(()=>{
  userData()
},[])

  return (
    <div>
   <ul className='item'>
    {data.map((item) => (
      <li key={item.id}>{item.body} <button onClick={()=>handelDelete(item.id)}>DEL</button></li> 
    ))}
  </ul>
    </div>
  )
}



export default App
