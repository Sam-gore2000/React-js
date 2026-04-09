import React, { useEffect, useState } from 'react';
import { DeleteData, getNewData, UpdateData } from './Api';
import { useQuery,useMutation,useQueryClient } from '@tanstack/react-query';
import '../App.css'
import { NavLink } from 'react-router-dom';

function FetchRQ() {
const [page, setPage] = useState(1);

const getData = async (page) => {
  const res = await getNewData(page);
  return res.data;
};

const { data, isLoading, isError } = useQuery({
  queryKey: ["posts", page],
  queryFn: () => getData(page),
  keepPreviousData: true,
});

const queryClient = useQueryClient();
const Deletemutation=useMutation({
  mutationFn:(id)=>DeleteData(id),
  onSuccess:(data,id)=>{
    console.log("Deleted data",data)
    console.log("Deleted id",id)
    queryClient.setQueriesData(["posts",page],prevData=>{
      return prevData.filter(item=>item.id!==id)
    })
  }
})

// Update Mutation

const UpdateMutation=useMutation({
  mutationFn:(id)=>UpdateData(id),
  onSuccess:(data,id)=>{    
    console.log("Updated data",data)
   
    console.log("Updated id",id)
    queryClient.setQueriesData(["posts",page],prevData=>{
      return prevData.map(item=>{
        if(item.id===id){
          return {...item,...data}
        }
        else{
          return item
        }
      })  
    })  
  }
})

  if(isLoading) return <h2>Loading....</h2>
                   
  if(isError) return <h2>Something went wrong</h2>
  
  return (
    <div className='card-item'>
      

      {data && data.map((item) => (
        <div className='card' key={item.id}>
          <NavLink to={`/fetchrq/${item.id}`} style={{ textDecoration: 'none', color: 'black' }}>
            <h2>{item.id}</h2>
         
          <h3>{item.title}</h3>
          <p>{item.body}</p>
                </NavLink> 
                <button onClick={()=>Deletemutation.mutate(item.id)}>Delete</button>
                <button onClick={()=>UpdateMutation.mutate(item.id)}>Update</button>

              
        </div>
      
      ))}
      <br/>
          <div className="btn">
           <button onClick={()=>setPage((prev)=>prev-1)} disabled={page===1}>Prev</button>

          <h2 >{page}</h2>
          <button onClick={()=>setPage((prev)=>prev+1)}>Next</button>

        </div>
    </div>
  );
}

export default FetchRQ;
