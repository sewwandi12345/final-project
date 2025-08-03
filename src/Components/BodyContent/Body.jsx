import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import card1 from "../../assets/card1.jpg";
import card2 from "../../assets/card2.jpg";
import card3 from "../../assets/card3.jpg";
import card4 from "../../assets/card4.jpg";
import sideImage from "../../assets/myimage.jpg";
import './Body.css';

import { push, ref } from "firebase/database";
import { database } from "../../firebase"; // Adjust path if needed

function Card({ image, title, description, linkTo }) {
  return (
    <Link to={linkTo} className="card-link-wrapper">
      <div className="card">
        <img src={image} alt={title} className="card-img" />
        <h3>{title}</h3>
        <p>{description}</p>
        <span className="learn-more">Learn More</span>
      </div>
    </Link>
  );
}

function PackageCard({ name, price, features, onBuy, showStripe }) {
  return (
    <div className="package-card">
      <h3>{name} Package</h3>
      <p className="package-price">LKR {price.toLocaleString()}</p>
      <ul>
        {features.map((f, i) => (
          <li key={i}>{f}</li>
        ))}
      </ul>
      {showStripe ? (
        <>
          <div id="stripe-buy-btn-container" style={{ marginBottom: 8 }}></div>
          <button className="buy-button" onClick={() => onBuy(name)}>
            Buy Now
          </button>
        </>
      ) : (
        <button className="buy-button" onClick={() => onBuy(name)}>
          Buy Now
        </button>
      )}
    </div>
  );
}

export default function Body() {
  const navigate = useNavigate();
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");

  const packages = {
    Silver: {
      price: 5000,
      features: ["1 Day Tour", "Transport Included", "Guide Support"],
    },
    Gold: {
      price: 10000,
      features: ["2 Day Tour", "Luxury Transport", "Meals & Guide"],
    },
    Platinum: {
      price: 20000,
      features: ["3 Day VIP Tour", "Hotel + Transport", "All Inclusive"],
    },
  };

  const handleBuy = (packageName) => {
    console.log("Selected:", packageName);
    setSelectedPackage(packageName);
  };

  const closeForm = () => {
    setSelectedPackage(null);
    setUserName("");
    setUserEmail("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = {
      name: userName,
      email: userEmail,
      package: selectedPackage,
      price: packages[selectedPackage].price,
      timestamp: new Date().toISOString(),
    };

    try {
      await push(ref(database, "payments"), data);
      alert("Payment submitted successfully!");
      closeForm();
    } catch (error) {
      alert("Error saving payment: " + error.message);
    }
  };

  React.useEffect(() => {
    // Only add Stripe script once
    if (document.getElementById('stripe-buy-btn-script')) return;
    const script = document.createElement('script');
    script.id = 'stripe-buy-btn-script';
    script.src = 'https://js.stripe.com/v3/buy-button.js';
    script.async = true;
    document.body.appendChild(script);
  }, []);

  React.useEffect(() => {
    // Render Stripe buy button only for Silver package
    if (selectedPackage === null && document.getElementById('stripe-buy-btn-container')) {
      document.getElementById('stripe-buy-btn-container').innerHTML = '';
    }
    if (selectedPackage === null) return;
    if (selectedPackage === 'Silver' && window.StripeBuyButton) {
      window.StripeBuyButton.mount({
        buyButtonId: 'buy_btn_1RrwXoPQUGpYu4KLaetpULQl',
        publishableKey: 'pk_test_51RrkzdPQUGpYu4KL0oSysBZ1Y7veRoJlpxaXCeb7ps5gN7fziCfjHbMQg6iSbnkenul6ZqSw5RUclWt7PcJtLuhg00VrkClTXr',
        container: '#stripe-buy-btn-container',
      });
    }
  }, [selectedPackage]);

  return (
    <div className="body-container">
      {/* Header */}
      <div className="styled-header-area">
        <div className="styled-header-overlay"></div>
        <div className="styled-header-content">
          <h1 className="animated-title">Welcome to Dumbara</h1>
          <p className="animated-description">
            Discover the hidden beauty, history, and spirit of our village.
          </p>
        </div>
      </div>

      {/* Section with Image */}
      <div className="modern-section">
        <div className="modern-content">
          <h2 className="modern-title">From Us to You</h2>
          <p className="modern-description">
            Experience the warmth, culture, and charm of Dumbara. Let your journey begin with a story worth sharing.
          </p>
          <button className="modern-button" onClick={() => navigate("/event")}>
            Learn More
          </button>
        </div>
        <div className="modern-image-wrapper">
          <img src={sideImage} alt="Dumbara" className="modern-image" />
        </div>
      </div>

      {/* Travel Packages */}
      <div className="package-section">
        <h2 className="package-heading">Travel Packages</h2>
        <div className="package-grid">
          {Object.entries(packages).map(([name, info], idx) => (
            <PackageCard
              key={name}
              name={name}
              price={info.price}
              features={info.features}
              onBuy={handleBuy}
              showStripe={idx === 0} // Only first package gets Stripe button
            />
          ))}
        </div>
      </div>

      {/* Gallery Section */}
      <div className="gallery-container">
        <Card
          image={card1}
          title="Travel Guiding"
          description="Very friendly and comfortable service."
          linkTo="/guiders"
        />
        <Card
          image={card2}
          title="Transportation"
          description="Friendly, safe, good service."
          linkTo="/transportation"
        />
        <Card
          image={card3}
          title="Place Details"
          description="Explore the royal heritage of ancient palaces."
          linkTo="/places-details"
        />
        <Card
          image={card4}
          title="Hotel and Resort"
          description="Comfortable stay with scenic views."
          linkTo="/hotel-resort"
        />
      </div>

      {/* Inline Payment Form */}
      {selectedPackage && (
        <div className="payment-form-container">
          <form className="payment-form" onSubmit={handleSubmit}>
            <button className="close-button" onClick={closeForm} type="button">
              ×
            </button>
            <h2>{selectedPackage} Package</h2>
            <p>Total: LKR {packages[selectedPackage].price.toLocaleString()}</p>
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
            <button type="submit">Confirm Payment</button>
          </form>
        </div>
      )}
    </div>
  );
}
