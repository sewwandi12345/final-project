// StripePaymentForm.js
import React, { useState } from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";

export default function StripePaymentForm({ packageName, price, onCancel, onConfirm }) {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  
  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);

    const {error, paymentMethod} = await stripe.createPaymentMethod({
      type: "card",
      card: elements.getElement(CardElement),
    });

    if (error) {
      console.error(error);
      alert(error.message);
      setLoading(false);
      return;
    }

    // 1. Create a PaymentIntent on the server
    const res = await fetch("/api/create-payment-intent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        payment_method: paymentMethod.id,
        packageName,
        amount: parseInt(price.replace(/,/g, "")) * 100, // in cents
      }),
    });

    const { clientSecret, paymentIntentId } = await res.json();
    if (!clientSecret) {
      alert("Failed to create payment.");
      setLoading(false);
      return;
    }

    // 2. Confirm card payment
    const confirmRes = await stripe.confirmCardPayment(clientSecret);
    if (confirmRes.error) {
      console.error(confirmRes.error);
      alert(confirmRes.error.message);
      setLoading(false);
      return;
    }

    if (confirmRes.paymentIntent.status === "succeeded") {
      // 3. Notify the server to store the record
      await fetch("/api/store-payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          paymentIntentId: paymentIntentId,
          packageName,
          amount: price,
        }),
      });

      onConfirm();
    }

    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Buy {packageName} Package • LKR {price}</h2>
      <CardElement />
      <button type="submit" disabled={!stripe || loading}>
        {loading ? "Processing..." : `Pay LKR ${price}`}
      </button>
      <button type="button" onClick={onCancel}>Cancel</button>
    </form>
  );
}
