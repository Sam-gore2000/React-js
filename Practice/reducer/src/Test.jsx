import React from 'react'
import { useReducer } from 'react'

function Test() {
  const initialState = {
    count: 0
  }
  const reducerFn = (state, action) => {
    switch (action.type) {
      case "Incremant":
        return { count: state.count + 1 }
    }

  }

  const [state, dispatch] = useReducer(reducerFn, initialState);
  return (
    <div>
      <h2>{state.count}</h2>
      <button onClick={() => dispatch({ type: "Incremant" })}>ADD</button>
      </div>

  )
}

export default Test
