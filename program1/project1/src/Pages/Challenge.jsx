import React, { useState } from 'react'
import './index.css'

function Challenge() {
  const [count, setCount] = useState(0)
  const [inputv, setInputv] = useState(0)

  const handleInc = () => {
    if (count >= 100) return
    // Convert inputv to number before adding
    setCount(prev => prev + Number(inputv) + 1)
  }

  const handleDec = () => {
    if(count<=0) return
    setCount(prev => prev - Number(inputv)-1)
  }
  const handleReset = () => setCount(0)

  return (
    <div>
      <h2>{count}</h2>

      <div>
        <input
          type="number"
          placeholder="Enter Number"
          value={inputv}
          onChange={(e) => setInputv(e.target.value)}
        />
      </div>

      <button onClick={handleInc}>Increment</button>
      <button onClick={handleDec}>Decrement</button>
      <button onClick={handleReset}>Reset</button>
    </div>
  )
}

export default Challenge
