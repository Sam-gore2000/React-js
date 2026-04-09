import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTodo } from '../features/todo/todoSlice';

function AddTodo() {
  const [input,setInput]=useState("")
  const dispatch=useDispatch();

const handelTodo=(e)=>{
  e.preventDefault()
dispatch(addTodo(input))
setInput("")
}


  return (
    <div className='main'>
      <div className="form">
        <form action="" onSubmit={handelTodo}>
          <input type="text" name="" id="" placeholder='✍ Add Item' onChange={(e)=>setInput(e.target.value)}/>
          <input type="submit" value="Add"  />
        </form>
      </div>

   
    </div>
  )
}

export default AddTodo
