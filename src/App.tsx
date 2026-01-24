import { RouterProvider } from 'react-router-dom'
import Router from './Router/Router'
import { Analytics } from '@vercel/analytics/react'


const app = () => {
   
  return (
    <>
      <RouterProvider router={Router}/>
      <Analytics />
    </>
  )

  
   
  
}

export default app