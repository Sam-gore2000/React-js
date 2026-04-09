import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Check from './Pages/Check.jsx'
import Short from './Pages/Short.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    {/* <Check/> */}
    {/* <Short/> */}
</StrictMode>,
)
