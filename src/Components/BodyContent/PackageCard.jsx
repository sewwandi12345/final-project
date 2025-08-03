import React from "react";

export default function PackageCard({ name, price, features, buyButtonId, userEmail, onManualPay, onBuyClick }) {
  // Handler for Buy Button click
  const handleBuyClick = () => {
    if (onBuyClick) {
      onBuyClick(name);
    }
    // Stripe Buy Button logic (assume mounting elsewhere or via script)
  };

  return (
    <div className="package-card">
      <h3>{name} Package</h3>
      <p className="package-price">${(price / 100).toFixed(2)}</p>
      <ul className="package-features">
        {features.map((feature, idx) => (
          <li key={idx}>{feature}</li>
        ))}
      </ul>
      {/* Stripe Buy Button (replace with actual Stripe integration as needed) */}
      <button className="buy-btn" onClick={handleBuyClick}>
        Buy with Stripe
      </button>
      <button className="manual-pay-btn" onClick={() => onManualPay(name)}>
        Pay Manually
      </button>
    </div>
  );
}
