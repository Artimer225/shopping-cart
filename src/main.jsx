import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'
import './index.css'
import App from './App.jsx'
import Home from './components/Home.jsx'
import Layout from './components/Layout.jsx'
import Shop from './components/Shop.jsx'
import Cart from './components/Cart.jsx'
import ErrorPage from "./components/ErrorPage.jsx";

const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        errorElement: <ErrorPage/>,
        children: [
            { index: true, element: <Home />},
            { path: 'shop', element: <Shop />},
            { path: 'cart', element: <Cart />}
        ],
    }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
