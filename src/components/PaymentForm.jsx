import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const PaymentForm = () => {
    const [card,setCard]=useState("")
    const navigate=useNavigate();
    const handleNext=()=>{
        if(card.trim()===""){
            alert("enter your card number")
            return
        }
        
        navigate("../review");
    }

    const handleBack=()=>{
        navigate("../shipping");
    }
  return (
    <div>
        <h3>Step 2: Payment Information</h3>
        <label>Card Number: </label>
        <input type="text" value={card} onChange={(e)=>setCard(e.target.value)}/> <br /><br />
        <button onClick={handleBack}>Back</button>
        <button onClick={handleNext}>Continue to Review</button>
    </div>
  )
}

export default PaymentForm