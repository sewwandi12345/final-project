import React from "react";
import "./Body.css";

const STRIPE_PUBLISHABLE_KEY =
  "pk_test_51RrkzdPQUGpYu4KL0oSysBZ1Y7veRoJlpxaXCeb7ps5gN7fziCfjHbMQg6iSbnkenul6ZqSw5RUclWt7PcJtLuhg00VrkClTXr";

export default function PackageCard({
  name,
  price,
  features,
  buyButtonId,
  userEmail,
  onManualPay,
}) {
  const showStripe = Boolean(buyButtonId);

  return (
    <div className="package-card">
      <h3>{name} Package</h3>
      <p className="package-price">LKR {price.toLocaleString()}</p>
      <ul>
        {features.map((f, idx) => (
          <li key={idx}>{f}</li>
        ))}
      </ul>

      {showStripe ? (
        <stripe-buy-button
          buy-button-id={buyButtonId}
          publishable-key={STRIPE_PUBLISHABLE_KEY}
          client-reference-id={`pkg_${name.toLowerCase()}`}
          customer-email={userEmail || undefined}
        />
      ) : (
        <button
          className="buy-button"
          onClick={() => onManualPay(name)}
        >
          Buy Now
        </button>
      )}
    </div>
  );
}
