import React, { useState } from 'react'

function Short() {
    let [res,setRes]=useState(true)
  return (
    <div>
        <p>{res?"You Are LogOut":"You Are LogIn"}</p>
      <div className="btn">
        <button onClick={()=>setRes(!res)}>{res?"LogIn":"LogOut"}</button>
      </div>
    </div>
  )
}

export default Short
