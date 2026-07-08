import { createBrowserRouter } from 'react-router'
import Login from './features/auth/pages/Login.jsx'
import Register from './features/auth/pages/register.jsx'

export const router = createBrowserRouter([
  {
    path : '/Login',
    element: <Login />
  },
  {
    path : '/register',
    element: <Register />
  }
]);