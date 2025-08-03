import React, { useState } from "react";
import { push, ref } from "firebase/database";
import { database } from "../firebase"; // Adjust your firebase path
import "./Body.css";

export default function PaymentForm({ name, price, onClose }) {
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = {
      name: userName,
      email: userEmail,
      package: name,
      price,
      timestamp: new Date().toISOString(),
    };
    try {
      await push(ref(database, "payments"), data);
      alert("Payment recorded successfully!");
      onClose();
    } catch (err) {
      alert("Failed to record payment: " + err.message);
    }
  };

  return (
    <div className="payment-form-overlay">
      <div className="payment-form">
        <button
          className="close-button"
          onClick={onClose}
          type="button"
        >
          ×
        </button>
        <h2>{name} Package</h2>
        <p>Total: LKR {price.toLocaleString()}</p>
        <input
          type="text"
          placeholder="Your Full Name"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Your Email"
          value={userEmail}
          onChange={(e) => setUserEmail(e.target.value)}
          required
        />
        <button type="submit" onClick={handleSubmit}>
          Confirm Payment (Manual)
        </button>
      </div>
    </div>
  );
}
