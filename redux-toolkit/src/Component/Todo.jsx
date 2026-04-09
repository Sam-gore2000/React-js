import React from 'react'
import { useSelector,useDispatch } from 'react-redux'
import { removeTodo } from '../features/todo/todoSlice'
function Todo() {
  const dispatch=useDispatch()
  const todos=useSelector(state=>state.todos)
  return (
    <div>
     <ul>
      {
        todos.map((todo)=>(
          <li key={todo.id}>{todo.text} <button onClick={()=>dispatch(removeTodo(todo.id))}>X</button></li>
        ))
      }
     </ul>
    </div>
  )
}

export default Todo
