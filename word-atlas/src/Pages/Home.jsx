import React from 'react'
import { FaLongArrowAltRight } from "react-icons/fa";
import CountryData from './CountryData.json'
import './Main.css'
function Home() {
  const data=CountryData;
  return (
    <div>
      <div className="container-fluid banner">
        <div className="main">
            <h2>Explor The World ,<br/> One Country At A Time</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Non eius impedit excepturi rerum hic tempora itaque neque, similique aliquid doloremque illo perspiciatis modi totam tempore, quam quia maiores magnam autem.</p>
           <div style={{textAlign:'center'}}>
             <button className="btn btn-success">Explor More <FaLongArrowAltRight /></button>
           </div>
        </div>
       
      </div>
       <div className="body-section">
            <h2>Here are intresting Fact We Are Proude of</h2>
        </div>
        <div className="container about">
         <div className="row ">
  {data.map((value) => (
    <div className="col-3" key={value.id}>
      <h3>{value.name}</h3>
      <p><span className='description'>Capital:</span> {value.capital}</p>
      <p><span className='description'>Population:</span> {value.population}</p>
      <p><span className='description'>Interesting Fact:</span> {value.interestingFact}</p>
    </div>
  ))}
</div>
        </div>
    </div>
  )
}

export default Home
