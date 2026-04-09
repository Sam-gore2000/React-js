import React, { useState, useEffect } from 'react'

function Registration() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [number, setNumber] = useState("")
  // const[user,setUser]=useState({
  //   name:"",
  //   email:"",
  //   number:""

  // })

 
  const [data, setData] = useState(() => {
    const oldData = JSON.parse(localStorage.getItem("Developer"))
    return oldData || []
  })

  const handleForm = (e) => {
    e.preventDefault()

    const newData = {
      Name: name,
      Email: email,
      Mobile: number  
    }

    setData((prev) => [...prev, newData])
    setName("")
    setEmail("")
    setNumber("")
  }

  // Save to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem("Developer", JSON.stringify(data))
  }, [data])

  return (
    <div>
      <div className="form">
        <p>
          {name && <>Name: <span>{user.name}</span> </>}
          {email && <>Email: <span>{user.email}</span> </>}
          {number && <>Contact: <span>{user.number}</span></>}
        </p>

        <form onSubmit={handleForm}>
          <input 
            type="text" 
            placeholder="First Name" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
          /><br/>
          <input 
            type="email" 
            placeholder="Email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
          /><br/>
          <input 
            type="number" 
            placeholder="Phone Number" 
            value={number} 
            onChange={(e) => setNumber(e.target.value)} 
          /><br/>
          <button type="submit">Submit</button>
        </form>
      </div>

      <table border="1" style={{ marginTop: "20px", width: "100%" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Mobile</th>
          </tr>
        </thead>
        <tbody>
          {data.map((value, index) => (
            <tr key={index}>
              <td>{value.Name}</td>
              <td>{value.Email}</td>
              <td>{value.Mobile}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Registration
