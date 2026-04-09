import React from 'react'
import { useRef } from 'react'

function UseRef() {
    const fname=useRef(null)
    const email=useRef(null)
    const phone=useRef(null)

    const handelForm=(e)=>{
        e.preventDefault();
        console.log(fname.current.value +' '+ email.current.value)

    }
  return (
    <div>
      <form action="" onSubmit={handelForm}>
        <input type="text" placeholder='Enter Your Name' ref={fname} /><br/>
        <input type="text" placeholder='Enter Your Email' ref={email} /><br/>
        <input type="text" placeholder='Enter Your Phone' ref={phone} /><br/>
        <button>Submit</button>

      </form>
    </div>
  )
}

export default UseRef

 