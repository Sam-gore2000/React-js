import React, { useState } from 'react'
import { Link } from 'react-router-dom'



function Navbar() {
    const[status,setStatus]=useState(true)

    const handelStatus=()=>{
        setStatus(!status)
        
    }
  return (
    <>
    <div className="main">
        <nav className='navbar'>

        <div className="logo">
            <h2>LION DON</h2>
        </div>
       <div className={status ? "nav-item" : "mobile-item"}>

            <ul>
                <li><Link to="/">HOME</Link></li>
            <li><Link to="/about">ABOUT</Link></li>
            <li><Link to="/services">SERVICES</Link></li>
            <li><Link to="/contact">CONTACT</Link></li>

             

            </ul>
          
        </div>
          <button className='btn' onClick={handelStatus}>Show</button>
    </nav>
    </div>
    </>
  )
}

export default Navbar
