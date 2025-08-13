import React, { useState } from 'react'
import './OrderSuccess.css';
import { FaCheckCircle } from 'react-icons/fa';


const OrderSuccess = () => {
  
  return (
    <div className="success-container">
   <FaCheckCircle className="success-icon" />
    <h1 className="success-message">Order Successful</h1>
    <p className="success-details">Thank you for your purchase! Your order has been placed successfully.</p>
  </div>
);

}

export default OrderSuccess