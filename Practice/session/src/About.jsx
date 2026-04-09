import React, { useContext } from 'react'
import { Biocontext } from './Store'

function About() {
  const {data}=useContext(Biocontext)
  return (
    <div>
      <h2>Here You can see Details</h2>
<div className="info">
  <h3>{data.name}</h3>
  <h3>{data.age}</h3>
  <h3>{data.contact}</h3>

</div>
    </div>
  )
}

export default About
