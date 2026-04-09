import { useState } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import './App.css'
import Home from './Pages/Home'
import About from './Pages/About'
import AppLayout from './Pages/AppLayout'
import Error from './Pages/Error'
import { MovieData } from './Pages/MovieData'
import Contact, { FormData } from './Pages/Contact'
import Country from './Pages/Country'

function App() {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <AppLayout />,
      // errorElement:<Error/>,
      children: [
        {
          path: '/',
          element: <Home />
        },
        {
          path: 'about',
          element: <About />,
          loader:MovieData
        },
        {
          path:'/contact',
          element:<Contact/>,
          action:FormData,
        },
        {
          path:'/country',
          element:<Country/>
        }
      ]
    }
  ])

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
