import React, { useState } from "react";

export default function PaymentForm({ name, price, onClose }) {
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would send data to your backend or Firebase
    setSuccess(true);
  };

  if (success) {
    return (
      <div className="payment-form-overlay">
        <div className="payment-form">
          <button className="close-button" onClick={onClose}>&times;</button>
          <h2>Thank you!</h2>
          <p>Your payment for {name} was received.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="payment-form-overlay">
      <form className="payment-form" onSubmit={handleSubmit}>
        <button className="close-button" onClick={onClose} type="button">×</button>
        <h2>{name} Package</h2>
        <p>Total: LKR {price.toLocaleString()}</p>
        <input
          type="text"
          placeholder="Your Full Name"
          value={userName}
          onChange={e => setUserName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Your Email"
          value={userEmail}
          onChange={e => setUserEmail(e.target.value)}
          required
        />
        <button type="submit">Confirm Payment</button>
      </form>
    </div>
  );
}
