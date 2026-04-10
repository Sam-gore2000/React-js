import React from 'react'
import { getIndivdual } from './Tanstack/axios'
import { useQuery } from '@tanstack/react-query'
import { useParams } from 'react-router-dom'

function SingleData() {
      const {id}=useParams()
    const {data}=useQuery({
        queryKey:["post",id],
        queryFn:()=>()=>getIndivdual(id)
    })

     const box={
        width:"50%",
        margin:"20px auto",
        padding:"20px",
        border:"1px solid black",
        borderRadius:"5px"
    }
  return (
    <div>
       <div style={box}>
      {data && (
        <div >
          <h2>Single Data</h2>
            <h1>{data.id}</h1>
          <h1>{data.title}</h1> 
          <p>{data.body}</p>
        </div>
      )}
      </div>
    </div>
  )
}

export default SingleData
