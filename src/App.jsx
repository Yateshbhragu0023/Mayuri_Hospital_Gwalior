import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import WebsiteLayout from './website/WebsiteLayout'
import Home from './website/pages/Home'
import About from './website/pages/About'
import Service from './website/pages/Service'
import Contact from './website/pages/Contact'
import Gallery from './website/pages/Gallery'


export default function App() {

  const routes = createBrowserRouter(
    [
      {
        path: "/",
        element: <WebsiteLayout />,
        children: [
          {
            path: "",
            element: <Home />
          },
          {
            path: "/about",
            element: <About />
          },
          {
            path: "/service",
            element: <Service />
          },
          {
            path: "/contact",
            element: <Contact />
          },
          {
            path: "/gallery",
            element: <Gallery />
          }
        ]
      }
    ]
  )

  return (
    <>
        <RouterProvider router={routes} />
    </>
  )
}
