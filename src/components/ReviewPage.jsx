import React from 'react'
import { useNavigate } from 'react-router-dom'

const ReviewPage = () => {
    const navigate=useNavigate();
    const handleBack=()=>{
        navigate("../payment")
    }

    const handleSubmit=()=>{
        alert("Order placed Successfully!")
    }
  return (
    <div>
        <h3>Step 3: Review</h3>
        <p>Check your information before place orders</p>
        <button onClick={handleBack}>Back</button>
        <button onClick={handleSubmit}>Confirm</button>
    </div>
  )
}

export default ReviewPage