import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import './index.css'
import 'leaflet/dist/leaflet.css';

import App from './App.jsx'
import { RouterProvider } from "react-router-dom"
import { router } from './router/Router.jsx'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import ContextProvider from './context/ContextProvider.jsx'
import { ToastContainer } from 'react-toastify'


const queryClient = new QueryClient();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ContextProvider>
        <RouterProvider router={router}></RouterProvider>
        {/* <ToastContainer></ToastContainer> */}
      </ContextProvider>
    </QueryClientProvider>
  </StrictMode>,
)
