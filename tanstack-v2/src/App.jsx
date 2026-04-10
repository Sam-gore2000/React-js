import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import React from 'react'
import User from './Tanstack/User'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import SingleData from './SingleData'

function App() {
  const client= new QueryClient()
  const router=createBrowserRouter([
    {
      path:'/',
      element:<User/>
    },
    {
      path:'/:id',
      element:<SingleData/>
    }
  ])
  return (
    
    <div>
      <QueryClientProvider client={client}>
<RouterProvider router={router}></RouterProvider>
      </QueryClientProvider>
    </div>
  )
}

export default App
