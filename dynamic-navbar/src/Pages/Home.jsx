import React, { useContext } from 'react'
import { BioContext } from './ContextAPI/Context_data';

function Home() {
  const {name,age}=useContext(BioContext);
  return (
    <div>
      <h2>This is the Home Page</h2>
      <p>{name}</p>
      <h2>Age Is : {age}</h2>
    </div>
  )
}

export default Home
