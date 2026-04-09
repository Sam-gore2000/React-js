import React, { useEffect, useState } from 'react'

function UseEffect() {
    const [count,setCount]=useState(1)
   
useEffect(()=>{
 setInterval(() => {
        setCount((prev)=>prev+1)
    }, 1000);
},[])

  return (
    <div>
      <h1>{count}</h1>
    </div>
  )
}

export default UseEffect
