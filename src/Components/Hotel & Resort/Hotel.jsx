import React, { useEffect, useState } from 'react';
import { ref, onValue } from 'firebase/database';
import { database } from '../../firebase';
import './Hotel.css';

const Hotel = () => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const hotelsRef = ref(database, 'Hotels');

    onValue(
      hotelsRef,
      (snapshot) => {
        const data = snapshot.val();

        if (data && Array.isArray(data)) {
          const cleaned = data
            .filter((item) => item !== null)
            .map((item) => ({
              Name: (item.Name || item[' Name'] || 'Unnamed Hotel').trim(),
              Address: item.Address || 'No address',
              Imageurl:
                item.Imageurl ||
                'https://via.placeholder.com/300x180.png?text=Hotel+Image',
            }));

          setHotels(cleaned);
        } else {
          setHotels([]);
        }

        setLoading(false);
      },
      (error) => {
        setError('Failed to load hotel data');
        setLoading(false);
      }
    );
  }, []);

  if (loading) return <div className="loading">Loading hotels...</div>;
  if (error) return <div className="error">{error}</div>;
  if (hotels.length === 0) return <div className="no-hotels">No hotels found.</div>;

  return (
    <div className="hotel-wrapper">
      <header className="hotel-header">
        <h1>Discover Your Perfect Stay</h1>
        <p>
          Explore a curated selection of luxurious hotels and resorts, offering comfort and style
          for your next getaway.
        </p>
      </header>

      <div className="hotel-container">
        {hotels.map((hotel, index) => (
          <div className="hotel-card" key={index}>
            <img src={hotel.Imageurl} alt={hotel.Name} className="hotel-image" />
            <div className="hotel-details">
              <h3>{hotel.Name}</h3>
              <p>{hotel.Address}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Hotel;
