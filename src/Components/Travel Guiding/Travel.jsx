import React, { useEffect, useState } from 'react';
import { ref, onValue } from 'firebase/database';
import { database } from '../../firebase';
import './Travel.css'

const Guiderspage = () => {
  const [guiders, setGuiders] = useState([]);

  useEffect(() => {
    const guidersRef = ref(database, 'Guiders');

    onValue(guidersRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const loaded = Object.keys(data).map((key) => ({
          id: key,
          ...data[key],
        }));
        setGuiders(loaded);
      } else {
        setGuiders([]);
      }
    });
  }, []);

  return (
    <div style={{ padding: '20px', color: 'black', background: '#f5f5f5' }}>
      <h1>Guiders Page</h1>
      <p>{guiders.length} Guiders Found</p>

      <ul>
        {guiders.map((g) => (
          <li key={g.id}>
            {g.Name} - {g.Contact}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Guiderspage;