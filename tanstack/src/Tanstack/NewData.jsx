import React from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { GetData, GetDelete } from './ApiData'
import { NavLink } from 'react-router-dom'

function NewData() {
  const queryClient = useQueryClient();

  // ✅ Fetch Data
  const { data, isLoading, isError } = useQuery({
    queryKey: ["posts"],
    queryFn: GetData,
    staleTime: 50000,
  });

  // ✅ Delete Mutation
  const deleteMutation = useMutation({
    mutationFn: GetDelete,

    // 🔥 Optimistic Update (instant UI update)
    onSuccess: (_, id) => {
      queryClient.setQueryData(["posts"], (oldData) =>
        oldData?.filter((item) => item.id !== id)
      );
    },
  });

  const handleDelete = (id) => {
    deleteMutation.mutate(id);
  };

  if (isLoading) return <h2>Loading...</h2>;
  if (isError) return <h2>Error fetching data</h2>;
   
  const box = {
    display: "grid",
    gridTemplateColumns: "repeat(3,1fr)",
    gap: "20px",
    padding: "20px",
  };

  const itemBox = {
    border: "1px solid black",
    padding: "10px",
    borderRadius: "5px",
    backgroundColor: "#f0f0f0",
  };

  return (
    <div style={box}>
      {data?.map((item) => (
        <div key={item.id} style={itemBox}>

          {/* ✅ Navigation only on content */}
          <NavLink 
            to={`/newdata/${item.id}`} 
            style={{ textDecoration: "none", color: "black" }}
          >
            <h3>{item.id}</h3>
            <h2>{item.title}</h2>
            <p>{item.body}</p>
          </NavLink>

          {/* ✅ Delete button separate */}
          <button 
            onClick={() => handleDelete(item.id)}
            disabled={deleteMutation.isLoading}
          >
            {deleteMutation.isLoading ? "Deleting..." : "Delete"}
          </button>
          
          
        </div>
      ))}
    </div>
  );
}

export default NewData;