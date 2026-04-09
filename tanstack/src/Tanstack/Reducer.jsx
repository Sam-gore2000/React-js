import React, {  useReducer, useState } from 'react'

function Reducer() {
  const [data,setData]=useState([ ])


// const initialState=0;
// const reducerFn=(state,action)=>{
// switch(action.type){
//   case "Increment":
//     return state+1;
//     case "Decrement":
//     return state-1;
//     default:
//     return state;
// }
// }


const initialState={
  fname:"",
  email:"",
  phone:""
}
const reducerFn = (state, action) => {
  switch (action.type) {
    case "fname":
    case "email":
    case "phone":
      return { ...state, [action.type]: action.payload };

    case "reset":
      return { fname: "", email: "", phone: "" };

    default:
      return state;
  }
};

const handelForm=(e)=>{
  e.preventDefault();
  console.log(state)
  setData([...data,state])
  console.log(data);

  dispatch({ type: "reset" });
  
}
const[state,dispatch]=useReducer(reducerFn,initialState)
  return (
    <div>
      {/* <h2>{state}</h2>
      <button onClick={()=>dispatch({type:"Increment"})}>Increment</button>
      <button onClick={()=>dispatch({type:"Decrement"})}>Increment</button> */}


<div className="form">
  <form action="" onSubmit={handelForm}>
    <input type="text" name='fname' value={state.fname} placeholder='Enter Your Name' onChange={(e)=>{dispatch({type:"fname",payload:e.target.value})}}/><br/>
    <input type="text" name='email' value={state.email} placeholder='email' onChange={(e)=>{dispatch({type:"email",payload:e.target.value})}}/><br/>
    <input type="text" name='phone' value={state.phone} placeholder='Enter Your Mobile'  onChange={(e)=>{dispatch({type:"phone",payload:e.target.value})}}/><br/>
    <input type="submit" value="Submit"/>

  </form>
</div>
    </div>
  )
}

export default Reducer
