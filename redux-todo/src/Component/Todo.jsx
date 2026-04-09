import React, { useState } from 'react'
import { addTodo, deleteTodo, removeAll } from '../Action'
import { useDispatch, useSelector } from "react-redux";


function Todo() {
  const [inputData, setInputData] = useState("");
  const dispatch = useDispatch();

  const list = useSelector((state) => state.todoReducer.list);

  const handelTodo = (e) => {
    e.preventDefault();

    if (!inputData.trim()) return;

    dispatch(addTodo(inputData));
    setInputData("");
  };

  return (
    <div className="main">
      <div className="child">
        <h2>Create ToDo List ✌</h2>

        <div className="form">
          <form onSubmit={handelTodo}>
            <input
              type="text"
              placeholder="✍ Add Item"
              value={inputData}
              onChange={(e) => setInputData(e.target.value)}
            />
            <input type="submit" value="Submit" />
          </form>
        </div>

        {list.map((ele) => (
          <div className="list" key={ele.id}>
            <h3>{ele.text}</h3>
            <button onClick={() => dispatch(deleteTodo(ele.id))}>
              Delete
            </button>
          </div>
        ))}

        <button onClick={() => dispatch(removeAll())}>
          Remove All
        </button>
      </div>
    </div>
  );
}

export default Todo;