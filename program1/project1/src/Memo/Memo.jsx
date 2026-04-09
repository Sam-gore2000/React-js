import React, { useState } from 'react'
import Count from './Count'

function Memo() {
    
const[count,setCount]=useState(0)

const handelCount=()=>{
    setCount(count+1)
}

  return (
    <div>
      <p>This is Counting Section</p>
      <p>{count}</p>
      <button onClick={handelCount}>Submit</button>

      <Count/>
    </div>
  )
}

export default Memo
