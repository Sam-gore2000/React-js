import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import ToDo from './Component/ToDo'
// import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
   <ToDo/>
    </>
  )
}

export default App
