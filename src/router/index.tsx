import { createBrowserRouter, Navigate } from 'react-router-dom';
import AppLayout from '../components/Layout';
import UserPage from '../pages/user';
import Roles from '../pages/roles';

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {
        path: '/',
        element: <Navigate to="/user" replace />
      },
      {
        path: '/user',
        element: <UserPage />
      },
      {
        path: '/roles',
        element: <Roles />
      }
    ]
  }
]);

export default router;