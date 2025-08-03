import React, { useEffect, useState } from 'react';
import { ref, onValue } from 'firebase/database';
import { database } from '../../firebase'; // Adjust path if needed
import './Details.css';

const Details = () => {
  const [places, setPlaces] = useState([]);

  useEffect(() => {
    const placesRef = ref(database, 'Places'); // Use your exact DB path here
    const unsubscribe = onValue(placesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const loadedPlaces = Object.values(data).filter(p => p); // Filter out nulls
        setPlaces(loadedPlaces);
      }
    });

    return () => unsubscribe(); // Clean up
  }, []);

  return (
    <div className="details-container">
      <h2 className="details-heading">Explore Places in Dumbara</h2>
      <div className="details-grid">
        {places.map((place, index) => (
          <div key={index} className="details-card">
            <img
              src={place.ImageUrl || place.Imageurl}
              alt={place.Name}
              className="details-image"
            />
            <h3 className="details-title">{place.Name}</h3>
            <p className="details-description">{place.Description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Details;
