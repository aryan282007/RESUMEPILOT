import { createBrowserRouter } from 'react-router'
import Login from './features/auth/pages/Login.jsx'
import Register from './features/auth/pages/register.jsx'
import Protected from './features/auth/component/protected.jsx'

export const router = createBrowserRouter([
  {
    path : '/Login',
    element: <Login />
  },
  {
    path : '/register',
    element: <Register />
  },
   {
    path : '/',
    element: <Protected>
      <h1>HOME  PAGE  BBE</h1>
    </Protected>
  }
]);