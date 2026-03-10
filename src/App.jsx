import { useState } from 'react'
import './App.css'
import React from 'react'
import { ToastContainer } from 'react-toastify'
import CheckoutPage from './pages/CheckoutPage'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <CheckoutPage/>
    <ToastContainer/>
    </>
  )
}

export default App
