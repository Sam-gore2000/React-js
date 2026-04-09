import React, { useEffect, useRef, useState } from 'react'

function Form() {
  const [apidata,setApidata]=useState([])

// const fetchData=async()=>{
//   const res=await fetch('https://jsonplaceholder.typicode.com/posts');
//   const result=await res.json();
//   setApidata(result);
// }
// useEffect(()=>{
//   fetchData()
// },[])
const name=useRef("");

const handelSubmit=(e)=>{
e.preventDefault();
console.log(name.current.value);

fetch('https://jsonplaceholder.typicode.com/posts', {
  method: 'POST',
  body: JSON.stringify({
    title: name.current.value,
    body: 'bar',
    userId: 1,
  }),
  headers: {
    'Content-type': 'application/json; charset=UTF-8',
  },
})
  .then((response) => response.json())
  .then((json) => console.log(json));


}
  return (
   <div>
<form action="" onSubmit={handelSubmit} >
  <input type="text" name='name' ref={name} />
  <input type="submit" value="Submit" />
</form>
   </div>
  )
}

export default Form
