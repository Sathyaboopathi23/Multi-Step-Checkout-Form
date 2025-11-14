import React from 'react'
import { Outlet } from 'react-router-dom'

const CheckoutLayout = () => {
  return (
    <div style={{padding:"50px"}}>
        <h2>Multi Step CheckOut Process</h2>
        <div>
          <b>Step 1: </b>Shipping info <br />
          <b>Step 2: </b>Payment info <br />
          <b>Step 3: </b>Review 
        </div>
        <Outlet />
    </div>
  )
}

export default CheckoutLayout