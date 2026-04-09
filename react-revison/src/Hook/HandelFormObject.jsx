import React, { useState } from 'react'

function HandelFormObject() {
    const [data, setData] = useState({
        name: '',
        email: '',
        phone: ''
    });

    const [all, setAll] = useState([]);

    const handelEvent = (e) => {
        const { name, value } = e.target;
        setData(prev => ({ ...prev, [name]: value }));
    }

    const handelForm = (e) => {
        e.preventDefault();

        setAll(prev => [...prev, data]);

        // Clear form fields
        setData({
            name: '',
            email: '',
            phone: ''
        });
    }

    return (
        <div>
            <form onSubmit={handelForm}>
                <input 
                    type="text"
                    name="name"
                    value={data.name}
                    onChange={handelEvent}
                    placeholder="Enter Your Name"
                /><br />

                <input 
                    type="email"
                    name="email"
                    value={data.email}
                    onChange={handelEvent}
                    placeholder="Enter Your Email"
                /><br />

                <input 
                    type="number"
                    name="phone"
                    value={data.phone}
                    onChange={handelEvent}
                    placeholder="Enter Your Number"
                /><br />

                <button type="submit">Submit</button>
            </form>

            <h3>All Submissions:</h3>

            <table border="1" cellPadding="8">
                <thead>
                    <tr>
                        <th>No</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                    </tr>
                </thead>

                <tbody>
                    {all.map((value, index) => (
                        <tr key={index}>
                            <td>{index + 1}</td>
                            <td>{value.name}</td>
                            <td>{value.email}</td>
                            <td>{value.phone}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

        </div>
    )
}

export default HandelFormObject
