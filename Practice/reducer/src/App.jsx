import { useState } from 'react'

import './App.css'
import Test from './Test'
import Form from './Form'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <Test/> */}
      <Form/>
    </>
  )
}

export default App
