import React from 'react'
import {Form} from 'react-router-dom'

export const FormData=async({request})=>{
  try {
    let result=await request.formData()
    let data=Object.fromEntries(result)
    console.log(data)
    return null
  } catch (error) {
    console.log(error);
    
  }
}

function Contact() {
  return (
    <div className='container' style={{padding:'20px'}}>
      <h2>Contact Page</h2>
      <Form method='POST' action="/contact">
        <input type="text" name='name' placeholder='Enter Your Name' /><br/>
        <input type="email" name='email' placeholder='Enter Your Email' /><br/>
        <input type="phone" name='Phone' placeholder='Enter Your Phone' /><br/>
        <button>Submit</button>

      </Form>
    </div>
  )
}

export default Contact
