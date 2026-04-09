import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AddTodo from './Component/AddTodo'
import { Provider} from 'react-redux'
import Todo from './Component/Todo'
import { store } from './Component/Store.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>

     <Provider store={store}>
          <App />
    <AddTodo  />
    <Todo/>
   </Provider>
  </StrictMode>,
)
