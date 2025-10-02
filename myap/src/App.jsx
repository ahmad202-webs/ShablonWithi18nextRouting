import React from 'react'
import Layout from './pages/layout'
import Home from './pages/home'
import About from './pages/about'
import Contact from './pages/contact'
import Info from './pages/info'
import Shop from './pages/shop'
import Shopsw from './pages/shopsw'
import Dastavka from './pages/dastavka'
import Oplata from './pages/oplata'
import Pastav from './pages/pastav'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import path from 'path'

const App = () => {

  let router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element:<Home/>
        },
        {
          path: "/about",
          element:<About/>
        },
        {
          path: "/contact",
          element:<Contact/>
        },
        {
          path: "/info/:id",
          element:<Info/>
        },
        {
          path: "/shop",
          element:<Shop/>
        },
        {
          path: "/shopsw",
          element:<Shopsw/>
        },
        {
          path: "/dastavka",
          element:<Dastavka/>
        },
        {
          path: "/oplata",
          element:<Oplata/>
        },
        {
          path: "/pastav",
          element:<Pastav/>
        }
      ]
    }
  ])

  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default App
