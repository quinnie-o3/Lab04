import React from 'react';
import ReactDOM from 'react-dom/client';
import {
  createBrowserRouter,
  RouterProvider,
} from 'react-router-dom';
import './index.css';

import RootLayout from './layouts/RootLayout';
import HomePage from './pages/HomePage';

import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import PostDetail from './pages/PostDetail';

import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './contexts/AuthContext';

import MouseTracker from './components/MouseTracker';
import UncontrolledLogin from './components/UncontrolledLogin';
import PostFetcher from './components/PostFetcher';
import ControlledSignup from './components/ControlledSignup';
import ThemeApp from './components/ThemeApp';
import PersistentCounter from './components/PersistentCounter';

const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <AuthProvider>
        <RootLayout />
      </AuthProvider>
    ),
    children: [

      {
        index: true,
        element: <HomePage />,
      },

      {
        path: 'login',
        element: <LoginPage />,
      },
      {
        element: <ProtectedRoute />,
        children: [
          {
            path: 'dashboard',
            element: <Dashboard />,
          },
          {
            path: 'dashboard/post/:postId',
            element: <PostDetail />,
          },
        ],
      },

      {
        path: 'mouse-tracker',
        element: <MouseTracker />,
      },
      {
        path: 'uncontrolled-login',
        element: <UncontrolledLogin />,
      },
      {
        path: 'post-fetcher',
        element: <PostFetcher />,
      },
      {
        path: 'controlled-signup',
        element: <ControlledSignup />,
      },
      {
        path: 'theme',
        element: <ThemeApp />,
      },
      {
        path: 'persistent-counter',
        element: <PersistentCounter />,
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
