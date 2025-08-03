// src/Components/Transportation/Transportation.jsx
import React, { useEffect, useState } from 'react';
import { ref, onValue } from 'firebase/database';
import { database } from '../../firebase';
import bg from '../../assets/bg2.jpg';
import './Transportation.css';

const Transportation = () => {
  const [vehicles, setVehicles] = useState([]);

  useEffect(() => {
    const vehiclesRef = ref(database, 'Vehicles');
    const unsubscribe = onValue(vehiclesRef, (snapshot) => {
      const data = snapshot.val();
      const list = data
        ? Object.keys(data).map(key => ({ id: key, ...data[key] }))
        : [];
      setVehicles(list);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div
      className="page-container"
      style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '100vh',
      }}
    >
      <header className="intro">
        <h1>Easy & Professional Transportation</h1>
        <p>Discover our top-rated vehicles — sleek, reliable, and ready for any journey.</p>
      </header>

      <section className="vehicle-grid">
        {vehicles.map(v => (
          <div key={v.id} className="vehicle-card">
            <img
              src={v.Imageurl || 'https://via.placeholder.com/300x180?text=Vehicle'}
              alt={v.Name}
              className="vehicle-img"
            />
            <div className="vehicle-details">
              <h3>{v.Name}</h3>
              <p><strong>Color:</strong> {v.Color}</p>
              <p><strong>Type:</strong> {v.Type}</p>
              <p><strong>No.:</strong> {v.VehicleNumber || v['Vehicle Number']}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Transportation;
