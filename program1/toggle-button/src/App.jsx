import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [toggle,setToggle]=useState(true)

  const handelBackground=()=>{
        if(toggle){
          document.body.style.backgroundColor="#000"
          document.body.style.color="#fff"

        }
        else{
          document.body.style.backgroundColor="#fff"
          document.body.style.color="#000"


        }
        setToggle(!toggle)
  }


  return (
    <>
      <h1>Dark Light Mode Website</h1>
      <button className={`btn btn-${toggle?"secondary":"info"}`} onClick={handelBackground}>{toggle?"Dark Mode":"Light Mode"}</button>
    </>
  )
}

export default App
