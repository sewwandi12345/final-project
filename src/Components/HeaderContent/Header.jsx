import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Header.css';

const searchData = [
  { label: 'Gallery', path: '/Gallery' },
  { label: 'Places', path: '/Places' },
  { label: 'Services', path: '/Services' },
  { label: 'Guiders', path: '/Guiders' },
  { label: 'Hotel and Resort', path: '/hotel-resort' },
  { label: 'Travel Guiding', path: '/guiders' },
  { label: 'Transportation', path: '/transportation' },
  { label: 'Profile', path: '/profile' },
];

function Header() {
  const [search, setSearch] = useState('');
  const [results, setResults] = useState([]);
  const navigate = useNavigate();

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    if (value.trim()) {
      const filtered = searchData.filter(item =>
        item.label.toLowerCase().includes(value.toLowerCase())
      );
      setResults(filtered);
    } else {
      setResults([]);
    }
  };

  const handleResultClick = (path) => {
    setSearch('');
    setResults([]);
    navigate(path);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/search?q=${encodeURIComponent(search)}`);
      setSearch('');
      setResults([]);
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold fs-4" to="/">My Village</Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavDropdown"
          aria-controls="navbarNavDropdown"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="navbarNavDropdown">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/Gallery">Gallery</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/Places">Places</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/Services">Services</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/Guiders">Guiders</Link></li>
          </ul>

          <form className="d-flex position-relative" onSubmit={handleSubmit} autoComplete="off">
            <input
              className="form-control me-2 search-input"
              type="search"
              placeholder="Search..."
              aria-label="Search"
              value={search}
              onChange={handleSearchChange}
              onBlur={() => setTimeout(() => setResults([]), 200)}
              onFocus={() => {
                if (search.trim()) {
                  const filtered = searchData.filter(item =>
                    item.label.toLowerCase().includes(search.toLowerCase())
                  );
                  setResults(filtered);
                }
              }}
            />
            <button className="btn btn-warning px-4" type="submit">Search</button>

            {results.length > 0 && (
              <ul className="list-group position-absolute search-results">
                {results.map((item, index) => (
                  <li
                    key={index}
                    className="list-group-item list-group-item-action"
                    onMouseDown={() => handleResultClick(item.path)}
                  >
                    {item.label}
                  </li>
                ))}
              </ul>
            )}
          </form>
        </div>
      </div>
    </nav>
  );
}

export default Header;
