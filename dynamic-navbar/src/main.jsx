import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BioProvider } from './Pages/ContextAPI/Context_data.jsx'
import Reducer from './Pages/Reducer.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
   
        {/* <App /> */}
        <Reducer/>
   
  </StrictMode>,
)
