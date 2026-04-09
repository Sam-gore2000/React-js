import React from 'react'
import { GetSingleData } from './ApiData'
import { useQuery } from '@tanstack/react-query'
import { NavLink, useParams } from 'react-router-dom'    

function SingleData() {
    const {id}=useParams()
    const {data}=useQuery({
        queryKey:["post",id],
        queryFn:()=>GetSingleData(id)
    })
    const box={
        width:"50%",
        margin:"20px auto",
        padding:"20px",
        border:"1px solid black",
        borderRadius:"5px"
    }
  return (
    <div style={box}>
      {data && (
        <div >
            <h1>{data.id}</h1>
          <h1>{data.title}</h1> 
          <p>{data.body}</p>
        </div>
      )}
      
      <NavLink to="/newdata">GO Back</NavLink>
    </div>
  )
}

export default SingleData
