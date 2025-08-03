// src/Components/Gallery/Gallery.jsx

import React, { useState, lazy, Suspense } from 'react';
import { Row, Col, Card, Button } from 'react-bootstrap';
import { motion } from 'framer-motion';
import './Gallery.css';


// Lazy load the Description component
const Description = lazy(() => import('../Description/Description'));

const images = [
  { src: 'image1.jpg', title: 'Ella Bridge', description: 'Most Attraction place in Dumbara. The entrance of the Village.' },
  { src: 'image2.jpg', title: 'Ellapita', description: 'Beautiful Waterfall in the village. It gains more visitors attraction.' },
  { src: 'image3.jpg', title: 'Miniranpathala', description: 'An economically important place in the past' },
  { src: 'image4.jpg', title: 'Waterfall', description: 'Beautiful creations of nature' },
  { src: 'image5.jpg', title: 'Attraction Place', description: 'Beauty of the nature' },
  { src: 'image6.jpg', title: 'Kaluwala', description: 'Visitors attraction place in Dumbara' },
  { src: 'image7.jpg', title: 'Rubber Factory', description: 'Description 7' },
  { src: 'image8.jpg', title: 'Image 8', description: '' },
];

const Gallery = () => {
  const [showDescriptionIndex, setShowDescriptionIndex] = useState(null);

  const handleViewMore = (index) => {
    setShowDescriptionIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <div className="body-container">
      <div className="container py-5">
        <Row>
          {images.map((img, index) => (
            <Col key={index} xs={12} sm={6} md={4} lg={3} className="mb-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.2 }}
              >
                <div className="Card">
                  <Card.Img variant="top" src={img.src} />
                  <Card.Body>
                    <Card.Title>{img.title}</Card.Title>
                    <Card.Text>{img.description}</Card.Text>
                    <Button variant="primary" onClick={() => handleViewMore(index)}>
                      {showDescriptionIndex === index ? 'Hide' : 'View More'}
                    </Button>
                    {showDescriptionIndex === index && (
                      <Suspense fallback={<div>Loading...</div>}>
                        <Description data={img} />
                      </Suspense>
                    )}
                  </Card.Body>
                </div>
              </motion.div>
            </Col>
          ))}
        </Row>
      </div>
    </div>
  );
};

export default Gallery;
