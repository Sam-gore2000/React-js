import React, { useReducer } from 'react'

function UseReducerPractice() {
    // const InitialValue={
    //     count:1
    // }
const reducerFn=(state,action)=>{

    if(action.type==="Increment"){
    //    return {count:state.count+1}
       return state+1;
    }
    else if(action.type==="Decrement"){
      return state-1
    }

}
// let initial=0

    const [state,dispatch]=useReducer(reducerFn,0);
  return (
    <div>
      <h1>Count:{state}</h1>
      <button onClick={()=>dispatch({type:"Increment"})}>Increment</button>
      <button onClick={()=>dispatch({type:"Decrement"})}>Decrement</button>

    </div>
  )
}

export default UseReducerPractice
