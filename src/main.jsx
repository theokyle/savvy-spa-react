import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Home from './views/home.jsx'
import AboutMe from './views/aboutMe.jsx'
import Pizza from './views/pizza.jsx'
import Order from './views/order.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/aboutMe', element: <AboutMe /> },
      { path: '/pizza', element: <Pizza /> },
      { path: '/order', element: <Order /> },
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
