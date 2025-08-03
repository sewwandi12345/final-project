// src/Components/Description/Description.jsx

import React from 'react';

const Description = ({ data }) => {
  if (!data) {
    return null; // or return a fallback UI
  }

  return (
    <div className="description">
      <h4>{data.title}</h4>
      <p>{data.description}</p>
      {/* Add more detailed content here */}
    </div>
  );
};

export default Description;
