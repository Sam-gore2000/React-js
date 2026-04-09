import React from 'react'

function Loop({name,greetin}) {
     let age=[20,34,55,69,35,89]

  return (
    <div>
       <h4>Map Looping </h4>
    <ul>
      {age.map((value,index)=>{
        return(
          <li key={index}>{value}</li>
        )
      })}
    </ul>
    <h2>{name}</h2>
    {/* <h1>{greetin}</h1> */}
    </div>
  )
}

export default Loop
