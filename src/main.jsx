import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import App from './App.jsx'
import Register from './pages/Register.jsx'
import Login from './pages/Login.jsx'
import Account from './pages/Account.jsx'
const router=createBrowserRouter([
  {
    path:"/",
    Component:App,
  },
  {
    path:"/register",
    Component:Register
  },
  {
    path:'/login',
    Component: Login
  },
  {
    path:'/account/:email',
    Component:Account
  }
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
