import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const ShippingForm = () => {
    const[address,setAddress]=useState("");
    const navigate=useNavigate();

    const handleContinue=()=>{
        if(address.trim()===""){
            alert("Please enter your address")
            return
        }
        navigate("../payment")
    }
  return (
    <div>
        <h3>Step 1: Shipping Information</h3>
        <label>Address: </label>
        <input type="text" value={address} onChange={(e)=>setAddress(e.target.value)}/> <br /><br />
        <button onClick={handleContinue}>Continue to Payment</button>
    </div>
  )
}

export default ShippingForm