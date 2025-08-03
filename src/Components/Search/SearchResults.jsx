// src/Components/Search/SearchResults.jsx
import React from 'react';
import { useLocation, Link } from 'react-router-dom';

// Example data to search. Replace with your real data source or fetch from API/database.
const searchData = [
  { label: 'Gallery', path: '/Gallery' },
  { label: 'Places', path: '/Places' },
  { label: 'Services', path: '/Services' },
  { label: 'Guiders', path: '/Guiders' },
  { label: 'Hotel and Resort', path: '/hotel-resort' },
  { label: 'Travel Guiding', path: '/guiders' },
  { label: 'Transportation', path: '/transportation' },
  { label: 'Profile', path: '/profile' },
  // Add more items as needed
];

export default function SearchResults() {
  const location = useLocation();
  const query = new URLSearchParams(location.search).get("q") || "";
  const results = searchData.filter(item =>
    item.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Search Results for: <em>{query}</em></h2>
      {query && results.length === 0 && <p>No results found.</p>}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {results.map((item, idx) => (
          <li key={idx} style={{ margin: '12px 0' }}>
            <Link to={item.path} style={{ fontSize: 18, color: '#3e64ff', textDecoration: 'underline' }}>{item.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
