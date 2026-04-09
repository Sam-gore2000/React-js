import React, { useState } from 'react'
import './todo.css'

function ToDo() {
    const [list,setList]=useState("")
    const [item,setItem]=useState([])

    const handelToDo=(e)=>{
e.preventDefault()
if(!list) return;
setItem((prev)=>[...prev,list])
console.log(item)


setList("")
    }

    const handelDelete=(val)=>{
     setItem((prev) => prev.filter((item) => item !== val));
    }

  return (
    <div className='main'>
    <div className='todo'>
        <h1>ToDo List</h1>
       <div className="form">
         <form onSubmit={handelToDo} >
            <input type="text" name="" id="" placeholder='Enter ToDo Item' value={list} onChange={(e)=>setList(e.target.value)} />
            <button>Submit</button>
        </form>
       </div>
       <div className='list Item'>
<ul>
    {item.map((val,index)=>{
        return(
            <li key={index}>{val} <button onClick={()=>handelDelete(val)}>DEL</button></li>
        )
    })}
</ul>
       </div>
    </div>
    </div>
  )
}

export default ToDo
