import React, { useEffect, useState } from 'react';
import { ref as dbRef, onValue } from 'firebase/database';
import { database } from '../../firebase';
import './Guiderspage.css';

import { FaPhoneAlt, FaMapMarkerAlt, FaUser, FaUserTie } from 'react-icons/fa';

const Guiderspage = () => {
  const [guiders, setGuiders] = useState([]);
  const [visibleContacts, setVisibleContacts] = useState({});

  useEffect(() => {
    const guidersRef = dbRef(database, 'Guiders');
    onValue(guidersRef, (snapshot) => {
      const data = snapshot.val();
      const list = data
        ? Object.keys(data).map((key) => ({ id: key, ...data[key] }))
        : [];
      setGuiders(list);
    });
  }, []);

  const toggleContact = (id) => {
    setVisibleContacts((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="guiders-page">
      <header className="guiders-header">
        <h1 className="guiders-title">🌍 Meet Our Professional Travel Guiders</h1>
        <p className="guiders-description">
          Discover Dumbara through the eyes of our experienced local travel guiders. 
          Each one brings deep knowledge of the area’s history, nature, and culture — ready to make your journey memorable. 
          From hidden waterfalls to ancient paths, they’re your trusted companions on every adventure.
        </p>
        <p className="guiders-count">Total Guiders: {guiders.length}</p>
      </header>

      <div className="guiders-grid">
        {guiders.length === 0 && <p>No guiders found.</p>}

        {guiders.map((g) => (
          <div className="guider-card" key={g.id}>
            <img
              className="guider-photo"
              src={g.Imageurl || 'https://via.placeholder.com/300x220?text=No+Image'}
              alt={g.Name || 'Guider'}
              onClick={() => toggleContact(g.id)}
            />

            <div className="guider-info">
              <h3><FaUserTie /> {g.Name || 'Unnamed'}</h3>
              <p><FaUser /> <strong>Age:</strong> {g.Age || 'N/A'}</p>
              <p><FaMapMarkerAlt /> <strong>Address:</strong> {g.Address || g['Address '] || 'N/A'}</p>
            </div>

            <div className="guider-actions">
              <button
                className="contact-button"
                onClick={() => toggleContact(g.id)}
              >
                {visibleContacts[g.id] ? 'Hide Contact' : 'Show Contact'}
              </button>

              {visibleContacts[g.id] && g.Contact && (
                <p className="contact-info">
                  <FaPhoneAlt style={{ marginRight: '6px' }} />
                  <a
                    href={`tel:${g.Contact}`}
                    className="contact-link"
                  >
                    {g.Contact}
                  </a>
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Guiderspage;
