import React from 'react'

function Event() {
const handelRed=()=>{
    document.body.style.backgroundColor="red"
     document.body.style.color="white"
}
const handelYellow=()=>{
        document.body.style.backgroundColor="yellow"
     document.body.style.color="red"
       

}
const handelGreen=()=>{
        document.body.style.backgroundColor="green"
     document.body.style.color="white"

}
  return (
    <div>
      <h2>Event Handeling </h2>
      <button onClick={handelRed}>Red</button>
      <button onClick={handelYellow}>Yellow</button>
      <button onClick={handelGreen}>Green</button>
      <p >Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi, atque!</p>

    </div>
  )
}

export default Event
