import React from 'react'
import './Main.css'

function Footer() {
  return (
    <div className='footer container-fluid'>
      <div className="container">
    <div className="row">
      <div className="col-3">
        <h2><b>SAMwORLD</b></h2>
      </div>
      <div className="col-3">
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Country</li>
          <li>Contact</li>

        </ul>
      </div>
      <div className="col-3">
        <ul>
          <li>Privacy</li>
          <li>Careere</li>
          <li>F&Q</li>
          <li>Help</li>

        </ul>
      </div>
      <div className="col-3">
        <p><span>Address:</span> Pune, Maharastra</p>
        <p><span>Email:</span>Test@lionreach.com</p>
        <p><span>Contact:</span>8987878787</p>

      </div>

    </div>
    <div className='bottom-footer'><p>Copyright@ 2025 Powered By Sam Gore</p></div>
    </div>
    </div>
  )
}

export default Footer
