import React from 'react'
import Home from './Pages/Home'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import FetchRQ from './Pages/FetchRQ'
import{ createBrowserRouter, RouterProvider } from 'react-router-dom'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import Indvidual from './Pages/Indvidual'
import Fetchold from './Pages/Fetchold'
import Infinite from './Pages/Infinite'
import NewData from './Tanstack/NewData'
import SingleData from './Tanstack/SingleData'
import Reducer from './Tanstack/Reducer'
import NewData1 from './Axios/NewData'

function App() {
const router=createBrowserRouter([
  {
    path:'/',
    element:<Home/>
  },
  {
    path:'/fetchrq',
    element:<FetchRQ/>
  },
  {
    path:'/fetchrq/:id',
    element:<Indvidual/>
  },
  {
    path:'/fetchold',
    element:<Fetchold/>
  },
   {
    path:'/infinite',
    element:<Infinite/>
  },
   {
    path:'/newdata',
    element:<NewData/>
  },
  {
    path:'/newdata/:id',
    element:<SingleData/>
  },
  {
    path:'/reducer',
    element:<Reducer/>
  },
  {
    path:'newdata1',
    element:<NewData1/>
  }
])

const queryClient = new QueryClient();

  return (
   <>
   <QueryClientProvider client={queryClient}>
   <RouterProvider  router={router} />
   <ReactQueryDevtools initialIsOpen={false} />
   </QueryClientProvider>
   
   </>
    
  )
}

export default App
 