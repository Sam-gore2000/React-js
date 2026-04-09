import React, { useState } from 'react'

function UseState() {
    const[task,setTask]=useState('')
    const [data,setData]=useState(()=>{
        const rowData = localStorage.getItem('ToDo');
        return rowData ? JSON.parse(rowData) : [];
    })
const handelSubmit=(e)=>{
    e.preventDefault()
    console.log(task);
    setData((prev)=>[...prev,task]);
    setTask("");
    
}
localStorage.setItem('ToDo',JSON.stringify(data))

  return (
    <div>
      <form action="" onSubmit={handelSubmit}>
        <input type="text" placeholder='Enter Your Data' value={task} onChange={(e)=>{setTask(e.target.value)}} />
        <button>Submit</button>

      </form>

      <ul>
        {data.map((value,index)=>{
           return(
             <li key={index}>{value}</li>
           )
        })}
      </ul>
    </div>
  )
}

export default UseState
