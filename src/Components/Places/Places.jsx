import React from 'react';
import { motion } from 'framer-motion';
import './Places.css';
import places1 from '../../assets/places1.jpg';
import places12 from '../../assets/places12.jpg';
import places17 from '../../assets/places17.jpg';
import places6 from '../../assets/places6.jpg';
import places4 from '../../assets/places4.jpg';
import places3 from '../../assets/places3.jpg';
import places18 from '../../assets/places18.jpg';
import places20 from '../../assets/places20.jpg';
import places13 from '../../assets/places13.jpg';

const places = [
  {
    name: 'Ella Bridge',
    image: places1,
    description: 'A stunning hiking destination offering breathtaking views of the Sri Lankan highlands.',
  },
  {
    name: ' Miniran Pathala',
    image: places12,
    description: 'An ancient rock fortress and UNESCO World Heritage site with incredible history and scenery.',
  },
  {
    name: 'MadapolaElla',
    image: places17,
    description: 'A beautiful colonial-era railway bridge amidst lush greenery and tea plantations.',
  },
  {
    name: 'Madapola Anciant Temple',
    image: places6,
    description: 'A national park featuring cloud forests, grasslands, and the famous World’s End cliff.',
  },
  {
    name: 'Rubber Factory',
    image: places4,
    description: 'A cool climate town with charming British colonial architecture and tea estates.',
  },
  {
    name: 'Tamil Kovil',
    image: places3,
    description: 'A wildlife-rich  known for leopards, elephants, and coastal lagoons.',
  },
  {
    name: 'Kaluwala',
    image: places18,
    description: 'A sacred mountain with spiritual significance and a breathtaking sunrise trek.',
  },
   {
    name: 'Ellapita',
    image: places20,
    description: 'A sacred mountain with spiritual significance and a breathtaking sunrise trek.',
  },
   {
    name: 'Dumbara Tea Factory',
    image: '/images/`.jpg',
    description: 'A sacred mountain with spiritual significance and a breathtaking sunrise trek.',
  },
   {
    name: 'Dumbara Temple',
    image: places13,
    description: 'A sacred mountain with spiritual significance and a breathtaking sunrise trek.',
  },
];

export default function Places() {
  return (
    <div className="places-container">
      <h1 className="places-title">Explore Beautiful Places</h1>
      <div className="places-grid">
        {places.map((place, index) => (
          <motion.div
            className="place-card"
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <img src={place.image} alt={place.name} className="place-image" />
            <div className="place-info">
              <h2>{place.name}</h2>
              <p>{place.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
