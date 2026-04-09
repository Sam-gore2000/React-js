import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import './Store.jsx'
// import { Provider } from 'react-redux'
// import { store } from '../../../redux/src/Store.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>

    <App />
 
  </StrictMode>,
)
