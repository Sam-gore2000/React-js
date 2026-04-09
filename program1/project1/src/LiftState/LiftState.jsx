import React, { useState } from 'react'

function LiftState() {
    const [count,setCount]=useState(0)
  return (
    <div>
        <h2>This is Lift State</h2>
      <Child1 count={count}  />
      <Child2 count={count} setCount={setCount} />
  

    </div>
  )
}

export default LiftState

export const Child1=(props)=>{
    return(
        <div>{props.count}</div>
    )
}
export const Child2=({count,setCount})=>{
    return(
        <>
        <div>{count}</div>
        <button onClick={()=>setCount(count+1)}>INC</button>
        <button onClick={()=>setCount(count-1)}>DEC</button>

        </>
    )
}
// export const Child3=(props)=>{
//     return(
//         <div>{props.count}</div>

//     )
// }