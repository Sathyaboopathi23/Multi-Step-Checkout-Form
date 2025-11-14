import React from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import CheckoutLayout from './components/CheckoutLayout'
import ShippingForm from './components/ShippingForm'
import PaymentForm from './components/PaymentForm'
import ReviewPage from './components/ReviewPage'

const App = () => {
  return (
    <BrowserRouter>
         <Routes>
                <Route path='/' element={<Navigate to="checkout" replace/>}/>
                <Route path='/checkout' element={<CheckoutLayout />}>
                    <Route index element={<Navigate to="shipping" replace />}/>
                    <Route path="shipping" element={<ShippingForm />}/>
                    <Route path="payment" element={<PaymentForm />}/>
                    <Route path="review" element={<ReviewPage />}/>
                </Route>
         </Routes>
    </BrowserRouter>
  )
}

export default App