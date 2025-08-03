import React from 'react';
import './Services.css';
import { motion } from 'framer-motion';
import { FaMapMarkedAlt, FaBus, FaInfoCircle, FaHotel } from 'react-icons/fa';

import service1 from '../../assets/service1.jpg';
import service2 from '../../assets/service2.jpg';
import service3 from '../../assets/service3.jpg';
import service4 from '../../assets/service4.jpg';

const services = [
  {
    title: "Travel Guiding",
    icon: <FaMapMarkedAlt />,
    image: service3,
    description: "Authentic travel guides to explore the hidden gems of Dumbara.",
  },
  {
    title: "Travelling Transport",
    icon: <FaBus />,
    image: service1,
    description: "Reliable and comfortable transport options for your journeys.",
  },
  {
    title: "Provide Places Details",
    icon: <FaInfoCircle />,
    image: service4,
    description: "In-depth information about must-visit places around Dumbara.",
  },
  {
    title: "Hotels and Resort Details",
    icon: <FaHotel />,
    image: service2,
    description: "Curated recommendations for the best accommodations.",
  },
];

export default function OurServices() {
  return (
    <section className="services-section">
      <div className="container">
        <header className="services-header">
          <h1 className="services-title">Our Services</h1>
          <p className="services-description">
            Welcome to Dumbara, a serene village nestled within Sri Lanka's majestic Knuckles Mountain Range.  
            We are dedicated to providing authentic and enriching experiences that showcase the natural beauty and cultural heritage of our region.  
            Our services are designed to offer you an unforgettable journey through the heart of Dumbara.
          </p>
        </header>

        <div className="services-grid">
          {services.map((service, index) => (
            <motion.article
              className="service-card"
              key={index}
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <img src={service.image} alt={service.title} className="service-image" />
              <h3 className="service-title">
                {service.icon} {service.title}
              </h3>
              <p className="service-text">{service.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
