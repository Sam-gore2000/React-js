import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { NavLink, useParams } from 'react-router-dom'
import { getIndvidualData } from './Api'

function Indvidual() {

  const { id } = useParams()



  const { data, isLoading, isError } = useQuery({
    queryKey: ['posts', id],
    queryFn: () => getIndvidualData(id),
  })
  
console.log(data);

  if (isLoading) return <h3>Loading...</h3>
  if (isError) return <h3>Error fetching data</h3>

  return (
    <div className='ind'>
      <h2>Post Data ID {id}</h2>
      <p>{data.title}</p>
      <p>{data.body}</p>
     <NavLink to='/fetchrq' style={{ textDecoration: 'none', color: 'black' }}>
        <button>Go Back</button>
     </NavLink>
    </div>
  )
}

export default Indvidual
