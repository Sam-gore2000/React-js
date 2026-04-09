import React, { useState } from 'react'

function HandelForm() {
    const[name,setName]=useState('')
    const[email,setEmail]=useState('')
    const[phone,setPhone]=useState('')
    const [data,setData]=useState([])

   
const handelForm=(e)=>{
    e.preventDefault()
    console.log(name+" "+email+" "+phone);
    setData((prev)=>[...prev,{name,email,phone}])
    
}
    return (
        <div>
            {/* handel From With State  */}
            <p>{`Name: ${name} Email: ${email} phone: ${phone}`}</p>
            <form onSubmit={handelForm}>
                <input 
                    type="text" 
                    name="name" 
                    value={name} 
                 
                    placeholder='Enter Your Name' onChange={(e)=>{setName(e.target.value)}}
                /><br/>

                <input 
                    type="email" 
                    name="email" 
                    value={email} 
                    
                    placeholder='Enter Your Email' onChange={(e)=>setEmail(e.target.value)}
                /><br/>

                <input 
                    type="number" 
                    name="phone" 
                    value={phone}  
               
                    placeholder='Enter Your Number' onChange={(e)=>setPhone(e.target.value)}
                /><br/>

                <button>Submit</button>
            </form>

            <h3>All Submissions:</h3>
            <ul>
                {data.map((item, index) => (
                    <li key={index}>
                        {item.name} - {item.email} - {item.phone}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default HandelForm
