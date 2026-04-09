import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import './App.css'

import About from "./Pages/About";
import Footer from "./Pages/Footer";
import Applayout from "./Pages/Applayout";
import Contact from "./Pages/Contact";
import Watch from "./Pages/Watch";
import Home from "./Pages/Home";
import { BioProvider } from "./Pages/ContextAPI/Context_data";

function App() {
  const router=createBrowserRouter([
    {
      path:"/",
      element:<Applayout/>,
      children:[
        {
          path:'/about',
          element:<About/>
        },
        {
          path:'/',
          element:<Home/>
        },
        {
             path:'/contact',
          element:<Contact/>
        },
         {
             path:'/watch',
          element:<Watch/>
        }
      ]
    },
 
    
  ])
 

  return (
    <>

      <RouterProvider router={router}></RouterProvider>

    </>
  )
}

export default App
