import React from 'react'
import { getData } from './axios'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { Link, NavLink } from 'react-router-dom';

function User() {

  const queryClient = useQueryClient();

  const { data, isError, isLoading } = useQuery({
    queryKey: ["post"],
    queryFn: getData, // ✅ pass function, don't call it
  });

  if (isLoading) {
    return <h2>Loading...</h2>;
  }

  if (isError) {
    return <h2>Error fetching data</h2>;
  }

  return (
    <div>
      <ul>
        {
          data?.map((item) => (
            <li key={item.id}>{item.body} <NavLink 
            to={`/${item.id}`} 
            style={{ textDecoration: "none", color: "black" }}
          >Show</NavLink></li> 
          ))
        }
      </ul>
    </div>
  )
}

export default User;