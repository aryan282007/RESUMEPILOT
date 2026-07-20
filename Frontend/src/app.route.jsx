import { createBrowserRouter } from 'react-router-dom';
import Login from './features/auth/pages/Login.jsx';
import Register from './features/auth/pages/register.jsx';
import Protected from './features/auth/component/protected.jsx';
import Home from './features/interview/pages/home.jsx';
import Interview from './features/interview/pages/interview.jsx';

const RouterError = () => (
  <div style={{ padding: '2rem', textAlign: 'center' }}>
    <h2>Something went wrong</h2>
    <p>Please refresh the page and try again.</p>
  </div>
);

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <Login />,
    errorElement: <RouterError />,
  },
  {
    path: '/register',
    element: <Register />,
    errorElement: <RouterError />,
  },
  {
    path: '/',
    element: (
      <Protected>
        <Home />
      </Protected>
    ),
    errorElement: <RouterError />,
  },
  {
    path: '/interview',
    element: (
      <Protected>
        <Interview />
      </Protected>
    ),
    errorElement: <RouterError />,
  },
  {
    path: '/interview/:interviewId',
    element: (
      <Protected>
        <Interview />
      </Protected>
    ),
    errorElement: <RouterError />,
  },
]);