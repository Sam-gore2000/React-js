import React, { use } from 'react'
import { getInfiniteData } from './Api'
import { useInfiniteQuery } from '@tanstack/react-query'

function Infinite() {
  const { data, isLoading, isError, fetchNextPage, isFetchingNextPage } = useInfiniteQuery({
    queryKey:["infinite"],
    queryFn:getInfiniteData,
    getNextPageParam:(lastPage,allPages)=>{
       
      if(allPages.length<lastPage.total_pages){
        return allPages.length+1
      }
      return undefined
    }
  })
    
  return (
    <>
    <div>
       <h2>Infinite Scroll</h2>

       {data?.pages.map((page,index)=>(
        <div key={index}>
          {page.map(user=>(
            <div  style={{border:"2px solid black",padding:"20px"}} key={user.id}>
              <h2>{user.login}</h2>
              <img src={user.avatar_url} alt={user.login} width={50} height={
                50
              } />
            </div>
          ))}<br/>  
        </div>
         ))}<br/>
    </div>
    </>
  )
}

export default Infinite
